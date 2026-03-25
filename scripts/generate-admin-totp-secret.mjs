import crypto from 'node:crypto';

const email = process.argv[2] || 'admin@example.com';
const issuer = process.argv[3] || 'ResumePortfolioAdmin';
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function toBase32(buffer) {
  let bits = '';
  let encoded = '';

  for (const byte of buffer) {
    bits += byte.toString(2).padStart(8, '0');
  }

  while (bits.length % 5 !== 0) {
    bits += '0';
  }

  for (let index = 0; index < bits.length; index += 5) {
    encoded += alphabet[Number.parseInt(bits.slice(index, index + 5), 2)];
  }

  return encoded;
}

const secret = toBase32(crypto.randomBytes(20));
const label = `${issuer}:${email}`;
const uri = `otpauth://totp/${encodeURIComponent(label)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;

console.log(`ADMIN_TOTP_SECRET_BASE32=${secret}`);
console.log(`OTPAUTH_URI=${uri}`);
