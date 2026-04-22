import React, { useState, useMemo } from 'react';

// --- MOCK DATA GENERATION (NEW ZEALAND PROFILE WITH NEW FIELDS) ---
let seed = 12345;
const random = () => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

const pickRandom = (arr) => arr[Math.floor(random() * arr.length)];
const randomRange = (min, max) => min + random() * (max - min);

// NZ Specific Arrays
const MAKES = ['Toyota', 'Ford', 'Mitsubishi', 'Kia', 'Suzuki', 'BYD', 'MG', 'Skoda', 'Other'];
const BODY_STYLES = ['SUV', 'Ute', 'Hatchback', 'Sedan', 'Sport'];
const ENGINE_SIZES = ['EV', 'Hybrid', '< 1.5L', '1.6L - 2.5L', '2.6L+'];
const CAR_COLORS = ['White', 'Silver', 'Black', 'Blue', 'Red'];
const CAR_AGES = ['New (0-4y)', 'Mid (5-14y)', 'Old (15y+)'];
const CAR_PRICES = ['< $10k', '$10k-$30k', '$30k-$60k', '$60k+'];

const GENDERS = ['Female', 'Male'];
const ETHNICITIES = ['European', 'Māori', 'Asian', 'Pacific'];
const AGE_GROUPS = ['18-25', '26-40', '41-60', '60+'];
const INCOME_GROUPS = ['< $50k', '$50k-$90k', '$90k-$150k', '$150k+'];
const EDUCATIONS = ['High School', 'Trade Cert', 'Bachelors', 'Postgrad'];
const OCCUPATIONS = ['Trades/Labor', 'Service/Retail', 'Corporate', 'Healthcare/Ed', 'Tech/Science'];

// Helper to categorize continuous data for the UI
const getAgeGroup = (age) => age <= 25 ? '18-25' : age <= 40 ? '26-40' : age <= 60 ? '41-60' : '60+';
const getIncomeGroup = (inc) => inc < 50000 ? '< $50k' : inc <= 90000 ? '$50k-$90k' : inc <= 150000 ? '$90k-$150k' : '$150k+';
const getCarAgeGroup = (age) => age <= 4 ? 'New (0-4y)' : age <= 14 ? 'Mid (5-14y)' : 'Old (15y+)';
const getCarPriceGroup = (price) => price < 10000 ? '< $10k' : price <= 30000 ? '$10k-$30k' : price <= 60000 ? '$30k-$60k' : '$60k+';

const generateData = () => {
  const data = [];
  let idCounter = 1;

  const addRecord = (ownerOverrides, carOverrides) => {
    const age = ownerOverrides.age || randomRange(18, 80);
    const income = ownerOverrides.income || randomRange(20000, 200000);
    let carAge = carOverrides.carAge !== undefined ? carOverrides.carAge : 
                 (random() > 0.6 ? randomRange(15, 25) : randomRange(0, 14));
    let cost = carOverrides.cost || randomRange(2000, 90000);
    
    data.push({
      id: idCounter++,
      ageGroup: getAgeGroup(age),
      incomeGroup: getIncomeGroup(income),
      gender: ownerOverrides.gender || pickRandom(GENDERS),
      ethnicity: ownerOverrides.ethnicity || pickRandom(ETHNICITIES),
      education: ownerOverrides.education || pickRandom(EDUCATIONS),
      occupation: ownerOverrides.occupation || pickRandom(OCCUPATIONS),
      carAgeGroup: getCarAgeGroup(carAge),
      make: carOverrides.make || pickRandom(MAKES),
      bodyStyle: carOverrides.bodyStyle || pickRandom(BODY_STYLES),
      carColor: carOverrides.carColor || pickRandom(CAR_COLORS),
      carPriceGroup: getCarPriceGroup(cost),
      engineSize: carOverrides.engineSize || pickRandom(ENGINE_SIZES)
    });
  };

  // Scenario 1: The Tradie / Farmer (Ford Ranger / Toyota Hilux Utes)
  for (let i = 0; i < 60; i++) {
    addRecord(
      { gender: 'Male', age: randomRange(26, 60), ethnicity: pickRandom(['European', 'Māori']), income: randomRange(70000, 160000), education: pickRandom(['High School', 'Trade Cert']), occupation: 'Trades/Labor' },
      { make: pickRandom(['Ford', 'Toyota']), bodyStyle: 'Ute', engineSize: '2.6L+', carAge: randomRange(0, 8), carColor: pickRandom(['White', 'Silver']), cost: randomRange(35000, 80000) }
    );
  }

  // Scenario 2: The Student / Young Worker (Old Japanese Import Hatchback)
  for (let i = 0; i < 50; i++) {
    addRecord(
      { age: randomRange(18, 25), income: randomRange(20000, 48000), education: pickRandom(['High School', 'Bachelors']), occupation: 'Service/Retail' },
      { make: pickRandom(['Suzuki', 'Toyota']), bodyStyle: 'Hatchback', engineSize: '< 1.5L', carAge: randomRange(15, 22), carColor: pickRandom(['Silver', 'Blue', 'Red']), cost: randomRange(3000, 9500) }
    );
  }

  // Scenario 3: The Suburban Family (Toyota RAV4 / Mitsubishi Outlander)
  for (let i = 0; i < 65; i++) {
    addRecord(
      { age: randomRange(30, 50), income: randomRange(90000, 180000), education: pickRandom(['Bachelors', 'Postgrad']), occupation: pickRandom(['Corporate', 'Healthcare/Ed']) },
      { make: pickRandom(['Toyota', 'Mitsubishi', 'Kia']), bodyStyle: 'SUV', engineSize: pickRandom(['1.6L - 2.5L', 'Hybrid']), carAge: randomRange(0, 10), carColor: pickRandom(['White', 'Black', 'Silver']), cost: randomRange(25000, 60000) }
    );
  }

  // Scenario 4: The Modern EV/PHEV Adopter (BYD / MG) - Reduced to 10 records for ~4% total EV
  for (let i = 0; i < 10; i++) {
    addRecord(
      { ethnicity: pickRandom(['Asian', 'European']), age: randomRange(30, 60), income: randomRange(100000, 200000), education: pickRandom(['Bachelors', 'Postgrad']), occupation: pickRandom(['Tech/Science', 'Corporate']) },
      { make: pickRandom(['BYD', 'MG']), bodyStyle: pickRandom(['SUV', 'Hatchback']), engineSize: 'EV', carAge: randomRange(0, 3), carColor: pickRandom(['White', 'Blue', 'Red']), cost: randomRange(45000, 75000) }
    );
  }

  // Scenario 5: NZ Police Highway Patrol & Pragmatic Buyers (Skoda Superb/Kodiaq)
  for (let i = 0; i < 30; i++) {
    addRecord(
      { gender: pickRandom(['Male', 'Female']), age: randomRange(26, 55), income: randomRange(75000, 120000), occupation: pickRandom(['Healthcare/Ed', 'Corporate']) },
      { make: 'Skoda', bodyStyle: pickRandom(['Sedan', 'SUV']), engineSize: pickRandom(['1.6L - 2.5L', '2.6L+']), carAge: randomRange(0, 5), carColor: pickRandom(['White', 'Silver']), cost: randomRange(40000, 65000) }
    );
  }

  // Scenario 6: The Performance Enthusiast (Sport) - Diversified genders, total ~1%
  for (let i = 0; i < 5; i++) {
    addRecord(
      { 
        gender: i % 2 === 0 ? 'Male' : 'Female', 
        age: randomRange(26, 45), 
        income: randomRange(120000, 250000), 
        education: pickRandom(['Bachelors', 'Postgrad']), 
        occupation: pickRandom(['Tech/Science', 'Corporate']) 
      },
      { make: pickRandom(['Ford', 'Toyota', 'Other']), bodyStyle: 'Sport', engineSize: '2.6L+', carAge: randomRange(0, 8), carColor: pickRandom(['Red', 'Black', 'Blue']), cost: randomRange(55000, 120000) }
    );
  }

  // General Noise reflecting the NZ Fleet baseline
  for (let i = 0; i < 250; i++) {
    addRecord(
      { ethnicity: pickRandom(['European', 'European', 'Māori', 'Asian', 'Pacific']) }, 
      { 
        make: pickRandom(['Toyota', 'Toyota', 'Mitsubishi', 'Ford', 'Suzuki', 'Other']),
        bodyStyle: pickRandom(['SUV', 'SUV', 'Hatchback', 'Hatchback', 'Ute', 'Sedan', 'Sedan', 'SUV', 'Hatchback']),
        // Diluting EV in noise to keep total percentage around 4%
        engineSize: pickRandom(['Hybrid', '< 1.5L', '1.6L - 2.5L', '2.6L+', 'Hybrid', '< 1.5L', '1.6L - 2.5L', '2.6L+', 'EV'])
      }
    );
  }

  return data;
};

// --- HELPER FUNCTIONS FOR SVG MATH ---
const getMode = (arr) => {
  if (arr.length === 0) return null;
  const counts = arr.reduce((acc, val) => ({ ...acc, [val]: (acc[val] || 0) + 1 }), {});
  return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
};

const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  };
};

const describeArcWedge = (x, y, innerRadius, outerRadius, startAngle, endAngle) => {
  const innerStart = polarToCartesian(x, y, innerRadius, endAngle);
  const innerEnd = polarToCartesian(x, y, innerRadius, startAngle);
  const outerStart = polarToCartesian(x, y, outerRadius, endAngle);
  const outerEnd = polarToCartesian(x, y, outerRadius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M", outerStart.x, outerStart.y,
    "A", outerRadius, outerRadius, 0, largeArcFlag, 0, outerEnd.x, outerEnd.y,
    "L", innerEnd.x, innerEnd.y,
    "A", innerRadius, innerRadius, 0, largeArcFlag, 1, innerStart.x, innerStart.y,
    "Z"
  ].join(" ");
};

// --- FULL CIRCLE DONUT COMPONENT (ORBITING & POINTING) ---
const RadialWidget = ({ title, options, activeFilters, onToggle, onReset, dataTotal, optionCounts, theme, orbitAngle, isSelect, isDarkMode }) => {
  const [hoveredOpt, setHoveredOpt] = useState(null);
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const innerR = 32;
  const outerR = 66;

  const palette = theme === 'car'
    ? ['#2563eb', '#3b82f6', '#1d4ed8', '#1e40af', '#0284c7', '#0369a1', '#075985', '#082f49', '#1e3a8a']
    : ['#059669', '#10b981', '#047857', '#065f46', '#0f766e', '#064e3b', '#115e59', '#134e4a', '#022c22'];

  const sortedOptions = [...options].sort((a, b) => (optionCounts[b] || 0) - (optionCounts[a] || 0));

  const minAngle = 8;
  let angles = [];
  if (dataTotal === 0) {
    angles = sortedOptions.map(() => 360 / sortedOptions.length);
  } else {
    const availableAngle = 360 - (sortedOptions.length * minAngle);
    angles = sortedOptions.map(opt => {
      const count = optionCounts[opt] || 0;
      return minAngle + (count / dataTotal) * availableAngle;
    });
  }

  const dominantOpt = sortedOptions[0];

  let tempAngle = 0;
  let dominantMidOrig = 0;
  sortedOptions.forEach((opt, i) => {
    if (opt === dominantOpt) {
      dominantMidOrig = tempAngle + angles[i] / 2;
    }
    tempAngle += angles[i];
  });

  const targetInternalAngle = orbitAngle + 270;
  let currentAngle = targetInternalAngle - dominantMidOrig;
  const anyActive = activeFilters.length > 0;

  const slicesData = sortedOptions.map((opt, i) => {
    const sliceAngle = angles[i];
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle += sliceAngle;
    const midAngle = startAngle + sliceAngle / 2;
    return { opt, i, startAngle, endAngle, midAngle, sliceAngle };
  });

  return (
    <div className="absolute w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible drop-shadow-2xl pointer-events-none">
        {slicesData.map(({ opt, i, startAngle, endAngle, midAngle, sliceAngle }) => {
          const isActive = activeFilters.includes(opt);
          const isHighlighted = !isSelect || !anyActive || isActive;
          
          const isHovered = hoveredOpt === opt;
          const currentOuterR = isHovered ? outerR + 10 : outerR;

          const count = optionCounts[opt] || 0;
          const pct = dataTotal === 0 ? 0 : Math.round((count / dataTotal) * 100);

          const baseColor = palette[i % palette.length];
          
          const maxCount = optionCounts[sortedOptions[0]] || 0;
          const isDominant = count === maxCount && count > 0;
          
          const isCrowded = sliceAngle < 30;
          const stagger = isCrowded && (i % 2 !== 0) ? 22 : 0;

          const textROutside = currentOuterR + 12 + stagger;
          const textRInside = innerR + (currentOuterR - innerR) / 2;
          
          const textPosOutside = polarToCartesian(cx, cy, textROutside, midAngle);
          const textPosInside = polarToCartesian(cx, cy, textRInside, midAngle);
          const tickStart = polarToCartesian(cx, cy, currentOuterR, midAngle);
          const tickEnd = polarToCartesian(cx, cy, currentOuterR + 6 + stagger, midAngle);

          let anchor = "middle";
          let normAngle = (midAngle - 90) % 360;
          if (normAngle < 0) normAngle += 360;

          if (normAngle > 80 && normAngle < 100) anchor = "middle";
          else if (normAngle > 260 && normAngle < 280) anchor = "middle";
          else if (normAngle > 90 && normAngle < 270) anchor = "end";
          else anchor = "start";

          const labelFontSize = isDominant ? "13" : "10";
          const labelFontWeight = isDominant ? "900" : (isActive ? "bold" : "normal");
          const pctFontSize = isDominant ? "12" : "10";

          const outlineStroke = isDarkMode ? "#0f172a" : "#ffffff";
          const textNormal = isDarkMode ? "#64748b" : "#78716c";
          const textDominant = isDarkMode ? "#ffffff" : "#1c1917";
          const textHighlight = isDarkMode ? "#f8fafc" : "#292524";
          const tickColor = isDarkMode ? "#475569" : "#a8a29e";

          return (
            <g 
              key={opt} 
              className={`pointer-events-auto ${isSelect ? "cursor-pointer group" : "group opacity-80"}`} 
              onClick={() => isSelect && onToggle(opt)}
              onMouseEnter={() => setHoveredOpt(opt)}
              onMouseLeave={() => setHoveredOpt(null)}
            >
              <path
                d={describeArcWedge(cx, cy, innerR, currentOuterR, startAngle, endAngle)}
                fill={baseColor}
                fillOpacity={isHighlighted ? 1 : 0.25}
                stroke={outlineStroke}
                strokeWidth="2.5"
                className="transition-all duration-300 group-hover:brightness-125"
              />
              
              <line x1={tickStart.x} y1={tickStart.y} x2={tickEnd.x} y2={tickEnd.y} stroke={tickColor} strokeWidth="1.5" className="pointer-events-none transition-all duration-300" />
              
              <text x={textPosOutside.x} y={textPosOutside.y + 4} fill="none" stroke={outlineStroke} strokeWidth="3" strokeLinejoin="round" fontSize={labelFontSize} fontWeight={labelFontWeight} textAnchor={anchor} className="pointer-events-none transition-all duration-300">
                {opt}
              </text>
              
              <text x={textPosOutside.x} y={textPosOutside.y + 4} fill={isHighlighted ? (isDominant ? textDominant : textHighlight) : textNormal} fontSize={labelFontSize} fontWeight={labelFontWeight} textAnchor={anchor} className="transition-all duration-300 pointer-events-none">
                {opt}
              </text>
              
              <text x={textPosInside.x} y={textPosInside.y + 3} fill={isHighlighted ? '#ffffff' : '#94a3b8'} fontSize={pctFontSize} fontWeight="bold" textAnchor="middle" className="font-mono transition-all duration-300 pointer-events-none">
                {pct}%
              </text>
            </g>
          );
        })}

        {slicesData.map(({ opt, startAngle, endAngle }) => {
          if (!activeFilters.includes(opt)) return null;
          const currentOuterR = hoveredOpt === opt ? outerR + 10 : outerR;
          return (
            <path
              key={`border-${opt}`}
              d={describeArcWedge(cx, cy, innerR, currentOuterR, startAngle, endAngle)}
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.5"
              className="pointer-events-none drop-shadow-md transition-all duration-300"
            />
          );
        })}

        <g className={`pointer-events-auto ${isSelect ? "cursor-pointer group" : ""}`} onClick={(e) => { e.stopPropagation(); isSelect && onReset(); }}>
          <circle cx={cx} cy={cy} r={innerR - 4} fill={isDarkMode ? "#0f172a" : "#ffffff"} stroke={theme === 'car' ? '#2563eb' : '#10b981'} strokeWidth="2" className="drop-shadow-lg transition-all duration-300 group-hover:brightness-150" />
          <text x={cx} y={cy} fill={theme === 'car' ? (isDarkMode ? '#a5b4fc' : '#1e3a8a') : (isDarkMode ? '#6ee7b7' : '#064e3b')} fontSize="11" fontWeight="900" textAnchor="middle" alignmentBaseline="middle" className="tracking-wide uppercase transition-all duration-300 group-hover:brightness-150 drop-shadow-md pointer-events-none">
            {title}
          </text>
        </g>
      </svg>
    </div>
  );
};

// SVG Portrait Generator
const Portrait = ({ stereotype, isDarkMode, viewMode }) => {
  const shapeClass = viewMode === 'list' ? 'rounded-2xl' : 'rounded-full';

  if (!stereotype) {
    return (
      <div className={`w-64 h-64 ${shapeClass} border-4 ${isDarkMode ? 'border-slate-700 bg-slate-800/80' : 'border-stone-300 bg-stone-50/80'} border-dashed flex flex-col items-center justify-center text-center p-8 shadow-[0_0_50px_rgba(239,68,68,0.15)] relative z-10 overflow-hidden transition-all duration-500`}>
        <svg className="w-12 h-12 text-red-500 mb-3 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span className="text-red-400 font-bold uppercase tracking-widest text-lg drop-shadow-sm">No Match</span>
        <span className={`${isDarkMode ? 'text-slate-400' : 'text-stone-500'} text-xs mt-2 leading-tight`}>Zero records found for this combination</span>
      </div>
    );
  }

  const { gender, ethnicity, ageGroup, make, bodyStyle, carColor } = stereotype;
  const skinHex = { European: '#fcd34d', Asian: '#fef08a', Māori: '#b45309', 'Pacific': '#92400e' }[ethnicity] || '#fcd34d';
  const isOld = ageGroup === '60+' || ageGroup === '41-60';

  const brandColor = { 
    Toyota: '#ef4444', Ford: '#3b82f6', Mitsubishi: '#b91c1c', 
    Kia: '#f59e0b', Suzuki: '#eab308', BYD: '#10b981', 
    MG: '#8b5cf6', Skoda: '#f8fafc', Other: '#94a3b8'
  }[make] || '#94a3b8';
  
  const displayCarColor = {
    White: '#f8fafc', Silver: '#94a3b8', Black: '#1e293b', Blue: '#3b82f6', Red: '#ef4444'
  }[carColor] || brandColor;

  const renderCar = () => {
    const renderWheels = (cy, r, rimR) => (
      <>
        <circle cx="14" cy={cy} r={r} fill="#020617" />
        <circle cx="14" cy={cy} r={rimR} fill="#cbd5e1" />
        <circle cx="36" cy={cy} r={r} fill="#020617" />
        <circle cx="36" cy={cy} r={rimR} fill="#cbd5e1" />
      </>
    );

    if (bodyStyle === 'SUV') {
      return (
        <g>
          <path d="M 4 61 L 46 61 L 46 48 L 4 48 Z" fill={displayCarColor} />
          <path d="M 7 48 L 12 32 L 36 32 L 44 48 Z" fill={displayCarColor} />
          <path d="M 13 35 L 34 35 L 40 48 L 10 48 Z" fill="#020617" />
          {renderWheels(63, 7.5, 4)}
        </g>
      );
    }
    if (bodyStyle === 'Hatchback') {
      return (
        <g>
          <path d="M 6 65 L 44 65 L 44 54 L 6 54 Z" fill={displayCarColor} />
          <path d="M 8 54 L 14 42 L 32 42 L 40 54 Z" fill={displayCarColor} />
          <path d="M 15 44 L 30 44 L 37 54 L 11 54 Z" fill="#020617" />
          {renderWheels(65, 6, 3)}
        </g>
      );
    }
    if (bodyStyle === 'Ute') {
      return (
        <g>
          <path d="M 2 60 L 48 60 L 48 50 L 2 50 Z" fill={displayCarColor} />
          <path d="M 20 50 L 24 34 L 38 34 L 43 50 Z" fill={displayCarColor} />
          <path d="M 25 37 L 36 37 L 39 50 L 22 50 Z" fill="#020617" />
          {renderWheels(63, 7.5, 4)}
        </g>
      );
    }
    if (bodyStyle === 'Sport') {
      return (
        <g>
          <path d="M 2 66 L 48 66 L 46 54 L 14 54 L 2 66 Z" fill={displayCarColor} />
          <path d="M 14 54 L 22 44 L 38 44 L 44 54 Z" fill={displayCarColor} />
          <path d="M 23 46 L 36 46 L 40 54 L 18 54 Z" fill="#020617" />
          <path d="M 3 56 L 8 56 L 8 54 L 3 54 Z" fill={displayCarColor} opacity="0.8" />
          {renderWheels(66, 6, 3.5)}
        </g>
      );
    }
    return (
      <g>
        <path d="M 3 65 L 47 65 L 47 55 L 3 55 Z" fill={displayCarColor} />
        <path d="M 12 55 L 20 45 L 32 45 L 40 55 Z" fill={displayCarColor} />
        <path d="M 18 47 L 31 47 L 37 55 L 14 55 Z" fill="#020617" />
        {renderWheels(65, 6, 3)}
      </g>
    );
  };

  const bodyBaseColor = gender === 'Male' ? (isDarkMode ? '#334155' : '#d6d3d1') : '#6366f1';
  const shirtColor = isDarkMode ? '#1e293b' : '#fafaf9';

  return (
    <svg viewBox="0 0 100 100" className={`w-64 h-64 ${shapeClass} border-4 ${isDarkMode ? 'border-slate-500' : 'border-stone-300'} shadow-[0_0_60px_rgba(99,102,241,0.15)] relative z-10 overflow-hidden transition-all duration-500`}>
      <rect x="0" y="0" width="50" height="100" fill={isDarkMode ? "#1e293b" : "#f5f5f4"} />
      <rect x="50" y="0" width="50" height="100" fill={isDarkMode ? "#0f172a" : "#e7e5e4"} />
      
      {renderCar()}
      
      <path d="M 50 100 Q 75 60 100 100" fill={bodyBaseColor} />
      <rect x="65" y="50" width="20" height="30" fill={skinHex} />
      <circle cx="75" cy="45" r="25" fill={skinHex} />
      {isOld && (
        <>
          <path d="M 60 35 Q 65 38 70 35" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
          <path d="M 80 35 Q 85 38 90 35" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        </>
      )}
      <circle cx="65" cy="42" r="3" fill="#0f172a" />
      <circle cx="85" cy="42" r="3" fill="#0f172a" />
      {gender === 'Male' ? (
        <path d="M 50 45 Q 50 15 75 15 Q 100 15 100 45 Q 85 25 75 25 Q 65 25 50 45" fill={shirtColor} />
      ) : (
        <path d="M 50 55 Q 45 15 75 15 Q 105 15 100 55 Q 90 70 90 40 Q 75 20 60 40 Q 60 70 50 55" fill={shirtColor} />
      )}
      <path d="M 67 55 Q 75 60 83 55" fill="none" stroke="#0f172a" strokeWidth="2" />
      <line x1="50" y1="0" x2="50" y2="100" stroke={isDarkMode ? "#475569" : "#d6d3d1"} strokeWidth="1.5" />
    </svg>
  );
};

// --- LIST VIEW WIDGET (Traditional Layout) ---
const ListViewWidget = ({ title, options, activeFilters, onToggle, dataTotal, optionCounts, theme, isDarkMode }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const activeColor = theme === 'car' ? 'bg-indigo-600' : 'bg-emerald-600';
  const inactiveFill = theme === 'car' ? (isDarkMode ? 'bg-indigo-500/20' : 'bg-indigo-100') : (isDarkMode ? 'bg-emerald-500/20' : 'bg-emerald-100');
  const textColor = theme === 'car' ? (isDarkMode ? 'text-indigo-400' : 'text-indigo-700') : (isDarkMode ? 'text-emerald-400' : 'text-emerald-700');

  // Sort options by count so the top 3 are the most relevant
  const sortedOptions = [...options].sort((a, b) => (optionCounts[b] || 0) - (optionCounts[a] || 0));
  const visibleOptions = isExpanded ? sortedOptions : sortedOptions.slice(0, 3);

  return (
    <div className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-stone-200'} border rounded-xl p-4 shadow-lg w-full max-w-sm`}>
      <h3 className={`text-sm font-bold uppercase tracking-widest mb-3 ${textColor}`}>{title}</h3>
      <div className="space-y-2">
        {visibleOptions.map(opt => {
          const isActive = activeFilters.includes(opt);
          const count = optionCounts[opt] || 0;
          const pct = dataTotal === 0 ? 0 : Math.round((count / dataTotal) * 100);

          return (
            <button
              key={opt}
              onClick={() => onToggle(opt)}
              className={`relative w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm overflow-hidden transition-all border ${isDarkMode ? 'bg-slate-800' : 'bg-white'} ${
                isActive ? `border-red-400 ${isDarkMode ? 'text-white' : 'text-stone-900'} shadow-md` : `${isDarkMode ? 'border-slate-700/50 text-slate-300 hover:border-slate-500' : 'border-stone-200 text-stone-700 hover:border-stone-400'}`
              }`}
            >
              <div 
                className={`absolute left-0 top-0 bottom-0 transition-all duration-500 z-0 ${
                  isActive ? activeColor : inactiveFill
                }`}
                style={{ width: `${pct}%` }}
              />
              <span className={`relative z-10 drop-shadow-md ${isActive ? 'font-bold' : ''}`}>{opt}</span>
              <span className="relative z-10 text-xs font-mono drop-shadow-md opacity-90">{pct}%</span>
            </button>
          );
        })}

        {options.length > 3 && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)} 
            className={`w-full flex items-center justify-center gap-1 mt-2 pt-3 border-t ${isDarkMode ? 'border-slate-700/50 text-slate-400 hover:text-slate-200' : 'border-stone-200 text-stone-500 hover:text-stone-700'} text-xs transition-colors`}
          >
            {isExpanded ? (
              <>▲ Show Less</>
            ) : (
              <>▼ Show All ({options.length})</>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  const data = useMemo(() => generateData(), []);
  const [viewMode, setViewMode] = useState('wheel'); 
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [filters, setFilters] = useState({
    make: [], bodyStyle: [], carAgeGroup: [], carColor: [], carPriceGroup: [], engineSize: [],
    gender: [], ageGroup: [], incomeGroup: [], ethnicity: [], education: [], occupation: []
  });

  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category];
      const updated = current.includes(value) ? current.filter(v => v !== value) : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const filteredData = useMemo(() => {
    return data.filter(item => {
      return Object.keys(filters).every(key => {
        const activeValues = filters[key];
        if (activeValues.length === 0) return true;
        return activeValues.includes(item[key]);
      });
    });
  }, [data, filters]);

  const calculateCounts = (category) => {
    return filteredData.reduce((acc, item) => {
      acc[item[category]] = (acc[item[category]] || 0) + 1;
      return acc;
    }, {});
  };

  const optionCounts = {
    make: calculateCounts('make'), bodyStyle: calculateCounts('bodyStyle'), carAgeGroup: calculateCounts('carAgeGroup'),
    carColor: calculateCounts('carColor'), carPriceGroup: calculateCounts('carPriceGroup'), engineSize: calculateCounts('engineSize'),
    gender: calculateCounts('gender'), ageGroup: calculateCounts('ageGroup'), incomeGroup: calculateCounts('incomeGroup'), 
    ethnicity: calculateCounts('ethnicity'), education: calculateCounts('education'), occupation: calculateCounts('occupation')
  };

  const stereotype = useMemo(() => {
    if (filteredData.length === 0) return null;
    return {
      gender: getMode(filteredData.map(d => d.gender)), ageGroup: getMode(filteredData.map(d => d.ageGroup)),
      incomeGroup: getMode(filteredData.map(d => d.incomeGroup)), ethnicity: getMode(filteredData.map(d => d.ethnicity)),
      education: getMode(filteredData.map(d => d.education)), occupation: getMode(filteredData.map(d => d.occupation)),
      make: getMode(filteredData.map(d => d.make)), bodyStyle: getMode(filteredData.map(d => d.bodyStyle)),
      carColor: getMode(filteredData.map(d => d.carColor)), carPriceGroup: getMode(filteredData.map(d => d.carPriceGroup)),
      engineSize: getMode(filteredData.map(d => d.engineSize)),
      carAgeGroup: getMode(filteredData.map(d => d.carAgeGroup)),
    };
  }, [filteredData]);

  const CENTER_X = 700;
  const CENTER_Y = 500;
  const RADIUS = 390; 

  const WIDGETS = [
    { id: 'make', title: 'Brand', options: MAKES, side: 'left', angle: 255, theme: 'car' },
    { id: 'bodyStyle', title: 'Type', options: BODY_STYLES, side: 'left', angle: 225, theme: 'car' },
    { id: 'carColor', title: 'Color', options: CAR_COLORS, side: 'left', angle: 195, theme: 'car' },
    { id: 'carPriceGroup', title: 'Price', options: CAR_PRICES, side: 'left', angle: 165, theme: 'car' },
    { id: 'engineSize', title: 'Engine', options: ENGINE_SIZES, side: 'left', angle: 135, theme: 'car' },
    { id: 'carAgeGroup', title: 'Car Age', options: CAR_AGES, side: 'left', angle: 105, theme: 'car' },
    
    { id: 'gender', title: 'Gender', options: GENDERS, side: 'right', angle: 285, theme: 'owner' },
    { id: 'ageGroup', title: 'Age', options: AGE_GROUPS, side: 'right', angle: 315, theme: 'owner' },
    { id: 'incomeGroup', title: 'Income', options: INCOME_GROUPS, side: 'right', angle: 345, theme: 'owner' },
    { id: 'occupation', title: 'Occupation', options: OCCUPATIONS, side: 'right', angle: 15, theme: 'owner' },
    { id: 'education', title: 'Education', options: EDUCATIONS, side: 'right', angle: 45, theme: 'owner' },
    { id: 'ethnicity', title: 'Ethnicity', options: ETHNICITIES, side: 'right', angle: 75, theme: 'owner' },
  ];

  const tColors = isDarkMode ? {
    rim: "#1e293b",
    rimInner: "#334155",
    rimOuter: "#0f172a",
    dashed: "#334155",
    track: "#1e293b",
    hubRing: "#0f172a",
    hubStroke: "#1e293b",
    hubInner: "#020617",
    spoke: "#1e293b",
    spokeInner: "#0f172a",
    nodeFill: "#0f172a",
    nodeStroke: "#334155",
    btnTheme: "text-slate-400 hover:text-white border-slate-600 hover:bg-slate-700"
  } : {
    rim: "#d6d3d1",
    rimInner: "#e7e5e4",
    rimOuter: "#fafaf9",
    dashed: "#d6d3d1",
    track: "#f5f5f4",
    hubRing: "#ffffff",
    hubStroke: "#d6d3d1",
    hubInner: "#e7e5e4",
    spoke: "#f5f5f4",
    spokeInner: "#ffffff",
    nodeFill: "#ffffff",
    nodeStroke: "#d6d3d1",
    btnTheme: "text-stone-500 hover:text-stone-900 border-stone-300 hover:bg-stone-200"
  };

  const renderPortraitDescription = (customClasses, textClass = "text-lg") => (
    <div className={`${isDarkMode ? 'bg-slate-800 border-slate-700 shadow-2xl' : 'bg-white border-stone-200 shadow-xl'} border p-6 rounded-2xl w-full text-center backdrop-blur-sm z-20 ${customClasses}`}>
      <h2 className={`text-base font-bold ${isDarkMode ? 'text-slate-400 border-slate-700' : 'text-stone-500 border-stone-200'} uppercase tracking-widest mb-3 border-b pb-3`}>Portrait</h2>
      {filteredData.length === 0 ? (
        <p className="text-red-400">No data matches these combinations.</p>
      ) : stereotype ? (
        <p className={`${isDarkMode ? 'text-slate-300' : 'text-stone-700'} leading-relaxed ${textClass}`}>
          Based on <span className={`${isDarkMode ? 'text-white' : 'text-stone-900'} font-bold`}>{filteredData.length}</span> records, 
          the profile is a <span className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-semibold`}>{stereotype.ageGroup}</span> year-old <span className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-semibold`}>{stereotype.ethnicity} {stereotype.gender}</span> with a background in <span className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-semibold`}>{stereotype.education}</span>, working in <span className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-semibold`}>{stereotype.occupation}</span> and earning <span className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-semibold`}>{stereotype.incomeGroup}</span>. 
          They drive a <span className={`${isDarkMode ? 'text-white' : 'text-stone-900'} font-semibold`}>{stereotype.carAgeGroup}</span> <span className={`${isDarkMode ? 'text-white' : 'text-stone-900'} font-semibold`}>{stereotype.carColor}</span> <span className={`${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} font-semibold`}>{stereotype.make} {stereotype.bodyStyle}</span> (<span className={`${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} font-semibold`}>{stereotype.engineSize}</span>) worth <span className={`${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} font-semibold`}>{stereotype.carPriceGroup}</span>.
        </p>
      ) : (
        <p className={isDarkMode ? "text-slate-500" : "text-stone-400"}>Awaiting input...</p>
      )}
    </div>
  );

  return (
    <div className={`min-h-[1100px] w-full ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-stone-100 text-stone-900'} font-sans overflow-x-hidden flex flex-col items-center pt-8 transition-colors duration-500`}>
      <header className="mb-4 text-center z-20">
        <h1 className={`text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${isDarkMode ? 'from-indigo-400 to-emerald-400' : 'from-indigo-600 to-emerald-600'} mb-6`}>
          NZ Car Stereotype Simulator
        </h1>
        <div className="flex flex-row items-center gap-4 justify-center w-full z-20 relative">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`text-[11px] uppercase tracking-widest border rounded-full px-6 py-2 transition-colors shadow-sm flex items-center gap-2 ${tColors.btnTheme}`}
          >
            {isDarkMode ? (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg> Light Mode</>
            ) : (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg> Dark Mode</>
            )}
          </button>
          <button 
            onClick={() => setViewMode(prev => prev === 'wheel' ? 'list' : 'wheel')}
            className={`text-[11px] uppercase tracking-widest border rounded-full px-6 py-2 transition-colors shadow-sm flex items-center gap-2 ${tColors.btnTheme}`}
          >
            {viewMode === 'wheel' ? (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg> List View</>
            ) : (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg> Wheel View</>
            )}
          </button>
          <button 
            onClick={() => setFilters({ make: [], bodyStyle: [], carAgeGroup: [], carColor: [], carPriceGroup: [], engineSize: [], gender: [], ageGroup: [], incomeGroup: [], ethnicity: [], education: [], occupation: [] })}
            className={`text-[11px] uppercase tracking-widest border rounded-full px-6 py-2 transition-colors shadow-sm ${tColors.btnTheme}`}
          >
            Reset Simulator
          </button>
        </div>
      </header>

      {viewMode === 'wheel' ? (
        <>
          <div className="relative w-[1400px] h-[1000px] shrink-0">
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS} fill="none" stroke={tColors.rim} strokeWidth="48" className="drop-shadow-2xl transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS - 20} fill="none" stroke={tColors.rimInner} strokeWidth="2" opacity="0.5" className="transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS + 20} fill="none" stroke={tColors.rimOuter} strokeWidth="8" className="transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS - 60} fill="none" stroke={tColors.dashed} strokeWidth="1.5" strokeDasharray="6 12" className="transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS - 64} fill="none" stroke={tColors.track} strokeWidth="4" className="transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={146} fill={tColors.hubRing} stroke={tColors.hubStroke} strokeWidth="16" className="transition-colors duration-500" />
              <circle cx={CENTER_X} cy={CENTER_Y} r={154} fill="none" stroke={tColors.hubInner} strokeWidth="4" className="transition-colors duration-500" />

              {WIDGETS.map(widget => {
                const hasSelection = filters[widget.id].length > 0;
                const anySelection = Object.values(filters).some(f => f.length > 0);
                const strokeColor = widget.theme === 'car' ? '#2563eb' : '#10b981';
                const glowColor = widget.theme === 'car' ? '#2563eb' : '#10b981'; 
                const x = CENTER_X + RADIUS * Math.cos(widget.angle * Math.PI / 180);
                const y = CENTER_Y + RADIUS * Math.sin(widget.angle * Math.PI / 180);
                let arrowAngle = widget.angle;
                let opacityLine = "0.15";
                let opacityArrow = "0";
                let opacityGlow = "0.15";
                let showArrow = false;

                if (hasSelection) {
                  showArrow = true;
                  arrowAngle = widget.angle + 180;
                  opacityLine = "0.9";
                  opacityArrow = "1";
                  opacityGlow = "1";
                } else if (anySelection) {
                  showArrow = true;
                  arrowAngle = widget.angle;
                  opacityLine = "0.4";
                  opacityArrow = "0.6";
                  opacityGlow = "0.5";
                }

                const arrowRadius = 240;
                const arrowX = CENTER_X + arrowRadius * Math.cos(widget.angle * Math.PI / 180);
                const arrowY = CENTER_Y + arrowRadius * Math.sin(widget.angle * Math.PI / 180);
                
                return (
                  <g key={`spoke-${widget.id}`}>
                    <line x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} stroke={tColors.spoke} strokeWidth="20" className="transition-colors duration-500" />
                    <line x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} stroke={tColors.spokeInner} strokeWidth="6" className="transition-colors duration-500" />
                    <line x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} stroke="#ffffff" strokeWidth="5" opacity={hasSelection ? "1" : "0"} className="transition-all duration-500 drop-shadow-md" />
                    <line x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} stroke={strokeColor} strokeWidth={hasSelection ? "3" : "2"} opacity={opacityLine} className="transition-all duration-500" />
                    <g transform={`translate(${arrowX}, ${arrowY}) rotate(${arrowAngle})`}>
                      {showArrow && (
                        <>
                          {hasSelection && (
                            <path d="M -6 -10 L 10 0 L -6 10" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-500 drop-shadow-md" />
                          )}
                          <path d="M -6 -10 L 10 0 L -6 10" fill="none" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={opacityArrow} className="transition-all duration-500" />
                        </>
                      )}
                    </g>
                    <circle cx={x} cy={y} r="16" fill={tColors.nodeFill} stroke={hasSelection ? "#ffffff" : tColors.nodeStroke} strokeWidth={hasSelection ? "3.5" : "4"} className="transition-all duration-500 drop-shadow-md" />
                    <circle cx={x} cy={y} r="8" fill={glowColor} className="transition-colors duration-500 shadow-xl" opacity={opacityGlow} />
                  </g>
                )
              })}
            </svg>

            <div className="absolute flex flex-col items-center justify-center z-10" style={{ left: CENTER_X, top: CENTER_Y, transform: 'translate(-50%, -50%)' }}>
              <div className="relative">
                <Portrait stereotype={stereotype} isDarkMode={isDarkMode} viewMode={viewMode} />
              </div>
            </div>

            {WIDGETS.map(widget => {
              const posX = CENTER_X + RADIUS * Math.cos(widget.angle * Math.PI / 180);
              const posY = CENTER_Y + RADIUS * Math.sin(widget.angle * Math.PI / 180);

              return (
                <div key={widget.id} className="absolute" style={{ left: posX, top: posY }}>
                  <RadialWidget
                    title={widget.title}
                    options={widget.options}
                    activeFilters={filters[widget.id]}
                    onToggle={(v) => toggleFilter(widget.id, v)}
                    onReset={() => setFilters(prev => ({ ...prev, [widget.id]: [] }))}
                    dataTotal={filteredData.length}
                    optionCounts={optionCounts[widget.id]}
                    theme={widget.theme}
                    orbitAngle={widget.angle}
                    isSelect={true}
                    isDarkMode={isDarkMode}
                  />
                </div>
              );
            })}
          </div>
          {renderPortraitDescription("max-w-4xl mt-4 mb-16", "text-lg")}
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-12 w-full max-w-[1400px] mt-10 px-8 mb-16">
          <div className="flex flex-col items-end gap-4">
            {WIDGETS.filter(w => w.theme === 'car').map(widget => (
              <ListViewWidget
                key={`list-${widget.id}`}
                title={widget.title}
                options={widget.options}
                activeFilters={filters[widget.id]}
                onToggle={(v) => toggleFilter(widget.id, v)}
                dataTotal={filteredData.length}
                optionCounts={optionCounts[widget.id]}
                theme={widget.theme}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>

          <div className="flex flex-col items-center pt-12">
            <div className="sticky top-12 flex flex-col items-center gap-8">
              <Portrait stereotype={stereotype} isDarkMode={isDarkMode} viewMode={viewMode} />
              {renderPortraitDescription("max-w-[340px]", "text-base")}
            </div>
          </div>

          <div className="flex flex-col items-start gap-4">
            {WIDGETS.filter(w => w.theme === 'owner').map(widget => (
              <ListViewWidget
                key={`list-${widget.id}`}
                title={widget.title}
                options={widget.options}
                activeFilters={filters[widget.id]}
                onToggle={(v) => toggleFilter(widget.id, v)}
                dataTotal={filteredData.length}
                optionCounts={optionCounts[widget.id]}
                theme={widget.theme}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}