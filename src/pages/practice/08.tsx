import { NextPage } from 'next';

import { useChangeCelsiusToFahrenheit } from '@/hooks/useChangeCelciusToFahrenheit';

const Page: NextPage = () => {
  const { celsius, changeFahrenheit, handleInputChange } = useChangeCelsiusToFahrenheit();

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div className="flex justify-center">
        <div>
          <div className="mt-4 flex items-center">
            <div>
              <label htmlFor="celcius">摂氏温度：</label>
              <input
                type="number"
                id="celcius"
                className="mb-2 ml-2 rounded-md border border-gray-300 p-1"
                value={celsius}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <p>華氏温度：{changeFahrenheit}</p>
        </div>
      </div>
    </div>
  );
};

export default Page;
