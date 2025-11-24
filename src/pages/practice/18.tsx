import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useEntry } from '@/hooks/useEntry';

const Page: NextPage = () => {
  const {
    title,
    content,
    handleChangeTitle,
    handleChangeContent,
    handleChangeFilterDate,
    handleAddEntry,
    filteredEntryList,
  } = useEntry();

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div className="w-80">
          <h2 className="text-2xl font-bold">日記アプリ</h2>
          {/* タイトル・コンテンツの入力フォーム */}
          <div>
            <input
              type="text"
              placeholder="タイトル"
              className="w-full rounded-md border px-3 py-2 outline-none"
              value={title}
              onChange={handleChangeTitle}
            />
            <textarea
              placeholder="内容"
              className="mt-4 w-full rounded-md border px-3 py-2 outline-none"
              value={content}
              onChange={handleChangeContent}
            />
            <Button label="追加" variant="primary" className="mt-4" onClick={handleAddEntry} />
          </div>

          {/* 日付フィルター */}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-base">日付フィルター</span>
            <input
              type="date"
              className="rounded-md border px-3 py-2 outline-none"
              onChange={handleChangeFilterDate}
            />
          </div>

          {/* 日記一覧表示 */}
          <div className="mt-8">
            <h2 className="text-xl font-bold">日記一覧</h2>
            <ul>
              {filteredEntryList.map((entry, index) => (
                <li key={index} className="mt-4 rounded-md border p-4">
                  <h3>{entry.title}</h3>
                  <p>{entry.content}</p>
                  <p>{entry.date.toLocaleDateString()}</p>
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
