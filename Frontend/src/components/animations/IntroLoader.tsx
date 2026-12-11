import { useEffect, useRef, useState } from 'react';
import './IntroLoader.css';

interface IntroLoaderProps {
  onComplete: () => void;
  quick?: boolean;
  monogram?: string;
  subtitle?: string;
}

export default function IntroLoader({
  onComplete,
  quick = false,
  monogram = 'GG',
  subtitle = 'Full‑Stack Developer · Kanpur, India',
}: IntroLoaderProps) {
  const [phase, setPhase] = useState(0);
  const timeoutRefs = useRef<number[]>([]);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const enterDelay = quick ? 20 : 300;
    const exitDelay = quick ? 380 : 1600;
    const doneDelay = quick ? 750 : 2200;

    const t1 = setTimeout(() => setPhase(1), enterDelay);
    const t2 = setTimeout(() => setPhase(2), exitDelay);
    const t3 = setTimeout(() => {
      setPhase(3);
      onCompleteRef.current();
    }, doneDelay);
    timeoutRefs.current = [t1, t2, t3];
    return () => timeoutRefs.current.forEach(clearTimeout);
  }, [quick]);

  if (phase === 3) return null;

  return (
    <div className={`intro-loader ${phase >= 2 ? 'intro-loader--exit' : ''}`}>
      <div className={`intro-loader__content ${phase >= 1 ? 'intro-loader__content--visible' : ''}`}>
        <div className="intro-loader__brand font-heading">
          <span className="intro-loader__gg">{monogram}</span>
          <span className="intro-loader__slash font-mono">/</span>
        </div>
        <div className="intro-loader__tag font-mono">
          {subtitle}
        </div>
        <div className="intro-loader__bar">
          <div className="intro-loader__bar-fill" />
        </div>
      </div>
    </div>
  );
}

