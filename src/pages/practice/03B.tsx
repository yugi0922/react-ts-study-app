import { NextPage } from 'next';
import { useState } from 'react';

import Button from '@/components/common/parts/Button';

const Page: NextPage = () => {
  const [count, setCount] = useState<number>(0);
  const onClickCountUp = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div>
        <h2 className="mb-4 text-center text-6xl">{count}</h2>
        <Button variant="primary" label="カウントアップ" onClick={onClickCountUp} />
      </div>
    </div>
  );
};
export default Page;
