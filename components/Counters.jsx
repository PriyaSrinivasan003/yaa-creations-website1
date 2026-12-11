'use client';

import { useLayoutEffect } from 'react';
import { runCounters } from '@/lib/motion';

export default function Counters() {
  useLayoutEffect(() => runCounters(), []);
  return null;
}
