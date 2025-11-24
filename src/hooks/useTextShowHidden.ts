import { useState } from 'react';

type UseTextShowHidden = () => {
  isHidden: boolean;
  onClickShow: () => void;
  onClickHidden: () => void;
};

export const useTextShowHidden: UseTextShowHidden = () => {
  const [isHidden, setIsHidden] = useState(false);

  const onClickShow = () => setIsHidden(true);
  const onClickHidden = () => setIsHidden(false);

  return { isHidden, onClickShow, onClickHidden };
};
