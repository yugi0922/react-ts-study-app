import { NextPage } from 'next';

import { useShowRealTImeText } from '@/hooks/useShowRealTImeText';

const Page: NextPage = () => {
  const { text, onChangeText } = useShowRealTImeText();

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div className="flex justify-center ">
        <div>
          <h2 className="mb-4 text-6xl">{text}</h2>
          <div className="flex justify-center">
            <input type="text" className="border p-2" onChange={onChangeText} />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;
