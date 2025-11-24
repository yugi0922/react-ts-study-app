import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useQuiz } from '@/hooks/useQuiz';
import { CHOICE_LIST, QUESTION } from '@/hooks/useQuiz';

const Page: NextPage = () => {
  const { userChoice, setUserChoice, result, handleSubmit } = useQuiz();

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex justify-center">
        <div>
          <h3 className="text-center text-2xl">{QUESTION}</h3>
          <div className="mt-4 flex justify-center">
            {/* 選択肢 */}
            {CHOICE_LIST.map((item, index) => (
              <Button
                key={index}
                label={item}
                onClick={() => setUserChoice(item)}
                variant="secondary"
                className={`m-2 ${userChoice === item ? 'bg-black' : ''}`}
              />
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <Button label="送信" variant="primary" onClick={handleSubmit} />
          </div>

          <h3 className="mt-8 text-center text-4xl">{result}</h3>
        </div>
      </div>
    </div>
  );
};

export default Page;
