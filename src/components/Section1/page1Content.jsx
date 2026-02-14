import React from 'react'; // Importing React for JSX
import LeftContent from './leftContent';
import RightContent from './rightContent';

const Page1Content = (props) =>
   {
  return (
    <div className='py-10 gap-10 flex items-center justify-between px-18'>
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
}

export default Page1Content;
