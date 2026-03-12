import { useId } from 'react';

export function usePropId(id?: string): string {
  const generatedId = useId();
  return id ?? generatedId;
}
