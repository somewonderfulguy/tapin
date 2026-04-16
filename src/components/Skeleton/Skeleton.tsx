import type { ComponentProps } from 'react';

import { cn } from '@/utils';

import styles from './Skeleton.module.css';

export const Skeleton = ({ className, ...props }: ComponentProps<'div'>) => {
  return <div className={cn(styles.skeleton, className)} {...props} />;
};
