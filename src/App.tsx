/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

export default function App() {
  const [hash, setHash] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#dev' ? '#dev' : ''
  );

  useEffect(() => {
    const syncHash = () => {
      setHash(window.location.hash === '#dev' ? '#dev' : '');
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  return (
    <main className="h-dvh w-screen max-w-full overflow-hidden bg-[#f2f5ee]">
      <iframe
        src={`./assets/aistudio/Souvenir_-_Update_0a308d0d.html${hash}`}
        title="Indonesian Souvenir Catalog - Wildlife & History"
        allowFullScreen
        className="block h-full w-full border-0"
      />
    </main>
  );
}
