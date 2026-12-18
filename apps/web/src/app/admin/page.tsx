import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { AdminDashboard } from '@/features/admin/AdminDashboard';
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from '@/lib/cms/cmsAuth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Panel | DemandFlow Media CMS',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const session = verifyAdminSessionToken(token);

  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email ?? null}
    />
  );
}
