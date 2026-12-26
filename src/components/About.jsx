const About = () => {
  return (
    <div className="mt-24 px-4 w-full flex items-center xl:justify-center gap-10">
      <div>
        <div className="h-70 w-53 bg-dark rounded-2xl overflow-hidden hidden xl:block">
          <img
            src={`${import.meta.env.BASE_URL}/aboutImg.jpg`}
            alt=""
            className="w-full h-full"
          />
        </div>
      </div>
      <div>
        <p className="text-2xl text-dark font-medium">About Me</p>
        <h3 className="text-4xl font-medium mt-3">Tanjim Rahman</h3>
        <p className="text-2xl text-dark sm:w-[90%] xl:w-200">
          I am a curious developer from Bangladesh. I am passionate about
          programming, technology, robotics, problem-solving and building
          things. I have done many programming and robotics related projects in
          the past. I love exploring new ideas, technologies, experimenting with
          various ideas and turning concepts into practical solutions
        </p>
      </div>
    </div>
  );
};

export default About;
