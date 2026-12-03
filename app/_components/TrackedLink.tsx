'use client';

import Link from 'next/link';
import { track } from '@vercel/analytics';
import type { ComponentProps } from 'react';

type Props = ComponentProps<typeof Link> & {
  event: 'cta_clicked' | 'booking_clicked' | 'contact_clicked';
  analyticsTarget: string;
  location: string;
};

export function TrackedLink({ event, analyticsTarget, location, onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) track(event, { target: analyticsTarget, location });
      }}
    />
  );
}
