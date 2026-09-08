import Image from "next/image";
export function ProjectsSection() {
  return (
    <div id="projects">
        <div className="hidden xl:flex flex-col items-center justify-center">
          <div className="container px-60 space-y-5 items-center">
            <p className="text-white font-saira font-bold text-4xl pt-20 text-center">Projects</p>
            <div className="flex flex-wrap justify-center">
              <div className="w-1/2 p-6">
                <div className="font-saira text-white bg-[#3f3968] p-6 rounded-xl">
                  <p className="text-white font-saira font-bold text-2xl pb-4">
                    ProjectsName
                  </p>
                  <p className="text-lg text-justify pb-4">
                    /demo paragraph/ I am a passionate front-end developer with a strong foundation in Java and C#.
                  </p>
                  <div className="flex justify-center"> 
                    <Image className="w-100 rounded-xl content-center" width={250} height={100} src="/assets/images/portfolio.png" alt="projectimg"/>
                  </div>
                </div>
              </div>
              <div className="w-1/2 p-6">
                <div className="font-saira text-white bg-[#3f3968] p-6 rounded-xl">
                  <p className="text-white font-saira font-bold text-2xl pb-4">
                    ProjectsName
                  </p>
                  <p className="text-lg text-justify pb-4">
                    /demo paragraph/ I am a passionate front-end developer with a strong foundation in Java and C#.
                  </p>
                  <div className="flex justify-center"> 
                    <Image className="w-100 rounded-xl content-center" width={250} height={100} src="/assets/images/portfolio.png" alt="projectimg"/>
                  </div>
                </div>
              </div>
              <div className="w-1/2 p-6">
                <div className="font-saira text-white bg-[#3f3968] p-6 rounded-xl">
                  <p className="text-white font-saira font-bold text-2xl pb-4">
                    ProjectsName
                  </p>
                  <p className="text-lg text-justify pb-4">
                    /demo paragraph/ I am a passionate front-end developer with a strong foundation in Java and C#.
                  </p>
                  <div className="flex justify-center"> 
                    <Image className="w-100 rounded-xl content-center" width={250} height={100} src="/assets/images/portfolio.png" alt="projectimg"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}