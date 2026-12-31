import React, { useMemo, useEffect, useState } from 'react';
import { timelineIntervals as intervals, timelineRange, timelineCheckpoints } from '../data/portfolioData';

// Helper function to convert YYYY-MM to months since a base year (e.g., 2000)
function dateToMonths(dateStr) {
  const [year, month] = dateStr.split('-').map(Number);
  return (year - 2000) * 12 + (month - 1); // Base year 2000
}

// Find min and max months for scaling
const minTimelineDate = timelineRange.start; // Start timeline a bit before the first event for padding
const maxTimelineDate = timelineRange.end; // End timeline a bit after the last event for padding

const minMonth = dateToMonths(minTimelineDate);
const maxMonth = dateToMonths(maxTimelineDate);
const totalMonthsInRange = maxMonth - minMonth + 1;

// Assign rows to avoid overlap
function assignRowsToIntervals(intervalsToAssign) {
  const rows = []; // Tracks the end month of the last interval in each row
  const result = [];
  // Sort intervals by start date, then by duration, to improve packing
  const sortedIntervals = [...intervalsToAssign].sort((a, b) => {
    const startDiff = dateToMonths(a.start) - dateToMonths(b.start);
    if (startDiff !== 0) return startDiff;
    return (dateToMonths(a.end) - dateToMonths(a.start)) - (dateToMonths(b.end) - dateToMonths(b.start));
  });

  sortedIntervals.forEach((interval) => {
    let row = 0;
    // Find the first row where this interval doesn't overlap
    while (
      rows[row] && // Check if row exists
      rows[row].some( // Check if any interval in this row overlaps
        (other) =>
          !(dateToMonths(interval.end) < dateToMonths(other.start) ||
            dateToMonths(interval.start) > dateToMonths(other.end))
      )
    ) {
      row++;
    }
    if (!rows[row]) rows[row] = [];
    rows[row].push(interval);
    result.push({ ...interval, row });
  });
  return result;
}

export default function StoryTimeline({ onSelectExperience }) {
  const [timelineDimensions, setTimelineDimensions] = useState({
    width: 0,
    pxPerMonth: 0,
  });

  const intervalsWithRows = useMemo(() => assignRowsToIntervals(intervals), []);

  useEffect(() => {
    const calculateTimelineDimensions = () => {
      const screenWidth = window.innerWidth;
      // Adjust overall padding based on screen size
      const horizontalPadding = screenWidth < 768 ? 32 : 80; // e.g., 32px for mobile, 80px for desktop
      const availableWidth = screenWidth - horizontalPadding;

      // Determine pxPerMonth dynamically, with a minimum for readability
      // Let's say minimum 10px per month on small screens, up to 30-50px on larger ones
      let calculatedPxPerMonth = availableWidth / totalMonthsInRange;
      if (screenWidth < 768) { // Mobile
          calculatedPxPerMonth = Math.max(15, calculatedPxPerMonth);
      } else if (screenWidth < 1024) { // Tablet
          calculatedPxPerMonth = Math.max(20, calculatedPxPerMonth);
      } else { // Desktop
          calculatedPxPerMonth = Math.max(25, calculatedPxPerMonth);
      }

      const newTimelineWidth = totalMonthsInRange * calculatedPxPerMonth;

      setTimelineDimensions({
        width: newTimelineWidth,
        pxPerMonth: calculatedPxPerMonth,
      });
    };

    calculateTimelineDimensions();
    window.addEventListener('resize', calculateTimelineDimensions);
    return () => window.removeEventListener('resize', calculateTimelineDimensions);
  }, []);

  const { width: finalTimelineWidth, pxPerMonth } = timelineDimensions;

  const maxRow = Math.max(0, ...intervalsWithRows.map(i => i.row));
  // Increase base height per row and overall padding slightly for better spacing
  const timelineHeight = (maxRow + 1) * 100 + 112; // 100px per row, plus room for checkpoint labels

  if (finalTimelineWidth === 0) {
    return <div className="text-center p-10">Loading timeline...</div>; // Or a spinner
  }

  return (
    <div className="w-full flex flex-col items-center py-8">
      <h2
        className="text-3xl sm:text-4xl font-bold mb-6 text-center px-4 sm:px-6 lg:px-8"
        style={{ color: '#fffbe6' }}
      >
        My Story Timeline
      </h2>
      
      {/* Outer container for scrolling on small screens */}
      <div className="w-full overflow-x-auto custom-scrollbar pb-4 px-4 sm:px-6 lg:px-8">
        <div
          className="relative mx-auto px-5 py-10" // Centering via mx-auto, padding for content
          style={{
            height: `${timelineHeight}px`,
            width: `${finalTimelineWidth}px`,
            minWidth: '100%', // Ensure it tries to fill container before becoming scrollable
            background: 'radial-gradient(circle at center bottom, rgb(104 32 207) 0%, rgb(30 28 30) 70%)',
            borderRadius: '16px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2)',
          }}
        >
          {/* Year markers */}
          <div className="absolute top-4 left-0 right-0 h-8 flex items-center" style={{ zIndex: 1 }}>
            {Array.from({ length: Math.floor(totalMonthsInRange / 12) + 2 }).map((_, yearIndex) => {
              const year = 2000 + Math.floor(minMonth / 12) + yearIndex;
              if (year === 2018) {
                return null;
              }
              // Calculate the month number for the first month of this year (e.g., Jan 2018 -> (2018-2000)*12 + 0)
              const firstMonthOfYearInTimeline = (year - 2000) * 12;
              // Position relative to the start of the timeline range (minMonth)
              let leftPosition = (firstMonthOfYearInTimeline - minMonth) * pxPerMonth;
              
              // Ensure marker is not placed before the timeline actual start
              leftPosition = Math.max(0, leftPosition);

              // Only render if the year marker would be visible within the current timeline width
              if (leftPosition < finalTimelineWidth) {
                return (
                  <div
                    key={`year-${year}`}
                    className="absolute text-xs sm:text-sm font-medium"
                    style={{
                      left: `${leftPosition}px`,
                      color: 'rgba(255, 255, 255, 0.7)',
                      // Centering year text more accurately
                      transform: 'translateX(-50%)', 
                      marginLeft: '1px', // Small adjustment if needed for perfect centering over tick
                      padding: '2px 5px',
                      // width: `${12 * pxPerMonth}px`, // Optional: give it a width of a year for centering
                      // textAlign: 'center',
                    }}
                  >
                    {/* Optional: Add a small tick mark */}
                    {/* <span className="absolute top-full left-1/2 w-px h-2 bg-gray-400 -translate-x-1/2"></span> */}
                    {year}
                  </div>
                );
              }
              return null;
            })}
          </div>

          {/* Life checkpoints */}
          {timelineCheckpoints.map((checkpoint) => {
            const left = Math.max(0, (dateToMonths(checkpoint.date) - minMonth) * pxPerMonth);
            return (
              <div
                key={checkpoint.id}
                className="absolute top-0 bottom-0 pointer-events-none"
                style={{ left: `${left}px`, zIndex: 3 }}
              >
                <div
                  className="absolute top-10 bottom-8 w-0.5"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(255, 251, 230, 0.15), rgba(255, 251, 230, 0.95), rgba(255, 251, 230, 0.15))',
                  }}
                />
                <div
                  className="absolute bottom-2 whitespace-nowrap text-[10px] sm:text-xs font-semibold text-[#fffbe6]"
                  style={{
                    left: '0',
                    transform: 'translateX(-50%)',
                  }}
                >
                  {checkpoint.label}
                </div>
              </div>
            );
          })}

          {/* Intervals */}
          {intervalsWithRows.map((interval) => {
            const left = (dateToMonths(interval.start) - minMonth) * pxPerMonth;
            const displayWidth = Math.max(
              (dateToMonths(interval.end) - dateToMonths(interval.start) + 1) * pxPerMonth,
              36
            );
            const isCompact = displayWidth < 260;
            const label = isCompact ? interval.role : interval.title;
            const isEducation = interval.type === 'education';
            const isFeatured = interval.featured;
            const textClass = isFeatured && interval.id === 'prompta-ai'
              ? 'text-white'
              : 'text-gray-900';

            return (
              <div
                key={interval.id}
                className={`absolute flex flex-col justify-center items-center px-1.5 py-1 rounded-md shadow-lg overflow-hidden ${interval.color}
                  transition-all duration-200 cursor-pointer hover:shadow-xl hover:opacity-100
                  ${isFeatured ? 'ring-2 ring-white font-bold z-10' : ''}
                  ${isEducation ? 'ring-2 ring-white/80 border border-white' : ''}`}
                style={{
                  left: `${left}px`,
                  top: `${interval.row * 88 + 50}px`,
                  width: `${displayWidth}px`,
                  height: '72px',
                  zIndex: isFeatured ? 4 : 2,
                  opacity: isFeatured || isEducation ? 1 : 0.9,
                }}
                title={interval.title}
                onClick={() => onSelectExperience(interval.id)}
              >
                <div className="flex flex-col items-center justify-center w-full min-w-0 px-1">
                  <span className={`${isFeatured || isEducation ? 'font-bold' : 'font-semibold'} ${isCompact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'} ${textClass} text-center leading-tight w-full break-words`}>
                    {label}
                  </span>
                  {!isCompact && (
                    <span
                      className={`mt-0.5 w-full text-center leading-tight ${isFeatured && interval.id === 'prompta-ai' ? 'text-violet-100' : 'text-gray-700'}`}
                      style={{ fontSize: '0.625rem' }}
                    >
                      {interval.duration}
                    </span>
                  )}
                  {interval.current && isCompact && (
                    <span className="mt-0.5 text-[10px] text-violet-100 w-full text-center">Present</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Add text-xxs to Tailwind JIT if not present
// In your tailwind.config.js or global.css:
// For config:
// theme: {
//   extend: {
//     fontSize: {
//       'xxs': '0.65rem', // customize as needed
//     },
//   },
// },
// For global.css:
// @layer base {
//   .text-xxs {
//     font-size: 0.65rem; /* Example size */
//     line-height: 0.85rem; /* Example line height */
//   }
// }