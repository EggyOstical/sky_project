import Image from "next/image";
import { Button } from "./ui/button";

export function HomeSection() {
  return (
    <div id="home" className="hidden xl:flex flex-col justify-center w-full h-screen bg-grid-white">
      <div className="container px-60 py-50 space-y-5">
        <div className="flex flex-wrap space-x-6 items-center">
          <Image
          className="w-6 h-6 bg-white rounded-sm p-1"
          width={70} height={82} src="/assets/images/linkedin-logo.png" alt="logo"/>
          <Image
          className="w-8 h-8 "
          width={70} height={82} src="/assets/images/github-logo.png" alt="logo"/>
        </div>
        <div className="space-y-3 font-saira font-black">
          <p className="text-white text-5xl">Hi, I&apos;m Tran Ngoc Anh Giao</p>
          <p className="text-gray-400 text-5xl">
            <span>I&apos;m a </span>
            <span className="text-[#6366F1]">Front-end Developer</span>
          </p>
          <p className="text-gray-400 text-3xl">Aspiring front-end developer with a solid foundation in Java and C#, currently enhancing web development skills in HTML, CSS, and JavaScript.</p>
        </div>
        <div id="collapse">
          <Button className="w-40 h-10 font-saira font-bold text-[15px] rounded-[7px]" variant="custom_get_in_touch" size="sm">
            GET IN TOUCH ➝
          </Button>
        </div>
      </div>
    </div>
  )
}