import { useEffect, useState } from 'react';

export const useTimer = (launchTimestamp: number) => {
  const [isMounted, setIsMounted] = useState(false);
  const [msLeft, setMsLeft] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);

    const update = () => {
      setMsLeft(Math.max(0, launchTimestamp - Date.now()));
    };

    const id = setInterval(update, 1000);

    return () => clearInterval(id);
  }, [launchTimestamp]);

  return { msLeft: isMounted ? msLeft : null };
};
