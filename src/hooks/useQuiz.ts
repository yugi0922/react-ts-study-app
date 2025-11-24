import { useState } from 'react';

export const QUESTION = 'Reactはどのようなものですか?';
export const CHOICE_LIST = ['ライブラリ', 'フレームワーク', '言語', 'ミドルウェア'];
export const ANSWER = 'ライブラリ';

type UseQuiz = () => {
  userChoice: string;
  setUserChoice: (choice: string) => void;
  result: string;
  handleSubmit: () => void;
};

export const useQuiz: UseQuiz = () => {
  const [userChoice, setUserChoice] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const handleSubmit = () => {
    if (userChoice === ANSWER) {
      setResult('正解です！');
    } else {
      setResult('不正解です。');
    }
  };
  return { userChoice, setUserChoice, result, handleSubmit };
};
