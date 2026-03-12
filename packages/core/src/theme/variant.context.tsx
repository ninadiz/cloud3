'use client';

import { createContext, useContext, ReactNode } from 'react';

interface VariantContextValue {
  variant: string;
}

const VariantContext = createContext<VariantContextValue | null>(null);

export function VariantProvider({
  variant,
  children,
}: {
  variant: string;
  children: ReactNode;
}) {
  return (
    <VariantContext.Provider value={{ variant }}>
      {children}
    </VariantContext.Provider>
  );
}

export function useVariant(): VariantContextValue {
  const ctx = useContext(VariantContext);
  if (!ctx) throw new Error('useVariant must be used inside <VariantProvider>');
  return ctx;
}
