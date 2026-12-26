const About = () => {
  return (
    <div className="mt-24 px-4 w-full flex items-center xl:justify-center gap-10">
      <div>
        <div className="h-70 w-53 bg-dark rounded-2xl overflow-hidden hidden xl:block">
          <img src="/aboutImg.jpg" alt="" className="w-full h-full" />
        </div>
      </div>
      <div>
        <p className="text-2xl text-dark font-medium">About Me</p>
        <h3 className="text-4xl font-medium mt-3">Tanjim Rahman</h3>
        <p className="text-2xl text-dark sm:w-[90%] xl:w-200">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The point of
          using Lorem Ipsum is that it has a more-or-less normal distribution of
          letters, as opposed to using 'Content here, content here', making it
          look like readable English. Many desktop publishing packages and
        </p>
      </div>
    </div>
  );
};

export default About;
