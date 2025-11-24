import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useChangeBgColor } from '@/hooks/useChangeBgColor';

const COLORS = ['red', 'blue', 'green'] as const;

const Page: NextPage = () => {
  const { colorIndex, changeColor } = useChangeBgColor();

  return (
    <div className="h-screen pt-8" style={{ backgroundColor: COLORS[colorIndex] }}>
      <div className="flex justify-center">
        <Button variant="primary" label="色を変更" onClick={changeColor} />
      </div>
    </div>
  );
};
export default Page;
