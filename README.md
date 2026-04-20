Simple project to play with Auth0, Amazon API Gateway, AWS Lambdas, and Terraform.

# Architecture Overview
```
[ Angular SPA (Docker) ]
          |
          |  Authorization: Bearer <JWT>
          ↓
[ API Gateway (JWT Authorizer) ]
          |
   ┌──────┴──────┐
   ↓             ↓
[ /users ]    [ /reports ]
   ↓             ↓
[ Node.js ]   [ Python ]
  Lambda        Lambda
```

  # Features

  * Auth0 login (SPA)
  * JWT validation at API Gateway
  * Path-based routing:
    * /users -> Node.js lambda
    * /reports -> Python lambda
  * Infra managed by Terraform
  * Angular frontend dockerized

  # Project Structure

```
├── infra/                  # Terraform
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── terraform.tfvars
|   └── build/
│
├── lambdas/
│   ├── users/             # Node.js Lambda
│   └── reports/           # Python Lambda
│
├── gurudeck-spa/          # Angular app
│   ├── src/
│   ├── Dockerfile
│   └── docker-compose.yml
```

# Auth0 Setup

1. Create SPA application

Auth0 Dashboard -> Applications -> Applications -> Create Application

* Name: gurudeck
* Type: Single Page Application

Settings:
```
Allowed Callback URLs: http://localhost:4200
Allowed Logout URLs:   http://localhost:4200
Allowed Web Origins:   http://localhost:4200
```

2. Create API

Auth0 Dashboard -> Applications -> APIs -> Create API

* Name: gurudeck-api
* Identifier: `https://gurudeck-api`
* Signing Algorithm: RS256

# Terraform Setup

1. Configure AWS credentials

Make sure you're using the correct AWS account:
``` bash
$ aws configure list-profiles
```

Update the aws provider in infra/main.tf and add the correct profile to it.

2. Initialize Terraform
``` bash
cd infra
terraform init
```

3. Configure variables (terraform.tfvars)

``` bash
aws_region     = "us-west-2"
auth0_issuer   = "https://dev-8fp061w1mkau1l07.us.auth0.com/"
auth0_audience = "https://gurudeck-api"
```

4. Apply infrastructure

```
terraform apply
```

5. Capture output

Example:
```
api_endpoint = https://aiq25yqril.execute-api.us-west-2.amazonaws.com
```

# Angular Setup

1. Install dependencies

``` bash
cd gurudeck-spa
npm install
```

2. Configure environment

``` ts
export const environment = {
  production: false,
  auth0: {
    domain: 'dev-8fp061w1mkau1l07.us.auth0.com',
    clientId: 's4RdbZNLj9UguDPFUyeXs9CXm14yytzi',
    audience: 'https://gurudeck-api'
  },
  apiBaseUrl: 'https://aiq25yqril.execute-api.us-west-2.amazonaws.com'
};
```

3. Run with docker compose
``` bash
docker compose up --build
```

4. Access the app
```
http://localhost:4200
```

# End-to-End Flow

1. Use clicks Login
1. Redirect to Auth0
1. Auth0 authenticates user
1. Redirect back to Angular app
1. Angular obtains access token
1. Angular calls API Gateway with bearer token
1. API Gateway 
    * validates JWT
    * checks audience (https://gurudeck-api)
1. Routes request:
    * /users -> Nodes Lambda
    * /reports -> Python Lambda

# Tech Stack

* Angular (SPA)
* Auth0 (OIDC / OAuth2)
* AWS API Gateway (HTTP API)
* AWS Lambda (Node + Python)
* Terraform
* Docker