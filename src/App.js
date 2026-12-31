import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import WorkSection from './components/WorkSection';
import chatImg from './chat.svg';
import ContactForm from './components/ContactForm';
import AnimatedStarBackground from './components/AnimatedGradientBackground';

const sectionGradientColors = {
  Hey: { start: '#071525', end: '#16375a' },
  Work: { start: '#080e5c', end: '#bbbcf0' },
  Chat: { start: '#8a3b22', end: '#f3d2b5' },
};

// const sectionColors = {
//   Hey: ['#facf25', '#fffbe6'],
//   Work: ['#6a3480', '#fffbe6'],
//   Story: ['#f7680f', '#fffbe6'],
//   Chat: ['#267de0', '#fffbe6'],
// };

// Helper function to convert hex to RGBA and adjust alpha
function hexToRgba(hex, alpha = 1) {
  if (!hex) return `rgba(0,0,0,${alpha})`; // Fallback for undefined hex
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function App() {
  const [selectedSection, setSelectedSection] = useState('Hey');
  const [prevSection, setPrevSection] = useState('Hey');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [contentFade, setContentFade] = useState(true);

  // Effect to update scrollbar colors based on selectedSection
  useEffect(() => {
    const currentStartColor = sectionGradientColors[selectedSection]?.start;
    if (currentStartColor) {
      // For dark themes, track is usually darker/more transparent than thumb
      // For light themes, track might be lighter. Adjust alpha values as needed.
      const thumbColor = hexToRgba(currentStartColor, 0.6); // More opaque
      const thumbHoverColor = hexToRgba(currentStartColor, 0.8); // Even more opaque for hover
      const trackColor = hexToRgba(currentStartColor, 0.2); // More transparent

      document.documentElement.style.setProperty('--scrollbar-thumb-color', thumbColor);
      document.documentElement.style.setProperty('--scrollbar-thumb-hover-color', thumbHoverColor);
      document.documentElement.style.setProperty('--scrollbar-track-color', trackColor);
    } else {
      // Fallback or clear if color not found (optional)
      document.documentElement.style.removeProperty('--scrollbar-thumb-color');
      document.documentElement.style.removeProperty('--scrollbar-thumb-hover-color');
      document.documentElement.style.removeProperty('--scrollbar-track-color');
    }
  }, [selectedSection]);

  const handleGradientChange = (section) => {
    if (section === selectedSection) return;
    setPrevSection(selectedSection);
    setIsTransitioning(true);
    setContentFade(false);
    setTimeout(() => {
      setSelectedSection(section);
      setIsTransitioning(false);
      setContentFade(true);
    }, 900); // match fade out duration
  };

  const prevGradient = sectionGradientColors[prevSection];
  const nextGradient = sectionGradientColors[selectedSection];

  let content = null;
  if (selectedSection === 'Hey') {
    content = <MainContent />;
  } else if (selectedSection === 'Work') {
    content = <WorkSection />;
  } else if (selectedSection === 'Chat') {
    content = (
      <div className="flex flex-col items-center justify-start mt-5 p-4 md:p-8 text-white flex-grow">
        <div className="container mx-auto flex flex-col flex-grow w-full">
          <div className="flex flex-col md:flex-row gap-8 items-stretch flex-grow">
            {/* Left Column: Text content and contact details */}
            <div className="md:w-1/2 flex flex-col justify-center">
              <div className="px-4">
                <h1 className="text-5xl font-bold mb-6">Contact Me</h1>
              </div>
              <div className="mt-8 text-center md:text-left">
                <img src={chatImg} alt="Chat Illustration" className="mx-auto aspect-square w-[70vw] sm:w-[60vw] md:w-[40vw] lg:w-[35vw] xl:w-[25vw] max-w-[100vw]" />
                <a
                  href="https://storyset.com/people"
                  className="mt-2 text-sm text-white-400 hover:text-purple-300 underline block text-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  People illustrations by Storyset
                </a>
                <div className="mt-auto">
                  <hr className="border-amber-100/40 my-6" />
                  <div className="text-center md:text-left">
                    <p className="text-lg leading-relaxed">
                      Write to me at{' '}
                      <a
                        href="mailto:alinakhaeisharif@gmail.com"
                        className="underline underline-offset-2 hover:text-amber-100"
                      >
                        alinakhaeisharif@gmail.com
                      </a>
                      ; I'm in Toronto downtown.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="md:w-1/2 flex flex-col items-center justify-center">
              <ContactForm />
              {/* Social Links Buttons */}
              <div className="mt-8 flex space-x-4">
                <a 
                  href="https://www.linkedin.com/in/ali-nakhaeisharif/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-800 hover:bg-orange-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600 transition-colors duration-150"
                  aria-label="LinkedIn Profile"
                >
                  {/* Replace with LinkedIn SVG logo if available */}
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative" style={{
      fontFamily: 'Inter, sans-serif',
      overflowX: 'hidden',
    }}>
      <AnimatedStarBackground selectedSection={selectedSection} sectionGradientColors={sectionGradientColors} />
      {/* Previous gradient layer */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at top center, ${prevGradient.start} 40%, ${prevGradient.end} 100%)`,
        opacity: isTransitioning ? 1 : 0,
        transition: 'opacity 0.2s ease-in-out',
        zIndex: 1,
      }} />
      {/* Next gradient layer */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at top center, ${nextGradient.start} 10%, ${nextGradient.end} 100%)`,
        opacity: isTransitioning ? 0 : 1,
        transition: 'opacity 0.8s ease-in-out',
        zIndex: 2,
      }} />
      {/* Ensure this container can grow and arrange Header and content slot vertically */}
      <div className="relative z-10 flex flex-col flex-grow">
        <Header onNavClick={handleGradientChange} />
        {/* Ensure this content slot can grow */}
        <div style={{
          opacity: contentFade ? 1 : 0,
          transition: 'opacity 0.8s ease-in-out',
          width: '100%',
          overflowX: 'hidden',
        }} className="flex-grow flex flex-col">
          {content}
        </div>
      </div>
    </div>
  );
}
