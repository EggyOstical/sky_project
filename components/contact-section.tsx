import Image from "next/image";
import { Button } from "./ui/button";
export function ContactSection() {
  return (
    <div id="contact" className="hidden xl:flex flex-col items-center justify-center">
      <div className="container px-60 space-y-5 items-center">
        <p className="text-white font-saira font-bold text-4xl pt-20 text-center">Contact</p>
        <div className="flex flex-wrap font-saira">
          <div className="w-1/2 p-6">
            <p className="text-gray-400 text-lg text-justify">
              I&apos;d be happy to connect! Feel free to reach out for project inquiries, collaboration opportunities, or any other questions you may have.
            </p>
            <div className="flex flex-wrap pt-10">
                <div className="w-1/6 flex items-center">
                    <Image className="w-11 h-11 bg-white rounded-sm p-1" width={250} height={100} src="/assets/images/mail-icon.png" alt="mail"/>
                </div>
                <div className="flex-col">
                    <div className="h-1/2">
                        <p className="text-white font-bold text-lg text-justify">Email</p>
                    </div>
                    <div className="h-1/2">
                        <p className="text-gray-400 text-lg text-justify">anhgiao1302@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap pt-5 ">
                <div className="w-1/6 flex items-center">
                    <Image className="w-11 h-11 bg-white rounded-sm p-1" width={250} height={100} src="/assets/images/linkedin-logo.png" alt="logo"/>
                </div>
                <div className="flex-col">
                    <div className="h-1/2">
                        <p className="text-white font-bold text-lg text-justify">LinkedIn</p>
                    </div>
                    <div className="h-1/2">
                        <p className="text-gray-400 text-lg text-justify">Giao Tran</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="w-1/2 p-6">
            <div className="flex flex-col text-lg">
                <p className="text-white font-bold text-justify pb-4">Email</p>
                <input className="bg-[#3f3968] text-white placeholder:text-gray-500 px-3 py-2 rounded-[5px]" type="email" placeholder="Your email here"/>
            </div>
            <div className="flex flex-col text-lg pt-5">
                <p className="text-white font-bold text-justify pb-4">Subject</p>
                <input className="bg-[#3f3968] text-white placeholder:text-gray-500 px-3 py-2 rounded-[5px]" placeholder="Your subject here"/>
            </div>
            <div className="flex flex-col text-lg pt-5">
                <p className="text-white font-bold text-justify pb-4">Message</p>
                <textarea rows={4} className="bg-[#3f3968] resize-none text-white placeholder:text-gray-500 px-3 py-2 rounded-[5px]" placeholder="Your message here"/>
            </div>
            <div className="flex flex-col text-lg pt-10" id="btn-contact-send-message">
                <Button className="w-35 h-10 font-saira font-bold text-[15px] rounded-[7px]" variant="custom_get_in_touch" size="sm">
                    SEND MESSAGE
                </Button>
          </div>
        </div>
        </div>
      </div>
    </div>
    )
}