import { PrismaClient } from '@prisma/client';
import { randomBytes, scryptSync } from 'node:crypto';

const prisma = new PrismaClient();

const DEV_ADMIN_EMAIL = 'admin@demandflow.local';
const DEV_ADMIN_PASSWORD = 'ChangeMe!DevOnly2026';

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}

async function main() {
  const permissions = [
    { key: 'users:read', description: 'View users' },
    { key: 'users:write', description: 'Create and update users' },
    { key: 'roles:manage', description: 'Manage roles and permissions' },
    { key: 'cms:read', description: 'View pages and content' },
    { key: 'cms:write', description: 'Create and update pages and content' },
    { key: 'blog:read', description: 'View blog posts' },
    { key: 'blog:write', description: 'Create and update blog posts' },
    { key: 'services:write', description: 'Manage services catalog' },
    { key: 'enquiries:read', description: 'View contact enquiries' },
    { key: 'enquiries:write', description: 'Update contact enquiries' },
    { key: 'media:write', description: 'Upload and manage media assets' },
    { key: 'presenter:manage', description: 'Manage AI presenter configuration' },
    { key: 'settings:manage', description: 'Manage application settings' },
    { key: 'audit:read', description: 'View audit logs' },
  ];

  for (const p of permissions) {
    await prisma.permission.upsert({
      where: { key: p.key },
      update: { description: p.description },
      create: p,
    });
  }

  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin', description: 'Full administrative access' },
  });

  const editorRole = await prisma.role.upsert({
    where: { name: 'editor' },
    update: {},
    create: { name: 'editor', description: 'Content editing access' },
  });

  const allPerms = await prisma.permission.findMany();
  const editorPermKeys = new Set([
    'cms:read',
    'cms:write',
    'blog:read',
    'blog:write',
    'media:write',
  ]);

  for (const perm of allPerms) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: { roleId: adminRole.id, permissionId: perm.id },
      },
      update: {},
      create: { roleId: adminRole.id, permissionId: perm.id },
    });
    if (editorPermKeys.has(perm.key)) {
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: { roleId: editorRole.id, permissionId: perm.id },
        },
        update: {},
        create: { roleId: editorRole.id, permissionId: perm.id },
      });
    }
  }

  await prisma.user.upsert({
    where: { email: DEV_ADMIN_EMAIL },
    update: {},
    create: {
      email: DEV_ADMIN_EMAIL,
      fullName: 'DemandFlow Admin',
      passwordHash: hashPassword(DEV_ADMIN_PASSWORD),
      status: 'active',
      emailVerifiedAt: new Date(),
      roles: { create: { roleId: adminRole.id } },
    },
  });

  console.log('Seed complete: permissions, roles (admin/editor), dev admin user.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
