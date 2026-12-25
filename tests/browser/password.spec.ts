import { test, expect } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { randomBytes, randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';

const db = new PrismaClient();
test.afterAll(async () => db.$disconnect());

test('signup and reset give the same guidance before sending a short password', async ({
  page,
}) => {
  for (const path of ['/register', '/reset-password']) {
    await page.goto(path);
    if (path === '/register') {
      await page.getByLabel('Full name', { exact: true }).fill('QA Customer');
      await page.getByLabel('Email address', { exact: true }).fill('qa@example.invalid');
    }
    const field = page.getByLabel('Password (15+ characters)', { exact: true });
    await expect(field).toHaveAttribute('autocomplete', 'new-password');
    await expect(page.locator('#password-hint')).toContainText('72 UTF-8 bytes');
    await field.fill(randomBytes(3).toString('hex'));
    await page.locator('.auth-form button[type="submit"]').click();
    await expect(page.locator('.auth-form [role="alert"]')).toHaveText(
      'Use at least 15 characters.',
    );
  }
});

for (const role of ['CUSTOMER', 'ADMIN'] as const) {
  test(`existing ${role.toLowerCase()} can still sign in with a legacy password`, async ({
    page,
  }) => {
    const email = `qa-legacy-${randomUUID()}@example.invalid`;
    const password = randomBytes(3).toString('hex');
    const user = await db.user.create({
      data: { name: 'QA Legacy', email, role, passwordHash: await bcrypt.hash(password, 12) },
    });
    try {
      await page.goto(role === 'ADMIN' ? '/admin/login' : '/login');
      await page.getByLabel('Email address', { exact: true }).fill(email);
      const field = page.getByLabel('Password', { exact: true });
      await expect(field).toHaveAttribute('autocomplete', 'current-password');
      await field.fill(password);
      await page.getByRole('button', { name: 'Sign in', exact: true }).click();
      await expect(page).toHaveURL(role === 'ADMIN' ? '/admin' : '/account');
      const current = await db.user.findUniqueOrThrow({ where: { id: user.id } });
      expect(current.passwordHash === user.passwordHash).toBe(true);
    } finally {
      await db.session.deleteMany({ where: { userId: user.id } });
      await db.user.delete({ where: { id: user.id } });
    }
  });
}
