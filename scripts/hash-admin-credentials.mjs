// Prints the VITE_ADMIN_DEMO_HASH line for the demo admin login.
// Usage: npm run admin:hash -- <adminId> <password>
// Paste the output into .env.local (never commit that file).
import { createHash } from 'node:crypto';

const [adminId, password] = process.argv.slice(2);

if (!adminId || !password) {
  console.error('Usage: npm run admin:hash -- <adminId> <password>');
  process.exit(1);
}

const hash = createHash('sha256').update(`driftholic-admin:${adminId}:${password}`).digest('hex');
console.log(`VITE_ADMIN_DEMO_HASH=${hash}`);
