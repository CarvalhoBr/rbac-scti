const dotenv = require('dotenv');
const crypto = require('crypto');

dotenv.config();

const base64UrlEncode = (str) => {
  return Buffer.from(str).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
};

const generateJwt = (data, expiresIn = '1h') => {
  const headers = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    ...data,
    iat: now,
    exp: now + parseTimeToSeconds(expiresIn),
    iss: 'rbac-scti-study',
  };

  const encodedHeaders = base64UrlEncode(JSON.stringify(headers));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));

  const dataToSign = `${encodedHeaders}.${encodedPayload}`;
  const signature = crypto.createHmac('sha256', process.env.JWT_SECRET || 'default-secret-key')
    .update(dataToSign)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const token = `${encodedHeaders}.${encodedPayload}.${signature}`;
  
  return token;
};

const parseTimeToSeconds = (time) => {
  const units = { s: 1, m: 60, h: 3600, d: 86400 };
  const match = time.match(/^(\d+)([smhd])$/);
  if (!match) return 3600;
  return parseInt(match[1]) * units[match[2]];
};

const testData = {
  id: 1,
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'admin'
};

const token = generateJwt(testData, '5s');
console.log(token);
