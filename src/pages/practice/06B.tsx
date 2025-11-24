import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useChangeBgColorB } from '@/hooks/UseChangeBgColorB';

const COLORS = ['red', 'blue', 'green'] as const;

const Page: NextPage = () => {
  const { colorIndex, changeColor } = useChangeBgColorB();

  return (
    <div className="h-screen pt-8" style={{ backgroundColor: COLORS[colorIndex] }}>
      <div>
        <Button variant="primary" label="色を変更" onClick={changeColor} />
      </div>
    </div>
  );
};
export default Page;
