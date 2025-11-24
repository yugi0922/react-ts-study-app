import { useState, useMemo } from 'react';

type Entry = {
  title: string;
  content: string;
  date: Date;
};

type UseEntryReturn = {
  title: string;
  content: string;
  handleChangeTitle: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangeContent: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleChangeFilterDate: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddEntry: () => void;
  filteredEntryList: Entry[];
};

export const useEntry = (): UseEntryReturn => {
  const [entryList, setEntryList] = useState<Entry[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [filterDate, setFilterDate] = useState<Date | null>(null);

  const handleAddEntry = () => {
    if (!title || !content) return;

    const newEntry: Entry = {
      title,
      content,
      date: new Date(),
    };
    setEntryList((prev) => [...prev, newEntry]);
    setTitle('');
    setContent('');
  };

  const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleChangeContent = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleChangeFilterDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterDate(new Date(e.target.value));
  };

  const filteredEntryList = useMemo(() => {
    if (!filterDate) return entryList;

    return entryList.filter(
      (entry) =>
        entry.date.getFullYear() === filterDate.getFullYear() &&
        entry.date.getMonth() === filterDate.getMonth() &&
        entry.date.getDate() === filterDate.getDate(),
    );
  }, [entryList, filterDate]);

  return {
    title,
    content,
    handleChangeTitle,
    handleChangeContent,
    handleChangeFilterDate,
    handleAddEntry,
    filteredEntryList,
  };
};
