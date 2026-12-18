import * as T from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils';
import type { ComponentProps } from 'react';

export const Tabs = T.Root;
export function TabsList({ className, ...p }: ComponentProps<typeof T.List>) {
  return <T.List className={cn('inline-flex items-center gap-1 rounded-lg border border-line bg-surface p-1', className)} {...p} />;
}
export function TabsTrigger({ className, ...p }: ComponentProps<typeof T.Trigger>) {
  return (
    <T.Trigger
      className={cn('rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg data-[state=active]:bg-surface-3 data-[state=active]:text-fg', className)}
      {...p}
    />
  );
}
export function TabsContent({ className, ...p }: ComponentProps<typeof T.Content>) {
  return <T.Content className={cn('mt-4 focus-visible:outline-none', className)} {...p} />;
}
