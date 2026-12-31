import React, { useState } from 'react';
import StoryTimeline from './StoryTimeLine';
import WorkCards from './WorkCards';
import SkillsRadarChart from './SkillsRadarChart';
import { experiences } from '../data/portfolioData';

export default function WorkSection() {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleSelectById = (id) => {
    const match = experiences.find((item) => item.id === id);
    if (match) {
      setSelectedCard(match);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-start w-full mt-10 mb-12 px-8 sm:px-12 md:px-16">
        <SkillsRadarChart />
      </div>
      <div className="flex flex-col items-center justify-start mt-8 overflow-x-auto pb-16">
        <StoryTimeline onSelectExperience={handleSelectById} />
      </div>
      <WorkCards selectedCard={selectedCard} onSelectCard={setSelectedCard} />
    </>
  );
}
