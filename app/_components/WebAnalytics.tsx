'use client';

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';
import { usePathname } from 'next/navigation';

function publicEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  const url = new URL(event.url);
  if (url.pathname === '/dashboard' || url.pathname.startsWith('/dashboard/')) return null;
  // Never send query strings or fragments, which can contain personal data.
  url.search = '';
  url.hash = '';
  return { ...event, url: url.toString() };
}

export function WebAnalytics() {
  const pathname = usePathname();
  if (pathname === '/dashboard' || pathname?.startsWith('/dashboard/')) return null;
  return <Analytics beforeSend={publicEvent} />;
}
