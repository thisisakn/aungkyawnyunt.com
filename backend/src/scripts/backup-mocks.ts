import 'dotenv/config';
import { mkdir, rename, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { MongoClient, ObjectId } from 'mongodb';

type ExportDocument = Record<string, unknown>;

type BackupTarget = {
  collectionName: string;
  exportName: string;
  fileName: string;
};

const targets: BackupTarget[] = [
  {
    collectionName: 'Article',
    exportName: 'mockArticles',
    fileName: 'article.mocks.ts',
  },
  {
    collectionName: 'ArticleDetail',
    exportName: 'mockArticleDetails',
    fileName: 'articleDetail.mocks.ts',
  },
  {
    collectionName: 'Category',
    exportName: 'mockCategories',
    fileName: 'category.mocks.ts',
  },
];

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function toExtendedJson(value: unknown): unknown {
  if (value instanceof ObjectId) {
    return { $oid: value.toHexString() };
  }

  if (value instanceof Date) {
    return { $date: value.toISOString() };
  }

  if (Array.isArray(value)) {
    return value.map(toExtendedJson);
  }

  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, entryValue]) => entryValue !== undefined)
        .map(([key, entryValue]) => [key, toExtendedJson(entryValue)]),
    );
  }

  if (typeof value === 'bigint') {
    return { $numberLong: value.toString() };
  }

  return value;
}

function renderMock(exportName: string, documents: ExportDocument[]): string {
  return `export const ${exportName} = ${JSON.stringify(
    toExtendedJson(documents),
    null,
    2,
  )};\n`;
}

async function backupMocks(): Promise<void> {
  const mongoUrl = requiredEnv('MONGO_SVR_URL');
  const dbName = requiredEnv('MONGO_DB_NAME');
  const outputDirectory = path.resolve(
    __dirname,
    '../../../www/src/mocks',
  );
  const client = new MongoClient(mongoUrl, {
    serverSelectionTimeoutMS: 5000,
  });

  try {
    await client.connect();
    const database = client.db(dbName);
    const backups = await Promise.all(
      targets.map(async (target) => {
        const documents = await database
          .collection<ExportDocument>(target.collectionName)
          .find({})
          .sort({ _id: 1 })
          .toArray();

        if (documents.length === 0) {
          throw new Error(
            `${dbName}.${target.collectionName} returned no documents; refusing to overwrite its mock file`,
          );
        }

        return {
          ...target,
          documentCount: documents.length,
          content: renderMock(target.exportName, documents),
        };
      }),
    );

    await mkdir(outputDirectory, { recursive: true });

    const stagedFiles = backups.map((backup) => ({
      temporaryPath: path.join(
        outputDirectory,
        `.${backup.fileName}.${process.pid}.tmp`,
      ),
      outputPath: path.join(outputDirectory, backup.fileName),
      content: backup.content,
    }));

    try {
      await Promise.all(
        stagedFiles.map(({ temporaryPath, content }) =>
          writeFile(temporaryPath, content, 'utf8'),
        ),
      );
      for (const { temporaryPath, outputPath } of stagedFiles) {
        await rename(temporaryPath, outputPath);
      }
    } finally {
      await Promise.all(
        stagedFiles.map(async ({ temporaryPath }) => {
          try {
            await unlink(temporaryPath);
          } catch (error) {
            if (
              typeof error === 'object' &&
              error !== null &&
              'code' in error &&
              error.code === 'ENOENT'
            ) {
              return;
            }
            throw error;
          }
        }),
      );
    }

    for (const backup of backups) {
      console.info(
        `Backed up ${backup.collectionName} (${backup.documentCount} documents) to ${path.join(outputDirectory, backup.fileName)}`,
      );
    }
  } finally {
    await client.close();
  }
}

backupMocks().catch((error: unknown) => {
  console.error(
    'MongoDB mock backup failed:',
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
});
