import { useEffect, useState } from 'react';

const CYCLE = { red: 'green', green: 'yellow', yellow: 'red' } as const;

type UseTrafficLight = () => {
  currentColor: keyof typeof CYCLE;
};
export const useTrafficLight: UseTrafficLight = () => {
  const [currentColor, setCurrentColor] = useState<keyof typeof CYCLE>('red');

  useEffect(() => {
    const timerId = setTimeout(() => {
      const nextColor = CYCLE[currentColor];
      setCurrentColor(nextColor);
    }, 1000);

    return () => clearTimeout(timerId);
  }, [currentColor]);

  return { currentColor };
};
