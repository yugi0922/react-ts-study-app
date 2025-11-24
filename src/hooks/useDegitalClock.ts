'use client';

import { useEffect, useState } from 'react';

type UseDigitalClock = () => {
  currentTime: string;
};

export const useDigitalClock: UseDigitalClock = () => {
  const [currentTime, setCurrentTime] = useState<string>(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return { currentTime };
};
