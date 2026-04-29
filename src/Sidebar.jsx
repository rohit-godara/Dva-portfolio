import React from 'react';
import { LocationIcon, GHIcon, LinkedInIcon, StarIcon, ForkIcon, RepoIcon } from './Icons';
import pfp from './assets/IMG_0070.jpg';

const skills = ['Python', 'SQL', 'Tableau', 'Power BI', 'Excel', 'Pandas', 'Scikit-learn', 'Matplotlib', 'EDA', 'Statistical Analysis'];

const links = [
  { icon: <LinkedInIcon />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohitgodara1/' },
  { icon: <GHIcon />, label: 'rohit-godara', href: 'https://github.com/rohit-godara' },
  { icon: <span style={{ fontSize: '14px' }}>✉</span>, label: 'rohit.kumar2024@nst.rishihood.edu.in', href: 'mailto:rohit.kumar2024@nst.rishihood.edu.in' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="avatar-container">
        <img
          className="avatar"
          src={pfp}
          alt="Rohit Kumar"
        />
      </div>
      <div className="name">Rohit Kumar</div>
      <div className="username">@rohit-godara</div>
      <p className="bio">
        Data Visualization & Analytics enthusiast | Transforming raw data into actionable insights through storytelling. Specialized in Tableau, Python, and SQL.
      </p>

      <ul className="sidebar-links">
        <li><LocationIcon /> Hisar, India</li>
        {links.map((l, i) => (
          <li key={i}>
            {l.icon}
            <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          </li>
        ))}
      </ul>

      <div className="stats-row">
        <StarIcon /> <strong>1</strong> star &nbsp;·&nbsp;
        <RepoIcon /> <strong>10</strong> repos &nbsp;·&nbsp;
        <ForkIcon /> <strong>1</strong> forks
      </div>

      <div className="skills-section">
        <h3>Skills</h3>
        <div className="skill-tags">
          {skills.map(sk => <span className="skill-tag" key={sk}>{sk}</span>)}
        </div>
      </div>
    </aside>
  );
}
