const Hero = () => {
  return (
    <div className="min-h-screen h-screen w-full px-5 py-20 grid grid-rows-2">
      <div className="order-2 flex flex-col items-center gap-3 min-w-0">
        <div className="w-full min-w-0">
          <h1 className="wrap-break-word text-center text-5xl text-black">
            Hello, I am Tanjim Rahman
          </h1>
        </div>
        <p className="text-xl text-dark">Student | Programmer | Maker</p>
      </div>
      <div className="flex justify-center items-end pb-20">
        <div className="order-1 relative w-40 h-40 flex flex-col justify-center items-center">
          <img
            src="/crane.svg"
            alt=""
            className="crane absolute -z-10 -top-270"
          />
          <div className="pfp absolute w-full h-full bg-dark sm:bg-red-600 md:bg-green-600 lg:bg-orange-600 xl:bg-violet-600 2xl:bg-blue-600 rounded-3xl -top-122"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
