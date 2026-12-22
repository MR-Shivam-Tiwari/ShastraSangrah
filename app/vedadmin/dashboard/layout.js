import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, isValidSession } from '@/lib/adminSession';
import DashboardShell from './DashboardShell';

export default function DashboardLayout({ children }) {
  if (!isValidSession(cookies().get(SESSION_COOKIE)?.value)) {
    redirect('/vedadmin');
  }
  return <DashboardShell>{children}</DashboardShell>;
}
