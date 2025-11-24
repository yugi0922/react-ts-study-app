import { NextPage } from 'next';

import { useRandomWord } from '@/hooks/useRandomWord';

const Page: NextPage = () => {
  const { currentWord } = useRandomWord();
  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div className="text-center text-2xl">{currentWord}</div>
      </div>
    </div>
  );
};

export default Page;
