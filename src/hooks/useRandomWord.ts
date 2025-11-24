import { useEffect, useState } from 'react';
const WORDS = ['apple', 'banana', 'cherry'];

type UseRandomWord = () => {
  currentWord: string;
};

export const useRandomWord: UseRandomWord = () => {
  const [currentWord, setCurrentWord] = useState<string>('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    setCurrentWord(WORDS[randomIndex]);
  }, []);

  return { currentWord };
};
