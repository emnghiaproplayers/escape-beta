const http = require('http');

async function request(method, path, headers, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });
    
    req.on('error', error => reject(error));
    
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function run() {
  console.log("=== Scenario 1 ===");
  const r1 = await request('POST', '/articles', { 'Authorization': 'Bearer user-admin-1' }, {title: "Intro to NestJS pipeline", content: "Request lifecycle", tag: "nest"});
  console.log(`HTTP/1.1 ${r1.statusCode}\n` + Object.entries(r1.headers).map(([k,v]) => `${k}: ${v}`).join('\n') + `\n\n${r1.body}\n`);

  console.log("=== Scenario 2 ===");
  const r2 = await request('POST', '/articles', {}, {title: "Should fail", content: "no auth"});
  console.log(`HTTP/1.1 ${r2.statusCode}\n` + Object.entries(r2.headers).map(([k,v]) => `${k}: ${v}`).join('\n') + `\n\n${r2.body}\n`);

  console.log("=== Scenario 3 ===");
  const r3 = await request('DELETE', '/articles/1', { 'Authorization': 'Bearer user-member-42' });
  console.log(`HTTP/1.1 ${r3.statusCode}\n` + Object.entries(r3.headers).map(([k,v]) => `${k}: ${v}`).join('\n') + `\n\n${r3.body}\n`);

  console.log("=== Scenario 4 ===");
  const r4 = await request('GET', '/articles?tag=%20', {});
  console.log(`HTTP/1.1 ${r4.statusCode}\n` + Object.entries(r4.headers).map(([k,v]) => `${k}: ${v}`).join('\n') + `\n\n${r4.body}\n`);
}

run();
