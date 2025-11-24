import { ChangeEvent, useState } from 'react';

type UseDisplayFeedbackReturn = () => {
  feedbackList: string[];
  handleInputChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: () => void;
  inputValue: string;
};

export const useDisplayFeedback: UseDisplayFeedbackReturn = () => {
  const [inputValue, setInputValue] = useState('');
  const [feedbackList, setFeedbackList] = useState<string[]>([]);

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = () => {
    if (!inputValue.trim()) {
      return;
    }

    setFeedbackList([...feedbackList, inputValue]);
    setInputValue('');
  };
  return { feedbackList, handleInputChange, handleSubmit, inputValue };
};
