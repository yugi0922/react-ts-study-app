import { useState } from 'react';

type UseShowRealTImeText = () => {
  text: string;
  onChangeText: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const useShowRealTImeText: UseShowRealTImeText = () => {
  const [text, setText] = useState<string>('');
  const onChangeText = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return { text, setText, onChangeText };
};
