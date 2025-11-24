import { useEffect, useState } from 'react';

type UseTimer = () => {
  handleClickToggle: () => void;
  handleClickReset: () => void;
  currentSeconds: number;
  isActive: boolean;
};
export const useTimer: UseTimer = () => {
  const [currentSeconds, setCurrentSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let timerId: NodeJS.Timeout | undefined = undefined;
    if (isActive) {
      timerId = setInterval(() => {
        setCurrentSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else if (!isActive && currentSeconds !== 0) {
      clearInterval(timerId);
    }
    return () => clearInterval(timerId);
  }, [isActive, currentSeconds]);

  const handleClickToggle = () => {
    setIsActive((prevIsActive) => !prevIsActive);
  };

  const handleClickReset = () => {
    setCurrentSeconds(0);
    setIsActive(false);
  };

  return { currentSeconds, handleClickToggle, handleClickReset, isActive };
};
