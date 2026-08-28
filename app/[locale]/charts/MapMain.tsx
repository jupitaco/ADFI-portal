'use client';
import React, { useState } from 'react';
import MapOne from '../components/charts/MapOne';
import style from './Charts.module.scss';
import Map22 from '../components/charts/Map22';

const MapMain = (props: any) => {
  const [translation, setTranslation] = useState<[number, number]>([0.3, 0.55]); // Initial translate values
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(
    null,
  );

  // Start drag
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  // Dragging (update translation)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStart) return;

    const dx = (e.clientX - dragStart.x) / 1000; // Adjust the division factor to control sensitivity
    const dy = (e.clientY - dragStart.y) / 1000;

    setTranslation((prevTranslation) => [
      Math.min(1, Math.max(0, prevTranslation[0] + dx)), // Keep translation within [0, 1] range
      Math.min(1, Math.max(0, prevTranslation[1] + dy)),
    ]);

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  // End drag
  const handleMouseUp = () => setIsDragging(false);

  return (
    <>
      <div
        id='shareMapBox'
        className={style.mContainer}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp} // End drag if the mouse leaves the map area
        style={{
          cursor: isDragging ? 'grabbing' : 'grab', // Change cursor based on drag state
          userSelect: 'none', // Prevent text selection during drag
        }}
      >
        <MapOne
          mapData={props.mapData}
          translation={translation}
          // isLoading={props?.isLoading}
        />
      </div>
    </>
  );
};

export default MapMain;
