import useIntersectionObserver from "../hooks/useIntersectionObserver";

const Project = ({ project }) => {
  const [ref, visible] = useIntersectionObserver(0.2);
  return (
    <div ref={ref} className="card relative">
      <div
        className={`relative grid grid-cols-5 w-[83%] sm:w-100 h-40 bg-light rounded-xl mb-2 duration-1000 transition-transform hover:-translate-y-5 ${
          project.righted
            ? `ml-auto mr-32 ${
                visible ? "translate-x-26" : "translate-x-[110vw]"
              }`
            : `ml-32 ${visible ? "-translate-x-15" : "translate-x-[-110vw]"}`
        }`}
      >
        <div className="col-span-2 h-full flex flex-col-reverse">
          <a
            href={project.github}
            className="absolute -rotate-10 -left-11 -top-17 w-40 h-40 rounded-xl cursor-pointer"
          >
            <img
              src={`${import.meta.env.BASE_URL}${project.img}`}
              alt=""
              className="w-full h-full object-cover rounded-xl"
            />
          </a>
          <div className="flex gap-4 pl-4 pb-3 items-center">
            {project.tags.map((img, i) => (
              <img
                src={`${import.meta.env.BASE_URL}tags/${img}`}
                alt=""
                className={
                  project.tagNumber === i
                    ? project.tagSize
                      ? `h-${project.tagSize}`
                      : "h-5"
                    : "h-5"
                }
              />
            ))}
          </div>
        </div>
        <div className="col-span-3 flex flex-col justify-center">
          <h3 className="text-xl font-bold tracking-wider">{project.name}</h3>
          <p className="text-sm text-dark w-50">{project.description}</p>
          <div className="flex gap-2 mt-3">
            <a
              href={project.github}
              className="bg-dark w-20 h-7 duration-100 rounded-xl flex justify-center items-center text-light text-sm"
            >
              Github
            </a>
            <a
              href={project.demo}
              className="w-20 h-7 border-2 hover:bg-dark hover:text-light duration-100 border-dark rounded-xl flex justify-center items-center text-dark text-sm"
            >
              Demo
            </a>
          </div>
        </div>
      </div>
      <img
        src="/conveyor.svg"
        alt=""
        className={`w-200 absolute ${project.righted ? "right-[-11%] sm:right-[-30%] md:right-[-40%] lg:right-[-30%] xl:right-[-26%] 2xl:right-[-19%]" : "left-[-11%] sm:left-[-25%] md:left-[-35%] lg:left-[-30%] xl:left-[-23%] 2xl:left-[-16%]"}`}
      />
    </div>
  );
};

export default Project;
