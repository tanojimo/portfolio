const Hero = () => {
  return (
    <div className="min-h-screen h-screen w-full px-5 lg:px-10 xl:px-25 py-20 grid grid-rows-2 lg:grid-cols-2 lg:grid-rows-none">
      <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start lg:justify-center gap-3 min-w-0">
        <div className="lg:w-min min-w-0">
          <h1 className="wrap-break-word text-center text-5xl text-black lg:heroText">
            Hello, I am Tanjim Rahman
          </h1>
        </div>
        <p className="text-xl text-dark lg:ml-1">
          Student | Programmer | Maker
        </p>
      </div>
      <div className="order-1 lg:order-2 flex justify-center lg:justify-end items-end lg:items-center pb-20 lg:pb-0">
        <div className="relative w-40 h-40 flex flex-col justify-center items-center">
          <img
            src={`${import.meta.env.BASE_URL}crane.svg`}
            alt=""
            className="crane absolute -z-10 -top-270"
          />
          <div className="pfp absolute w-full h-full bg-dark rounded-3xl -top-122 overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}heroImg.jpg`}
              alt=""
              className="scale-[130%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
