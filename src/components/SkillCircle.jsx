import { useEffect, useState } from 'react';
import './SkillCircle.css';

const SkillCircle = ({ skill, percentage }) => {
  const [offset, setOffset] = useState(0);

  const radius = 60;
  const stroke = 6;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  useEffect(() => {
    const progressOffset = circumference - (percentage / 100) * circumference;
    setOffset(progressOffset);
  }, [percentage]);

  return (
    <div className="skill-circle">
      <svg height={radius * 2} width={radius * 2}>
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle
          className="circle-bg"
          strokeWidth={stroke}
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          className="circle-progress"
          stroke="url(#gradient)"
          strokeWidth={stroke}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          className="circle-text"
        >
          {percentage}%
        </text>
      </svg>
      <div className="skill-label">{skill}</div>
    </div>
  );
};

export default SkillCircle;
