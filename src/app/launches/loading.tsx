import { PuffLoader } from 'react-spinners';

const Loading = () => {
  return (
    <section className="flex w-dvh flex-1 flex-col items-center justify-center">
      <PuffLoader color="#fff" size={120} speedMultiplier={1.5} />
    </section>
  );
};

export default Loading;
