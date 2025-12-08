import { useEffect, useRef, useState } from 'react';
import { AvatarPreview } from './AvatarPreview';
import { ChangeBackgroundSidebar } from './ChangeBackgroundSidebar';
import type { Background } from './types';

const BACKGROUND_STYLES = ['Studio', 'Office', 'Outdoor', 'Gradient'];

const GRADIENTS = [
  'bg-[radial-gradient(circle_at_top,_#f97316,_#020617)]',
  'bg-[radial-gradient(circle_at_top,_#22c55e,_#020617)]',
  'bg-[radial-gradient(circle_at_top,_#6366f1,_#020617)]',
  'bg-[radial-gradient(circle_at_top,_#ec4899,_#020617)]',
  'bg-[radial-gradient(circle_at_top,_#facc15,_#020617)]',
];

const INITIAL_BACKGROUNDS: Background[] = [
  { id: 1, label: 'STUDIO 01', gradientClass: GRADIENTS[0] },
  { id: 2, label: 'OFFICE 02', gradientClass: GRADIENTS[1] },
  { id: 3, label: 'SOFT LIGHT', gradientClass: GRADIENTS[2] },
];

export const AvatarPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<string>(BACKGROUND_STYLES[0]);

  const [backgrounds, setBackgrounds] = useState<Background[]>(INITIAL_BACKGROUNDS);
  const [currentBackground, setCurrentBackground] = useState<Background>(INITIAL_BACKGROUNDS[0]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<number | null>(null);

  // чистимо інтервал на анмаунт
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleBackgroundSelect = (bg: Background) => {
    setCurrentBackground(bg);
  };

  const handleGenerate = () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);

    let value = 0;

    const id = window.setInterval(() => {
      value += 15;
      if (value > 100) value = 100;
      setProgress(value);

      if (value >= 100) {
        window.clearInterval(id);
        intervalRef.current = null;

        const randomGradient = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];

        const newBg: Background = {
          id: Date.now(),
          label: `${selectedStyle.toUpperCase()} ${String(backgrounds.length + 1).padStart(
            2,
            '0',
          )}`,
          gradientClass: randomGradient,
        };

        setBackgrounds((prev) => [newBg, ...prev].slice(0, 12));
        setCurrentBackground(newBg);
        setIsGenerating(false);
        setProgress(0);
      }
    }, 200);

    intervalRef.current = id;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex gap-8 items-center">
      <div className="flex-1">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400 mb-2">Avatar</p>
        <h1 className="text-3xl font-semibold mb-4">Choose an AI avatar</h1>
        <p className="text-slate-400 mb-6 max-w-md">
          Натисни кнопку нижче, щоб відкрити сайдбар генерації фону аватара.
        </p>

        <ChangeBackgroundSidebar
          isOpen={isSidebarOpen}
          onOpenChange={setIsSidebarOpen}
          backgroundStyles={BACKGROUND_STYLES}
          selectedStyle={selectedStyle}
          onStyleChange={setSelectedStyle}
          backgrounds={backgrounds}
          onBackgroundSelect={handleBackgroundSelect}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          progress={progress}
        />
      </div>

      <AvatarPreview background={currentBackground} />
    </div>
  );
};
