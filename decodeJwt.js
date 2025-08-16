const crypto = require('crypto');
const dotenv = require('dotenv');

dotenv.config();

const decodeJwt = (token) => {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Token JWT inválido');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  
  const header = JSON.parse(Buffer.from(headerB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
  const payload = JSON.parse(Buffer.from(payloadB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());

  const signature = crypto.createHmac('sha256', 'default-secret-key')
    .update(`${headerB64}.${payloadB64}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const isValidSignature = signature === signatureB64;

  const isExpired = payload.exp < Date.now() / 1000;
  
  return { header, payload, signature: signatureB64, isValidSignature, isExpired };
};

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huLmRvZUBleGFtcGxlLmNvbSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NTA0MTQ0NSwiZXhwIjoxNzU1MDQ4NjQ1LCJpc3MiOiJyYmFjLXNjdGktc3R1ZHkifQ.uiCrUe0g5kdOLXaLgi6ZszpLDjVK7ezOF8HXVQOSaA8'

const decoded = decodeJwt(token);
console.log(decoded);