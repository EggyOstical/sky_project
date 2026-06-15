import Image from "next/image";

export function HomeSection() {
  return (
    <div className="flex flex-col items-center w-full h-screen justify-center bg-grid-white">
        <div>
          <Image
          className="w-10 h-10 bg-white rounded-lg p-1"
          width={70} height={82} src="/assets/images/linkedin-logo.png" alt="logo"/>
        </div>
    </div>
  )
}