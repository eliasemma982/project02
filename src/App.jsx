import images from './assets/images.jfif'
import MainPage from './Components/MainPage';
import {FooterSection} from './Components/Footer'

function Avator(){
  return(
    <div className="w-12 h-12 rounded-full object-cover border border-gray-200">
      <img src={images} alt="my logo" />
    </div>
  );
}

function MyHeader(){
  return(
    <>
      <div className="header  pt-1.5 ">
    <Avator/>
      <div>
        <h1>HOME</h1>
      </div>
      <div>
        <h1>ABOUT</h1>
      </div>
      <div>
        <h1>CONTACTS</h1>
      </div>
      <div>
        <h1>TESTIMONIAL</h1>
      </div>
      
    </div>
    <div>
      <MainPage/>
    </div>
   
    </>

  );
}

import { useState } from "react";
const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-(--page-bg,#0f172a) text-white shadow-lg shadow-sky-400/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-5 py-3">
        <a href="/" className="text-xl font-bold tracking-tight">
          <span className="text-sky-400"><Avator/></span>
        </a>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="header-nav"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10 md:hidden"
        >
          {isOpen ? "Close menu" : "Menu"}
        </button>

        <nav
          id="header-nav"
          aria-label="Primary"
          className={`${isOpen ? "flex" : "hidden"} w-full flex-col gap-1 md:flex md:w-auto md:flex-row md:items-center md:gap-3`}
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="rounded-lg bg-sky-400 px-4 py-2 text-center text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
          >
            Contact us
          </a>
        </nav>
      </div>
    </header>
  );
}
function HeadedSection(){
  return(
    <div>
        <Header/> 
        <div>
          <MainPage/>
        </div>
        <div>
          <FooterSection/>
        </div>
    </div>
  
      
    
  );

}
export default function App(){
  return(
    <>
    <HeadedSection/>
    </>
  );
}


