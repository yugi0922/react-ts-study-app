import { NextPage } from 'next';

import ThreeContentBoxB from '@/components/todo/ThreeContentBoxB';

const Page: NextPage = () => {
  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <ThreeContentBoxB
        title1="Title 1"
        content1="Content 1"
        title2="Title 2"
        content2="Content 2"
        title3="Title 3"
        content3="Content 3"
      />
    </div>
  );
};
export default Page;
