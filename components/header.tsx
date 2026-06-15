'use client'
import { useState } from "react";
import { Button } from "./ui/button";

export default function Header() {
  const contentNav = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Projects", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "#" },
  ];
  const [isCollapse, setCollapse] = useState(false);

  return (
    <div>
      <header className=" z-10 hidden lg:fixed lg:flex w-full h-30 pb-3 pr-10 justify-end items-center text-white">
        {/* <Image width={70} height={82} src="/assets/images/sky-logo.png" alt="logo"/> */}
        <nav className="flex items-center space-x-6">
          <ul className=" flex flex-wrap justify-center items-center text-[15px] font-semibold font-[Lato]">
          {contentNav.map((item,index)=>(
            <li key={item.name} className="h-6.25 px-6">
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
          </ul>
          {/* <div className="flex flex-wrap items-center mr-5 space-x-6">
            <Button className="w-30 h-10 font-semibold text-[15px] rounded-4xl" variant="custom_store" size="sm">
                STORE
            </Button>
            <Button className="w-45 h-10 font-semibold text-[15px] rounded-4xl" variant="custom_language" size="sm">
                ENGLISH
            </Button>
          </div> */}
        </nav>
      </header>
      <div id="collapse" className="flex fixed lg:hidden">
        <Button className="w-30 h-10 font-semibold text-[15px] rounded-4xl" variant="custom_store" size="sm">
                STORE
            </Button>
      </div>
    </div>
  )
}