const fs = require('fs');
let content = fs.readFileSync('README.md', 'utf8');

const header = `# Article API with Authentication and Roles

## Feature Description
This is a NestJS application providing CRUD operations for Articles. It includes a robust authorization and authentication pipeline using custom Guards, Interceptors, Pipes, and Exception Filters to process requests sequentially.

## Architecture Table

| Layer | File | Scope |
| --- | --- | --- |
| Guard | \`jwt-auth.guard.ts\` | Global (Controller level) - Validates JWT Token |
| Guard | \`roles.guard.ts\` | Global (Controller level) - Validates User Role |
| Pipe | \`trim-lowercase.pipe.ts\` | Endpoint level - Transforms query params |
| Interceptor | \`logging.interceptor.ts\` | Global level - Logs requests and captures metrics |
| Filter | \`all-exceptions.filter.ts\` | Global level - Formats exceptions cleanly |
| Decorator | \`skip-auth.decorator.ts\` | Endpoint level - Bypasses Auth guards |
| Decorator | \`roles.decorator.ts\` | Endpoint level - Sets required roles |
| Decorator | \`current-user.decorator.ts\`| Param level - Extracts req.user |

`;

fs.writeFileSync('README.md', header + content);
