import { NextPage } from 'next';

import { useTrafficLight } from '@/hooks/useTrafficLight';

const Page: NextPage = () => {
  useTrafficLight;
  const { currentColor } = useTrafficLight();

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div
          className={`size-12 rounded-full ${currentColor === 'red' ? 'bg-red-500' : 'bg-gray-600'}`}
        ></div>
        <div
          className={`size-12 rounded-full ${currentColor === 'yellow' ? 'bg-yellow-500' : 'bg-gray-600'}`}
        ></div>
        <div
          className={`size-12 rounded-full ${currentColor === 'green' ? 'bg-green-500' : 'bg-gray-600'}`}
        ></div>
      </div>
    </div>
  );
};

export default Page;
