import { useEffect, useRef, useState } from 'react';
import { useNuiEvent } from '../../hooks/useNuiEvent';
import { fetchNui } from '../../utils/fetchNui';
import { ProgressbarProps } from './types';

const Progressbar: React.FC = () => {
  const [data, setData] = useState<ProgressbarProps | null>(null);
  const [percent, setPercent] = useState(0);
  const frame = useRef<number>();

  const stop = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    setData(null);
  };

  useNuiEvent<ProgressbarProps>('progress', (progress) => {
    if (frame.current) cancelAnimationFrame(frame.current);
    setData(progress);
    setPercent(0);

    const start = performance.now();

    const tick = (now: number) => {
      const value = Math.min((now - start) / progress.duration, 1);
      setPercent(Math.floor(value * 100));

      if (value < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setData(null);
        fetchNui('progressComplete').catch(() => {});
      }
    };

    frame.current = requestAnimationFrame(tick);
  });

  useNuiEvent('progressCancel', stop);

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  if (!data) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 360,
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          position: 'relative',
          height: 28,
          background: 'rgba(0, 0, 0, 0.5)',
          borderRadius: 14,
          overflow: 'hidden',
        }}
      >
        <div style={{ width: `${percent}%`, height: '100%', background: '#3b82f6' }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            lineHeight: '28px',
            fontSize: 13,
            fontWeight: 'bold',
            color: '#fff',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)',
          }}
        >
          {data.label} ({percent}%)
        </div>
      </div>
      {data.cancelLabel && (
        <div style={{ marginTop: 6, fontSize: 12, color: '#fff', textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)' }}>
          {data.cancelKey && `[${data.cancelKey}] `}
          {data.cancelLabel}
        </div>
      )}
    </div>
  );
};

export default Progressbar;
