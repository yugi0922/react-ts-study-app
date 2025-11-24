import { useState } from 'react';

type UseMemoAppReturn = {
  memo: string;
  memoList: string[];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddMemo: () => void;
  handleDeleteMemo: (index: number) => void;
};

export const useMemoApp = (): UseMemoAppReturn => {
  // ここにカスタムフックのロジックを実装できます
  const [memo, setMemo] = useState('');
  const [memoList, setMemoList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMemo(e.target.value);
  };

  const handleAddMemo = () => {
    if (memo.trim() === '') return; // 空のメモは追加しない
    setMemoList([...memoList, memo]);
    setMemo(''); // 入力欄をクリア
  };

  const handleDeleteMemo = (index: number) => {
    const newMemoList = memoList.filter((_, i) => i !== index);
    setMemoList(newMemoList);
  };

  return {
    memo,
    memoList,
    handleChange,
    handleAddMemo,
    handleDeleteMemo,
  };
};
