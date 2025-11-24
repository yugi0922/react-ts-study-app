import { useState } from 'react';

type UseTextShowHidden = () => {
  hidden: boolean;
  onClickShow: () => void;
  onClickHidden: () => void;
};

export const useTextShowHiddenB: UseTextShowHidden = () => {
  const [hidden, setHidden] = useState(false);
  const onClickShow = () => setHidden(true);
  const onClickHidden = () => setHidden(false);
  return { hidden, onClickShow, onClickHidden };
};
