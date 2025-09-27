import React, { useState, useCallback } from 'react';

interface Ripple {
  id: string;
  x: number;
  y: number;
}

export const RippleEffect: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const createRipple = useCallback((event: React.MouseEvent) => {
    const target = event.target as HTMLElement;
    if (
      target.tagName !== 'BUTTON' && 
      !target.classList.contains('floating-object') &&
      !target.closest('button')
    ) {
      const newRipple: Ripple = {
        id: Date.now().toString(),
        x: event.clientX,
        y: event.clientY,
      };

      setRipples(prev => [...prev, newRipple]);

      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 600);
    }
  }, []);

  return (
    <div onClick={createRipple} className="relative h-full">
      {children}
      {ripples.map(ripple => (
        <div
          key={ripple.id}
          className="fixed w-5 h-5 bg-white/30 rounded-full pointer-events-none z-[999] animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            transform: 'scale(0)',
            animation: 'ripple 0.6s ease-out forwards'
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.3;
          }
          100% {
            transform: scale(20);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};