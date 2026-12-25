import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { Writable } from 'node:stream';
import { passwordHelp } from '../lib/password-policy';
import { email, passwordSchema } from '../lib/validation';

async function main() {
  const db = new PrismaClient();
  const interactive = Boolean(stdin.isTTY && stdout.isTTY);
  let muted = false;
  const output = new Writable({
    write(chunk, _encoding, done) {
      if (muted) done();
      else stdout.write(chunk, done);
    },
  });
  const rl = createInterface({ input: stdin, output, terminal: interactive });

  try {
    const address = email.safeParse(
      process.env.ADMIN_EMAIL || (await rl.question('Admin email: ')),
    );
    if (!address.success) {
      console.error('Enter a valid admin email.');
      process.exitCode = 1;
      return;
    }

    let input = process.env.ADMIN_PASSWORD;
    if (!input) {
      stdout.write(passwordHelp + '\n');
      stdout.write('New password (input hidden on interactive terminals): ');
      muted = true;
      try {
        input = await rl.question('');
      } finally {
        muted = false;
        stdout.write('\n');
      }
    }
    const password = passwordSchema.safeParse(input);
    if (!password.success) {
      console.error(password.error.issues[0]?.message || passwordHelp);
      process.exitCode = 1;
      return;
    }

    const existing = await db.user.findUnique({ where: { email: address.data } });
    if (existing) {
      console.error('Account already exists. No account was changed.');
      process.exitCode = 1;
      return;
    }
    await db.user.create({
      data: {
        name: 'Maithilok Admin',
        email: address.data,
        passwordHash: await bcrypt.hash(password.data, 12),
        role: 'ADMIN',
      },
    });
    console.log('Admin created. Sign in at /admin/login.');
  } finally {
    rl.close();
    await db.$disconnect();
  }
}

main().catch(() => {
  console.error('Admin setup failed. Check the database configuration and migrations.');
  process.exitCode = 1;
});
