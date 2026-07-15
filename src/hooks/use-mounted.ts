'use client';

import { useEffect, useState } from 'react';

/**
 * True once the component has mounted on the client.
 *
 * THIS HAS EXACTLY ONE SANCTIONED CALL SITE: `ui/theme-toggle.tsx`.
 *
 * PART7 grants a single hydration exemption — "Theme toggle alone may wait for
 * mount" — and this hook is that exemption made explicit. It is not a general
 * escape hatch for hydration mismatches. Reaching for it anywhere else means the
 * component is reading browser state it should have received as a prop, and the fix
 * is the prop, not this hook.
 *
 * Why the toggle genuinely needs it: the resolved theme is unknowable on the server
 * (it lives in localStorage / the OS preference), so the icon the toggle should
 * render is unknowable at SSR time. Rendering one and correcting it on hydration is
 * a mismatch; waiting one frame is not.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
