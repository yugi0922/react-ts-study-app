import { NextPage } from 'next';
import { useState } from 'react';

import Button from '@/components/common/parts/Button';

type User = {
  name: string;
  age: number;
};

const initialUsers: User[] = [
  { name: 'Alice', age: 22 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 30 },
];

const Page: NextPage = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<User[]>(initialUsers);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAge(e.target.value);
  };

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleAddUser = () => {
    if (!name || !age) return;
    if (isNaN(Number(age))) return;
    if (Number(age) < 0) return;

    const newUser: User = { name, age: Number(age) };
    setUsers([...users, newUser]);
    setName('');
    setAge('');
  };

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div className="w-80">
          <h2 className="text-2xl font-bold">ユーザー検索アプリ</h2>

          {/* ユーザー追加フォーム */}
          <div className="mt-8">
            <h3 className="text-base">ユーザー追加フォーム</h3>
            <input
              type="text"
              placeholder="名前"
              className="mt-4 w-full rounded-md border px-3 py-2 outline-none"
              value={name}
              onChange={handleNameChange}
            />
            <input
              type="text"
              placeholder="年齢"
              className="mt-4 w-full rounded-md border px-3 py-2 outline-none"
              value={age}
              onChange={handleAgeChange}
            />

            {/* 追加ボタン */}
            <Button
              variant="primary"
              label="ユーザー追加"
              className="mt-4"
              onClick={handleAddUser}
            ></Button>
          </div>

          {/* ユーザー検索フォーム */}
          <div className="mt-12">
            <h3 className="text-base">検索フィルター</h3>
            <input
              type="text"
              placeholder="ユーザー検索"
              className="mt-4 w-full rounded-md border px-3 py-2 outline-none"
              value={query}
              onChange={handleQueryChange}
            />

            {/* ユーザー一覧 */}
            <ul className="mt-6">
              {users.map((user, index) => (
                <li key={index} className="flex justify-between border-b p-4 text-sm">
                  <span>{user.name}</span>
                  <span>{user.age} 歳</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
