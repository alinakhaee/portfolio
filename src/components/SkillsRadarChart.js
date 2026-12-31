import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { skillsData, radarHoverNote } from '../data/portfolioData';

export default function SkillsRadarChart() {
  // Hook to detect mobile screen size
  const [isMobile, setIsMobile] = React.useState(false);
  const [showStackNote, setShowStackNote] = React.useState(false);
  const [notePosition, setNotePosition] = React.useState({ x: 0, y: 0 });
  const chartWrapRef = React.useRef(null);
  
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const updateNotePosition = (event) => {
    const bounds = chartWrapRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setNotePosition({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
  };

  const handleRadarEnter = (event) => {
    updateNotePosition(event);
    setShowStackNote(true);
  };

  const handleRadarMove = (event) => {
    if (showStackNote) {
      updateNotePosition(event);
    }
  };

  const handleRadarLeave = () => {
    setShowStackNote(false);
  };

  // Prepare data with responsive skill names
  const responsiveSkillsData = skillsData.map(item => ({
    ...item,
    skill: isMobile ? item.skillMobile : item.skill
  }));

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Skills</h2>
      
      {/* Glassmorphism container */}
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 md:p-10 border border-white border-opacity-20 shadow-2xl">
        {/* Glowing background effect */}
        <div className="relative" ref={chartWrapRef}>
          {/* Glow effect background */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-30"
            style={{
              background: 'radial-gradient(circle at center, rgba(207, 37, 250, 0.3) 0%, rgba(48, 7, 105, 0.1) 70%, transparent 100%)',
              filter: 'blur(20px)',
            }}
          />
          
          {/* Chart container with enhanced styling */}
          <ResponsiveContainer width="100%" height={isMobile ? 400 : 500}>
            <RadarChart 
              data={responsiveSkillsData} 
              margin={isMobile ? 
                { top: 28, right: 42, bottom: 28, left: 42 } : 
                { top: 48, right: 72, bottom: 48, left: 72 }
              }
              style={{
                filter: 'drop-shadow(0 0 20px rgba(250, 207, 37, 0.3))',
              }}
            >
              {/* Enhanced grid with subtle glow */}
              <PolarGrid 
                gridType="polygon" 
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth={1}
                style={{
                  filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.2))',
                }}
              />
              
              {/* Skill labels with better styling */}
              <PolarAngleAxis 
                dataKey="skill" 
                tick={{ 
                  fill: '#ffffff', 
                  fontSize: isMobile ? 10 : 13,
                  fontWeight: 'bold',
                  textShadow: '0 0 10px rgba(250, 207, 37, 0.8)',
                }}
                className="text-white font-semibold"
              />
              
              {/* Radial axis with enhanced styling */}
              <PolarRadiusAxis 
                angle={0} 
                domain={[0, 100]} 
                tick={{ 
                  fill: 'rgba(255, 255, 255, 0.2)', 
                  fontSize: isMobile ? 8 : 10,
                  fontWeight: 'bold',
                }}
                tickLine={false}
                tickCount={6}
                stroke="rgba(255, 255, 255, 0.1)"
              />
              
              {/* Main radar with glowing effect */}
              <Radar
                name="Skill Level"
                dataKey="level"
                stroke="#ffbeff"
                fill="url(#skillGradient)"
                fillOpacity={0.4}
                strokeWidth={3}
                dot={{ 
                  fill: '#9104b5', 
                  strokeWidth: 2, 
                  stroke: '#ff8bff',
                  r: isMobile ? 3 : 5,
                  style: {
                    filter: 'drop-shadow(0 0 8px rgba(250, 207, 37, 0.8))',
                  }
                }}
                style={{
                  filter: 'drop-shadow(0 0 15px rgba(250, 207, 37, 0.6))',
                  cursor: 'pointer',
                }}
                onMouseEnter={handleRadarEnter}
                onMouseMove={handleRadarMove}
                onMouseLeave={handleRadarLeave}
                onClick={(event) => {
                  updateNotePosition(event);
                  setShowStackNote((open) => !open);
                }}
              />
              
              {/* Define gradient for the fill */}
              <defs>
                <radialGradient id="skillGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffbcff" stopOpacity={0.8} />
                  <stop offset="50%" stopColor="#e589fc" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#9104b5" stopOpacity={0.4} />
                </radialGradient>
              </defs>
            </RadarChart>
          </ResponsiveContainer>
          
          {/* Additional glow effect overlay */}
          <div 
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(250, 207, 37, 0.1) 0%, transparent 60%)',
              mixBlendMode: 'screen',
            }}
          />
          {showStackNote && (
            <div
              className="absolute z-20 max-w-xs sm:max-w-sm rounded-xl border border-white/20 bg-[#1b1240]/95 px-4 py-3 text-sm leading-relaxed text-white shadow-2xl pointer-events-none"
              style={{
                left: Math.min(notePosition.x + 16, (chartWrapRef.current?.clientWidth || 320) - 280),
                top: Math.max(notePosition.y - 12, 8),
                transform: 'translateY(-100%)',
              }}
              role="tooltip"
            >
              {radarHoverNote}
            </div>
          )}
        </div>
        
        {/* Skill level legend */}
        <div className="mt-4 md:mt-6 flex justify-center">
          <div className={`flex items-center ${isMobile ? 'flex-col space-y-2' : 'space-x-6'} text-xs md:text-sm text-white opacity-80`}>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50"></div>
              <span>Expert (90-100%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-orange-400 shadow-lg shadow-orange-400/50"></div>
              <span>Advanced (75-89%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50"></div>
              <span>Intermediate (60-74%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 