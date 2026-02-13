'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function LangAttribute() {
  const pathname = usePathname();
  const lang = pathname.startsWith('/kk') ? 'kk' : 'ru';

  useEffect(() => {
    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
  }, [lang]);

  return null;
}
