'use client';

import { AuthProvider } from '@/lib/auth-context';
import { AppProvider } from '@/lib/app-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AppProvider>
        {children}
      </AppProvider>
    </AuthProvider>
  );
}
