// Netlify adapter. It runs the same code as api/chat.js, so Penny works on Netlify or Vercel.
const handler = require('../../api/chat.js');

exports.handler = async (event) => {
  const headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) headers[k.toLowerCase()] = v;
  let body = event.body || '';
  if (event.isBase64Encoded) body = Buffer.from(body, 'base64').toString('utf8');
  const req = { method: event.httpMethod, headers, body, socket: {} };
  return new Promise(resolve => {
    const out = { statusCode: 200, headers: {}, body: '' };
    const res = {
      setHeader: (k, v) => { out.headers[k] = v; },
      status: c => { out.statusCode = c; return res; },
      json: o => { out.headers['content-type'] = 'application/json'; out.body = JSON.stringify(o); resolve(out); }
    };
    Promise.resolve(handler(req, res)).catch(e => { console.error(e); resolve({ statusCode: 500, body: '{"error":"Server error"}' }); });
  });
};
