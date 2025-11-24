import { useState } from 'react';

type UseChangeCelsiusToFahrenheit = () => {
  celsius: number;

  changeFahrenheit: number;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const useChangeCelsiusToFahrenheit: UseChangeCelsiusToFahrenheit = () => {
  const [celsius, setCelsius] = useState<number>(0);
  const changeFahrenheit = (celsius * 9) / 5 + 32;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCelsius(Number(e.target.value));
  };
  return { celsius, changeFahrenheit, handleInputChange };
};
