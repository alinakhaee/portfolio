import React, { useState, useEffect } from 'react';
import heroImage1 from '../hero (1).png';
import heroImage2 from '../hero (2).png';
import heroImage3 from '../hero (3).png';
import heroImage4 from '../hero (4).png';
import { cvDownload } from '../data/portfolioData';

export default function MainContent() {
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative flex flex-col flex-grow w-full min-h-0 px-4 pt-4 pb-8 xl:justify-center xl:py-8 overflow-hidden">
      <div
        className={`relative grid grid-cols-2 z-0 order-1
                   w-[min(100%,22rem)] sm:w-[min(100%,26rem)] aspect-square p-1 self-end
                   xl:absolute xl:w-[50vmin] xl:h-[50vmin] 2xl:w-[75vmin] 2xl:h-[75vmin] 2xl:max-w-[900px] 2xl:max-h-[900px] xl:aspect-auto
                   xl:top-1/2 xl:right-[5vmin] xl:transform xl:-translate-y-1/2
                   transition-all duration-1000 ease-in-out delay-500
                   ${startAnimation ? 'opacity-100 xl:opacity-95 scale-100' : 'opacity-0 scale-90'}`}
      >
        <div className="relative aspect-square rounded-full rounded-br-none overflow-hidden m-1 transform transition-all duration-300 hover:scale-105 hover:z-20 bg-gradient-to-br from-slate-700 via-blue-900 to-slate-950">
          <img src={heroImage1} alt="Hero section 1" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="relative aspect-square rounded-full rounded-bl-none overflow-hidden m-1 transform transition-all duration-300 hover:scale-105 hover:z-20 bg-gradient-to-bl from-slate-600 via-blue-900 to-slate-950">
          <img src={heroImage2} alt="Hero section 2" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="relative aspect-square rounded-full rounded-tr-none overflow-hidden m-1 transform transition-all duration-300 hover:scale-105 hover:z-20 bg-gradient-to-tr from-slate-600 via-blue-900 to-slate-950">
          <img src={heroImage3} alt="Hero section 3" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="relative aspect-square rounded-full rounded-tl-none overflow-hidden m-1 transform transition-all duration-300 hover:scale-105 hover:z-20 bg-gradient-to-tl from-slate-600 via-blue-900 to-slate-950">
          <img src={heroImage4} alt="Hero section 4" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      <div className={`z-10 order-2 mt-auto w-full xl:w-[55%] xl:mt-0 xl:self-start xl:pb-[5vmin] transition-all duration-1000 ease-in-out ${startAnimation ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}>
        <h1
          className={`font-bold text-white leading-tight mb-4 mx-auto xl:mx-12 text-left transition-all duration-1000 ease-in-out ${startAnimation ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
          }}
        >
          Ali Nakhaeisharif
        </h1>
        <p className={`text-lg md:text-xl lg:text-2xl mx-auto xl:mx-12 font-medium text-slate-200 mb-8 leading-relaxed text-left transition-all duration-1000 ease-in-out delay-200 ${startAnimation ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}>
          Full-stack Software Engineer at Prompta AI
        </p>
        <div className={`mx-auto xl:mx-12 text-left transition-all duration-1000 ease-in-out delay-400 ${startAnimation ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}>
          <a
            href={cvDownload.href}
            download={cvDownload.filename}
            className="inline-block border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1"
          >
            Download My CV
          </a>
        </div>
      </div>
    </main>
  );
}
