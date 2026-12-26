const Cta = () => {
  return (
    <div className="w-full px-3 md:px-6 xl:px-36 2xl:px-[20%] py-14">
      <div className="w-full h-60 bg-dark rounded-2xl flex flex-col items-center justify-center gap-1">
        <h3 className="text-light text-4xl">Let's get in touch</h3>
        <p className="text-light text-md w-55 text-center">
          Software, Hardware. Ready for anything, anytime
        </p>
        <a
          href="mailto:tanjimrahman2008@gmail.com"
          className="text-light border-2 border-light rounded-lg px-7 py-1 mt-3 hover:text-dark active:text-dark hover:bg-light active:bg-light duration-75 cursor-pointer select-none"
        >
          Email Me
        </a>
      </div>
    </div>
  );
};

export default Cta;
