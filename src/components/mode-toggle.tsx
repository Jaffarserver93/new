'use client';

import * as React from 'react';
import { Moon, Sun, Palette } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ModeToggle() {
  const [mounted, setMounted] = React.useState(false);
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder or null on the server and initial client render
    return (
       <div className="flex items-center space-x-2">
        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-1 flex items-center space-x-1 h-[40px] w-[100px]">
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-1 flex items-center space-x-1">
        <button
          onClick={() => setTheme('dark')}
          aria-pressed={theme === 'dark'}
          className={`p-2 rounded-lg transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-primary text-primary-foreground shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
          }`}
          aria-label="Set dark theme"
        >
          <Moon className="w-4 h-4" />
        </button>
        <button
          onClick={() => setTheme('light')}
          aria-pressed={theme === 'light'}
          className={`p-2 rounded-lg transition-all duration-300 ${
            theme === 'light'
              ? 'bg-primary text-primary-foreground shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
          }`}
          aria-label="Set light theme"
        >
          <Sun className="w-4 h-4" />
        </button>
        <button
          onClick={() => setTheme('system')}
          aria-pressed={theme === 'system'}
          className={`p-2 rounded-lg transition-all duration-300 ${
            theme === 'system'
              ? 'bg-primary text-primary-foreground shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
          }`}
          aria-label="Set system theme"
        >
          <Palette className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
