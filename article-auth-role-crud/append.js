const fs = require('fs');
const content = `
## Smoke Test

### 1. Happy path (POST /articles with admin)

**Response:**
\`\`\`http
HTTP/1.1 201 Created
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 390
etag: W/"186-u92/QckzmJoWllwDglMqWZoKuTA"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

[{"id":1,"title":"Article 1","content":"Content 1","tag":["Angular"]},{"id":2,"title":"Article 2","content":"Content 2","tag":["Angular","NestJS"]},{"id":3,"title":"Article 3","content":"Content 3","tag":["NodeJS"]},{"id":4,"title":"Intro to NestJS pipeline","content":"Request lifecycle","tag":"nest"},{"id":5,"title":"Intro to NestJS pipeline","content":"Request lifecycle","tag":"nest"}]
\`\`\`

**Terminal Log:**
\`\`\`
[JWT] user=admin#1
[ROLES] ok for admin
[LOG] POST /articles 201 10ms
\`\`\`

### 2. Auth fail (POST /articles without token)

**Response:**
\`\`\`http
HTTP/1.1 401 Unauthorized
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 115
etag: W/"73-BWezCIRraKuKasCZB+vBNTc5onU"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":401,"code":"UNAUTHENTICATED","message":"Missing Bearer token","timestamp":"2026-05-04T14:55:10.938Z"}
\`\`\`

**Terminal Log:**
\`\`\`
\`\`\`
*(Không có log do bị chặn ở JwtAuthGuard)*

### 3. Role fail (DELETE /articles/1 with member)

**Response:**
\`\`\`http
HTTP/1.1 403 Forbidden
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 114
etag: W/"72-P0X06p2QW0edfMsh9vmAkBwai3o"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":403,"code":"FORBIDDEN_ROLE","message":"Required role: admin","timestamp":"2026-05-04T14:55:10.940Z"}
\`\`\`

**Terminal Log:**
\`\`\`
[JWT] user=member#42
\`\`\`
*(Bị chặn ở RolesGuard, không tới được Controller)*

### 4. Validation fail (GET /articles?tag=%20)

**Response:**
\`\`\`http
HTTP/1.1 400 Bad Request
x-powered-by: Express
content-type: application/json; charset=utf-8
content-length: 121
etag: W/"79-cNcSoMpQHTipNg7mAjU+gQnE2TY"
date: Mon, 04 May 2026 14:55:10 GMT
connection: keep-alive
keep-alive: timeout=5

{"statusCode":400,"code":"EMPTY_TAG","message":"tag must not be empty after trim","timestamp":"2026-05-04T14:55:10.943Z"}
\`\`\`

**Terminal Log:**
\`\`\`
[PIPE] tag=
\`\`\`
*(Lỗi tại Pipe, không tới được Controller)*

## Request Flow Architecture

\`\`\`mermaid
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
\`\`\`
`;
fs.appendFileSync('README.md', content);
