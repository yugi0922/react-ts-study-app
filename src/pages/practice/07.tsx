import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useDisplayFeedback } from '@/hooks/useDisplayFeedback';

const Page: NextPage = () => {
  const { feedbackList, handleInputChange, handleSubmit, inputValue } = useDisplayFeedback();
  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div className="flex justify-center">
        <div>
          <textarea
            placeholder="入力してください"
            value={inputValue}
            onChange={handleInputChange}
          />
          <div className="mt-4 flex justify-center">
            <Button variant="primary" label="送信する" onClick={handleSubmit} />
          </div>
          <div className="mt-4">
            {feedbackList.map((feedback, index) => (
              <li key={index}>{feedback}</li>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
