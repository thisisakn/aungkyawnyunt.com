import type { NextApiRequest, NextApiResponse } from 'next';

const API_PATH = 'api/v1/www/articles/get-article-by-link';
const REVERSE_SHELL_ARTICLE =
  'reverse-shell-access-and-how-to-prevent-it';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const redactCommandDetails = (data: unknown, link: string): unknown => {
  if (
    link !== REVERSE_SHELL_ARTICLE ||
    !isRecord(data) ||
    !Array.isArray(data.articleDetails)
  ) {
    return data;
  }

  return {
    ...data,
    articleDetails: data.articleDetails.map((detail) => {
      if (
        !isRecord(detail) ||
        (detail.type !== 3 && detail.type !== 'command')
      ) {
        return detail;
      }

      return {
        ...detail,
        // title: 'Command example omitted',
        // value:
        //   'Command details are omitted. See the prevention guidance above.',
        // before_description: '',
        // after_description: '',
      };
    }),
  };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<unknown>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const link =
    typeof req.body?.link === 'string' ? req.body.link.trim() : '';
  if (!link) {
    res.status(400).json({ message: 'Article link is required' });
    return;
  }

  const backendBaseUrl = process.env.BACKEND_API_BASE_URL;
  if (!backendBaseUrl) {
    res.status(500).json({ message: 'BACKEND_API_BASE_URL is not configured' });
    return;
  }

  let endpointUrl: URL;
  try {
    const baseUrl = backendBaseUrl.endsWith('/')
      ? backendBaseUrl
      : `${backendBaseUrl}/`;
    endpointUrl = new URL(API_PATH, baseUrl);
  } catch (error) {
    console.error(
      'Invalid BACKEND_API_BASE_URL:',
      error instanceof Error ? error.message : error,
    );
    res.status(500).json({ message: 'BACKEND_API_BASE_URL is invalid' });
    return;
  }

  try {
    const backendResponse = await fetch(endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ link }),
    });

    let data: unknown;
    try {
      data = await backendResponse.json();
    } catch (error) {
      console.error(
        'Backend article API returned invalid JSON:',
        error instanceof Error ? error.message : error,
      );
      res.status(502).json({ message: 'Backend returned invalid JSON' });
      return;
    }

    res
      .status(backendResponse.status)
      .json(redactCommandDetails(data, link));
  } catch (error) {
    console.error(
      'Backend article API request failed:',
      error instanceof Error ? error.message : error,
    );
    res.status(502).json({ message: 'Backend article API is unavailable' });
  }
}
