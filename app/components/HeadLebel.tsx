import Link from 'next/link';

const HeadLabel = () => {
  return (
    <div className="w-full dark:bg-emerald-900  font-bold text-center p-2 ">
      <p>
        Call for our wholesale price list{' '}
        <Link
          href="tel:+13162086583"
          className="text-blue-300"
        >
          +1 (316) 208-6583
        </Link>
      </p>
    </div>
  );
};

export default HeadLabel;
