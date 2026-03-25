import React from 'react';

const Skills = () => {
  const cats = [
    { n: 'Code', items: ['Python', 'Java', 'HTML', 'CSS', 'JS', 'React', 'Node'] },
    { n: 'Data', items: ['MySQL', 'Spring Boot'] },
    { n: 'AI', items: ['Computer Vision'] },
    { n: 'Design', items: ['Figma', 'Canva', 'UX'] }
  ];

  return (
    <div className="brutalist-card h-full" id="skills">
      <h2 className="text-3xl lg:text-4xl mb-8 pb-4 border-b-4 border-[var(--border)]">Toolkit</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-inter text-lg">
        {cats.map((c) => (
          <div key={c.n} className="flex flex-col gap-2">
            <h3 className="uppercase font-bold tracking-widest text-sm text-[var(--accent)] mb-2">{c.n}</h3>
            {c.items.map(i => (
              <span key={i} className="font-semibold">{i}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
