import React from 'react';

const Exp = [
  { p: 'Student Speaker', org: 'Various Events' },
  { p: 'Volunteer', org: 'Swecha AP' },
  { p: 'Active Member', org: 'KL GLUG' },
  { p: 'Mentor', org: 'Local Schools' }
];

const Experience = () => {
  return (
    <div className="brutalist-card h-full flex flex-col">
      <h2 className="text-3xl lg:text-4xl mb-6">Experience</h2>
      <div className="flex-1 flex flex-col justify-around gap-4 font-inter text-xl uppercase font-black tracking-tight">
        {Exp.map((e, i) => (
          <div key={i} className="flex justify-between items-end border-b-2 border-[var(--border)] pb-2 group hover:border-[var(--accent)] cursor-default transition-colors">
            <span className="group-hover:text-[var(--accent)]">{e.p}</span>
            <span className="text-sm font-medium text-[var(--text-muted)] group-hover:text-[var(--border)]">{e.org}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
