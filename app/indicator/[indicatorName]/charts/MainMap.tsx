import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface CountryData {
  id: string;
  name: string;
  status: 'Yes' | 'No' | 'No data';
  d: string; // SVG path data
}

const AfricaMap = () => {
  const [zoom, setZoom] = useState(1);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Yes':
        return '#367347';
      case 'No':
        return '#A52A2A';
      default:
        return '#E5E7EB';
    }
  };

  // Sample country data - replace with actual path data for African countries
  const countries: CountryData[] = [
    {
      id: 'DZ',
      name: 'ALGERIA',
      status: 'Yes',
      d: 'M... ', // Add actual SVG path data for Algeria
    },
    {
      id: 'NG',
      name: 'NIGERIA',
      status: 'No',
      d: 'M... ', // Add actual SVG path data for Nigeria
    },
    {
      id: 'SD',
      name: 'SUDAN',
      status: 'No',
      d: 'M... ', // Add actual SVG path data for Sudan
    },
    {
      id: 'KE',
      name: 'KENYA',
      status: 'No',
      d: 'M... ', // Add actual SVG path data for Kenya
    },
    {
      id: 'AO',
      name: 'ANGOLA',
      status: 'Yes',
      d: 'M... ', // Add actual SVG path data for Angola
    },
  ];

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.5));
  };

  return (
    <div className='relative bg-white p-8'>
      {/* Map title */}
      <div className='mb-4 text-gray-600'>Map zoom</div>

      {/* Zoom controls */}
      <div className='flex gap-2 mb-4'>
        <button
          onClick={handleZoomIn}
          className='bg-emerald-700 text-white p-2 rounded hover:bg-emerald-800 transition-colors'
        >
          <Plus size={20} />
        </button>
        <button
          onClick={handleZoomOut}
          className='bg-gray-300 text-gray-700 p-2 rounded hover:bg-gray-400 transition-colors'
        >
          <Minus size={20} />
        </button>
      </div>

      {/* Map container */}
      <div className='relative'>
        <svg
          //viewBox="0 0 1000 1000"
          viewBox='0 0 800 300'
          className='w-full h-auto'
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center',
            transition: 'transform 0.3s ease-out',
          }}
        >
          {/* Map paths */}
          {countries.map((country) => (
            <path
              key={country.id}
              d={country.d}
              fill={getStatusColor(country.status)}
              stroke='white'
              strokeWidth='1'
              className='transition-colors duration-200 cursor-pointer hover:opacity-90'
              onMouseEnter={(e) => {
                setHoveredCountry(country.id);
                const rect = e.currentTarget.getBoundingClientRect();
                setPosition({
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                });
              }}
              onMouseLeave={() => setHoveredCountry(null)}
            />
          ))}
        </svg>

        {/* Legend */}
        <div className='absolute top-4 right-4 bg-white p-4 rounded-lg shadow-sm'>
          <div className='text-sm font-medium mb-2'>Legend</div>
          <div className='space-y-2'>
            <div className='flex items-center gap-2'>
              <div className='w-4 h-4 bg-emerald-700'></div>
              <span className='text-sm'>Yes</span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-4 h-4 bg-red-800'></div>
              <span className='text-sm'>No</span>
            </div>
            <div className='flex items-center gap-2'>
              <div className='w-4 h-4 bg-gray-200'></div>
              <span className='text-sm'>No data</span>
            </div>
          </div>
        </div>

        {/* Tooltip */}
        {hoveredCountry && (
          <div
            className='absolute bg-white px-4 py-2 rounded-lg shadow-lg text-sm pointer-events-none animate-fadeIn'
            style={{
              left: `${position.x}px`,
              top: `${position.y - 60}px`,
              transform: 'translateX(-50%)',
            }}
          >
            <div className='font-medium'>
              {countries.find((c) => c.id === hoveredCountry)?.name} (2022)
            </div>
            <div className='text-emerald-700'>
              {countries.find((c) => c.id === hoveredCountry)?.status}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px) translateX(-50%);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateX(-50%);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AfricaMap;
