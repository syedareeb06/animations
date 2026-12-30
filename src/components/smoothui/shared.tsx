import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function AnimatedGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  preset?: string;
  variants?: unknown;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedText({
  children,
  as = 'span',
  className,
}: {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
}) {
  const Tag = as;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Tag className={cn(className)}>{children}</Tag>
    </motion.div>
  );
}

export function HeroHeader({ className }: { className?: string }) {
  return (
    <header className={cn('flex w-full items-center justify-between px-6 py-4 text-sm', className)}>
      <span className="font-bold tracking-tight">React Uis</span>
      <nav className="flex items-center gap-5 text-muted-foreground">
        <span>Features</span>
        <span>Docs</span>
        <span>Pricing</span>
      </nav>
    </header>
  );
}
