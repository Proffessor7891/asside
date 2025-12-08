import type { Background } from './types';
import { cn } from '@/lib/utils';

type AvatarPreviewProps = {
  background: Background;
};

export const AvatarPreview = ({ background }: AvatarPreviewProps) => {
  return (
    <div className="hidden md:flex flex-1 justify-end">
      <div
        className={cn(
          'relative w-64 h-96 rounded-3xl overflow-hidden border border-slate-800 flex items-end justify-center',
          background.gradientClass,
        )}>
        <div className="w-24 h-24 rounded-full bg-slate-900/60 border border-slate-100 mb-10" />
        <div className="absolute left-4 bottom-4 text-sm text-slate-50">Alice</div>
      </div>
    </div>
  );
};
