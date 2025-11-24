import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useMemoApp } from '@/hooks/useMemoApp';

const Page: NextPage = () => {
  useMemoApp;
  const { memo, memoList, handleChange, handleAddMemo, handleDeleteMemo } = useMemoApp();

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div>
          {/* 入力フォーム */}
          <div>
            <input
              type="text"
              className="rounded-md border px-3 py-2 outline-none"
              placeholder="メモを入力"
              value={memo}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-center">
            <Button variant="primary" label="追加" className="mt-4" onClick={handleAddMemo} />
          </div>

          {/* メモリスト */}
          <ul className="mt-4">
            {memoList.map((memo, index) => (
              <li
                key={index}
                className="flex items-center justify-between border-b  py-2 text-base"
              >
                {memo}{' '}
                <Button
                  variant="error-secondary"
                  label="削除"
                  onClick={() => handleDeleteMemo(index)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Page;
