export function AboutSection() {
  const about1 = [
      { name: "C#", href: "#" },
      { name: "HTML & CSS", href: "#" },
      { name: "JAVASCRIPT", href: "#" },
      { name: "GitHub", href: "#" },
      { name: "Selenium C#", href: "#" },
      { name: "Figma", href: "#" },
    ];
  const about2 = [
      { name: "TOEIC 830", href: "#" },
    ];

  return (
    <div  id="about" className="hidden xl:flex flex-col items-center justify-center">
      <div className="container px-60 space-y-5 items-center">
        <p className="text-white font-saira font-bold text-4xl pt-20 text-center">About</p>
        <div className="flex flex-wrap">
          <div className="w-1/2 p-6">
            <p className="text-gray-400 text-lg text-justify">
              /demo paragraph/ I am a passionate front-end developer with a strong foundation in Java and C#. I am currently focused on enhancing my web development skills, particularly in HTML, CSS, and JavaScript. I enjoy creating visually appealing and user-friendly web applications that provide seamless experiences for users.
            </p>
            <p className="text-gray-400 text-lg text-justify pt-4">
              /demo paragraph/ I am a passionate front-end developer with a strong foundation in Java and C#. I am currently focused on enhancing my web development skills, particularly in HTML, CSS, and JavaScript. I enjoy creating visually appealing and user-friendly web applications that provide seamless experiences for users.
            </p>
          </div>
          <div className="w-1/2 p-6">
            <p className="text-white font-saira font-bold text-2xl pb-4">
              Programming & Tools
            </p>
            <div className="flex flex-wrap text-xl font-saira items-center justify-items-center text-white">
              {about1.map((item,index)=>(
            <span key={item.name} className="bg-[#3f3968] px-6 py-2 mr-2 mb-2 text-center rounded-xl">
              <a href={item.href}>{item.name}</a>
            </span>
          ))}
            </div>
            <p className="text-white font-saira font-bold text-2xl pt-8 pb-4">
              Certificates
            </p>
            <div className="flex flex-wrap text-xl font-saira items-center justify-items-center text-white">
              {about2.map((item,index)=>(
            <span key={item.name} className="bg-[#3f3968] px-6 py-2 mr-2 mb-2 text-center rounded-xl">
              <a href={item.href}>{item.name}</a>
            </span>
          ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}