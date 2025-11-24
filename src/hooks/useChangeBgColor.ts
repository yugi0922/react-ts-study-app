import { useState } from 'react';

export const COLORS = ['red', 'blue', 'green'] as const;

type UseChangeBgColor = () => {
  colorIndex: number;
  changeColor: () => void;
};

export const useChangeBgColor: UseChangeBgColor = () => {
  const [colorIndex, setColorIndex] = useState(0);

  const changeColor = () => {
    setColorIndex((prevColorIndex) => (prevColorIndex + 1) % COLORS.length);
  };
  return { colorIndex, changeColor };
};
