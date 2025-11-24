type UseCountUp = () => {
  count: number;
  onClickCountUp: () => void;
};

export const useCountUp: UseCountUp = () => {
  const [count, setCount] = useState<number>(0);

  const onClickCountUp = () => {
    setCount((prev) => prev + 1);
  };

  return { count, onClickCountUp };
};
import { useState } from 'react';
