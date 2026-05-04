# Article API with Authentication and Roles

## Feature Description
This is a NestJS application providing CRUD operations for Articles. It includes a robust authorization and authentication pipeline using custom Guards, Interceptors, Pipes, and Exception Filters to process requests sequentially.

## Architecture Table

| Layer | File | Scope |
| --- | --- | --- |
| Guard | `jwt-auth.guard.ts` | Global (Controller level) - Validates JWT Token |
| Guard | `roles.guard.ts` | Global (Controller level) - Validates User Role |
| Pipe | `trim-lowercase.pipe.ts` | Endpoint level - Transforms query params |
| Interceptor | `logging.interceptor.ts` | Global level - Logs requests and captures metrics |
| Filter | `all-exceptions.filter.ts` | Global level - Formats exceptions cleanly |
| Decorator | `skip-auth.decorator.ts` | Endpoint level - Bypasses Auth guards |
| Decorator | `roles.decorator.ts` | Endpoint level - Sets required roles |
| Decorator | `current-user.decorator.ts`| Param level - Extracts req.user |

[![Node.js CI](https://github.com/emnghiaproplayers/escape-beta/actions/workflows/test.yml/badge.svg)](https://github.com/emnghiaproplayers/escape-beta/actions/workflows/test.yml)

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Smoke Test

### 1. Happy path (POST /articles with admin)

**Response:**
```http
HTTP/1.1 201 Created
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 390
etag: W/"186-u92/QckzmJoWllwDglMqWZoKuTA"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

[{"id":1,"title":"Article 1","content":"Content 1","tag":["Angular"]},{"id":2,"title":"Article 2","content":"Content 2","tag":["Angular","NestJS"]},{"id":3,"title":"Article 3","content":"Content 3","tag":["NodeJS"]},{"id":4,"title":"Intro to NestJS pipeline","content":"Request lifecycle","tag":"nest"},{"id":5,"title":"Intro to NestJS pipeline","content":"Request lifecycle","tag":"nest"}]
```

**Terminal Log:**
```
[JWT] user=admin#1
[ROLES] ok for admin
[LOG] POST /articles 201 10ms
```

### 2. Auth fail (POST /articles without token)

**Response:**
```http
HTTP/1.1 401 Unauthorized
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 115
etag: W/"73-BWezCIRraKuKasCZB+vBNTc5onU"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":401,"code":"UNAUTHENTICATED","message":"Missing Bearer token","timestamp":"2026-05-04T14:55:10.938Z"}
```

**Terminal Log:**
```
```
*(Không có log do bị chặn ở JwtAuthGuard)*

### 3. Role fail (DELETE /articles/1 with member)

**Response:**
```http
HTTP/1.1 403 Forbidden
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 114
etag: W/"72-P0X06p2QW0edfMsh9vmAkBwai3o"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":403,"code":"FORBIDDEN_ROLE","message":"Required role: admin","timestamp":"2026-05-04T14:55:10.940Z"}
```

**Terminal Log:**
```
[JWT] user=member#42
```
*(Bị chặn ở RolesGuard, không tới được Controller)*

### 4. Validation fail (GET /articles?tag=%20)

**Response:**
```http
HTTP/1.1 400 Bad Request
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 121
etag: W/"79-cNcSoMpQHTipNg7mAjU+gQnE2TY"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":400,"code":"EMPTY_TAG","message":"tag must not be empty after trim","timestamp":"2026-05-04T14:55:10.943Z"}
```

**Terminal Log:**
```
[PIPE] tag=
```
*(Lỗi tại Pipe, không tới được Controller)*

## Request Flow Architecture

```mermaid
sequenceDiagram
    participant Client
    participant JwtAuthGuard
    participant RolesGuard
    participant TrimPipe as TrimAndLowercasePipe
    participant Controller as ArticleController
    
    Client->>JwtAuthGuard: HTTP Request
    alt Missing/Invalid Token
        JwtAuthGuard-->>Client: 401 Unauthorized
    else Token Valid
        JwtAuthGuard->>RolesGuard: Validated (req.user)
        alt Role Not Permitted
            RolesGuard-->>Client: 403 Forbidden
        else Role Valid
            RolesGuard->>TrimPipe: Proceed to Pipes
            alt Invalid Data
                TrimPipe-->>Client: 400 Bad Request
            else Valid Data
                TrimPipe->>Controller: Route to Handler
                Controller-->>Client: 200/201 Success
            end
        end
    end
```

## Automated Tests

```
> article-auth-role-crud@0.0.1 test
> jest

node.exe : (node:7660) Warning: `--localstorage-file` was provided without a valid path
At line:1 char:1
+ & "C:\Program Files\nodejs/node.exe" "C:\Users\DELL\AppData\Roaming\n ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ((node:7660) War...ut a valid path:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
(Use `node --trace-warnings ...` to show where the warning was created)
PASS test/app.e2e-spec.ts
  ● Console

    console.log
      [LOG] GET / 200 3ms

      at Object.next (src/common/interceptors/logging.interceptor.ts:16:17)

(node:22672) Warning: `--localstorage-file` was provided without a valid path
(Use `node --trace-warnings ...` to show where the warning was created)
PASS test/article.e2e-spec.ts
  ● Console

    console.log
      [JWT] user=admin#1

      at JwtAuthGuard.canActivate (src/common/guards/jwt-auth.guard.ts:35:13)

    console.log
      [LOG] POST /articles 201 4ms

      at Object.next (src/common/interceptors/logging.interceptor.ts:16:17)

    console.log
      [JWT] user=member#42

      at JwtAuthGuard.canActivate (src/common/guards/jwt-auth.guard.ts:35:13)

    console.log
      [PIPE] tag=

      at TrimAndLowercasePipe.transform (src/common/pipes/trim-lowercase.pipe.ts:10:13)
          at async Promise.all (index 0)

    console.log
      [JWT] user=member#10

      at JwtAuthGuard.canActivate (src/common/guards/jwt-auth.guard.ts:35:13)

    console.log
      [LOG] PATCH /articles/1 200 1ms

      at Object.next (src/common/interceptors/logging.interceptor.ts:16:17)


Test Suites: 2 passed, 2 total
Tests:       6 passed, 6 total
Snapshots:   0 total
Time:        3.387 s
Ran all test suites.
```
