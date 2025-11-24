import { useState } from 'react';

type UseChangeBgColor = () => {
  colorIndex: number;
  changeColor: () => void;
};

export const useChangeBgColorB: UseChangeBgColor = () => {
  const COLORS = ['red', 'blue', 'green'] as const;
  const [colorIndex, setColorIndex] = useState(0);
  const changeColor = () => {
    setColorIndex((prevColorIndex) => (prevColorIndex + 1) % COLORS.length);
  };
  return { colorIndex, changeColor };
};
