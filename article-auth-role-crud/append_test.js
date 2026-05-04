const fs = require('fs');

const testOutput = `
## Automated Tests

\`\`\`
> article-auth-role-crud@0.0.1 test
> jest

node.exe : (node:7660) Warning: \`--localstorage-file\` was provided without a valid path
At line:1 char:1
+ & "C:\\Program Files\\nodejs/node.exe" "C:\\Users\\DELL\\AppData\\Roaming\\n ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ((node:7660) War...ut a valid path:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
(Use \`node --trace-warnings ...\` to show where the warning was created)
PASS test/app.e2e-spec.ts
  ● Console

    console.log
      [LOG] GET / 200 3ms

      at Object.next (src/common/interceptors/logging.interceptor.ts:16:17)

(node:22672) Warning: \`--localstorage-file\` was provided without a valid path
(Use \`node --trace-warnings ...\` to show where the warning was created)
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
\`\`\`
`;

fs.appendFileSync('README.md', testOutput);
