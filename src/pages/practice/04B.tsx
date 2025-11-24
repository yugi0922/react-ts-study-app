import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useTextShowHiddenB } from '@/hooks/useTextShowHiddenB';

const Page: NextPage = () => {
  const { hidden, onClickShow, onClickHidden } = useTextShowHiddenB();

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div>
        <div className="flex h-96 flex-col items-center justify-center gap-4 border">
          {hidden && <h2 className="mb-4 text-6xl">こんにちは</h2>}
          <div className="flex  gap-4">
            <Button variant="primary" label="表示" onClick={onClickShow} />
            <Button variant="primary" label="非表示" onClick={onClickHidden} />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;
