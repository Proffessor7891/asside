import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Background } from './types';
import { cn } from '@/lib/utils';

type ChangeBackgroundSidebarProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  backgroundStyles: string[];
  selectedStyle: string;
  onStyleChange: (style: string) => void;

  backgrounds: Background[];
  onBackgroundSelect: (bg: Background) => void;

  onGenerate: () => void;
  isGenerating: boolean;
  progress: number;
};

export const ChangeBackgroundSidebar = ({
  isOpen,
  onOpenChange,
  backgroundStyles,
  selectedStyle,
  onStyleChange,
  backgrounds,
  onBackgroundSelect,
  onGenerate,
  isGenerating,
  progress,
}: ChangeBackgroundSidebarProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <Button onClick={() => onOpenChange(true)} className="rounded-full px-6">
        Change background
      </Button>

      <SheetContent side="right" className="w-full sm:max-w-md md:max-w-lg p-6 flex flex-col gap-6">
        <SheetHeader className="items-start text-left">
          <SheetTitle>Change background</SheetTitle>
          <SheetDescription>
            AI will generate a new background for your avatar while keeping your appearance
            unchanged.
          </SheetDescription>
        </SheetHeader>

        <section className="space-y-3">
          <p className="text-sm font-medium text-slate-200">Background style</p>
          <div className="flex flex-wrap gap-2">
            {backgroundStyles.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => onStyleChange(style)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm border transition',
                  selectedStyle === style
                    ? 'bg-slate-100 text-slate-900 border-slate-100'
                    : 'border-slate-700 text-slate-300 hover:bg-slate-800',
                )}>
                {style}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <Button
            className="w-full h-11 rounded-full text-base"
            onClick={onGenerate}
            disabled={isGenerating}>
            {isGenerating ? 'Generating...' : 'Generate BG for 1 credit'}
          </Button>
          <p className="text-xs text-slate-500">
            Credit will be charged only if generation is successful.
          </p>
        </section>

        <section className="space-y-3 flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-200">Your last backgrounds</p>
            <span className="text-xs text-slate-500">
              {backgrounds.length} result{backgrounds.length !== 1 && 's'}
            </span>
          </div>

          <div className="flex gap-3">
            <div className="w-20 h-28 rounded-2xl border border-slate-700 flex flex-col items-center justify-center text-xs text-slate-300">
              <div className="w-10 h-10 rounded-full border border-slate-500 flex items-center justify-center mb-1">
                {isGenerating ? `${progress}%` : 'Idle'}
              </div>
              {isGenerating ? 'Generating' : 'Ready'}
            </div>

            <ScrollArea className="flex-1 h-28">
              <div className="flex gap-3">
                {backgrounds.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => onBackgroundSelect(bg)}
                    className={cn(
                      'w-20 h-28 rounded-2xl overflow-hidden border border-slate-700 flex items-end justify-center p-1 text-[10px] font-medium text-slate-900',
                      bg.gradientClass,
                    )}>
                    <span className="bg-slate-900/60 text-slate-50 w-full text-center rounded-md py-0.5">
                      {bg.label}
                    </span>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </section>
      </SheetContent>
    </Sheet>
  );
};
