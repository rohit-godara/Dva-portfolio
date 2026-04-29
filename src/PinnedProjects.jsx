import React from 'react';
import { RepoIcon, StarIcon, ForkIcon } from './Icons';
import { VscGraphLine } from "react-icons/vsc";
import { GoRocket } from "react-icons/go";

const pins = [
  {
    name: 'INDIA-AQI-Analysis-Forecasting',
    url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/Air_Quality_Final_Workbook11/Dashboard6?publish=yes',
    desc: 'Multi-horizon PM2.5 forecasting and comprehensive EDA pipeline for Indian air quality data. Features a Rich-enhanced CLI and optimized processing for 800k+ hourly records.',
    lang: 'Python', langColor: '#3572A5',
    stars: 0, forks: 0,
    demos: [
      { label: 'GitHub', url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/Air_Quality_Final_Workbook11/Dashboard6?publish=yes' },
    ],
  },
  {
    name: 'Uber-Analysis-Dashboard',
    url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/UberAnalysisDashboard_17774021055760/Univariateanalysis?publish=yes',
    desc: 'Developed an interactive Uber analytics dashboard using Tableau to perform univariate analysis on ride data. Analyzed key metrics such as bookings, cancellations, and trip distribution.',
    lang: 'Tableau', langColor: '#E97627',
    stars: 0,
    demos: [
      { label: 'View Dashboard', url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/UberAnalysisDashboard_17774021055760/Univariateanalysis?publish=yes' },
    ],
  },
  {
    name: 'Zomato-Analysis-Dashboard',
    url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/ZomatoAnalysisDashboard_17774036309750/Univariateanalysis?publish=yes',
    desc: 'Interactive Zomato analytics dashboard using Tableau to analyze restaurant data including ratings, pricing, and customer preferences. Uncovered trends in cuisine popularity and cost distribution.',
    lang: 'Tableau', langColor: '#E97627',
    stars: 0,
    demos: [
      { label: 'View Dashboard', url: 'https://public.tableau.com/app/profile/rohit.kumar7387/viz/ZomatoAnalysisDashboard_17774036309750/Univariateanalysis?publish=yes' },
    ],
  },
  {
    name: 'Airbnb-Market-Performance',
    url: 'https://docs.google.com/spreadsheets/d/1OnKfcSwHCBstFBXLfjOazdt8lVIazn-axE1gQH8vMg8/edit?gid=1556936259#gid=1556936259',
    desc: 'Revenue Intelligence dashboard using Google Sheets, analyzing 10K+ listings across Amsterdam. Built interactive KPI dashboards using pivot tables and calculated fields.',
    lang: 'Google Sheets', langColor: '#0F9D58',
    stars: 0,
    demos: [
      { label: 'View Dashboard', url: 'https://docs.google.com/spreadsheets/d/1OnKfcSwHCBstFBXLfjOazdt8lVIazn-axE1gQH8vMg8/edit?gid=1556936259#gid=1556936259' },
    ],
  },
];

export default function PinnedProjects() {
  return (
    <div className="section">
      <h2 className="section-title" style={{ display: 'flex', alignItems: 'center' }}>
        <VscGraphLine style={{ marginRight: '8px' }} />
        Data Visualization & Analytics Work
      </h2>
      <div className="pinned-grid">
        {pins.map((p) => (
          <div className="pin-card" key={p.name}>
            <div className="pin-card-header">
              <RepoIcon />
              <a className="pin-card-name" href={p.url} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            </div>
            <p className="pin-card-desc">{p.desc}</p>
            <div className="pin-card-footer">
              <span>
                <span className="lang-dot" style={{ backgroundColor: p.langColor }} />
                {p.lang}
              </span>
              {p.stars > 0 && (
                <span><StarIcon /> {p.stars}</span>
              )}
              {p.forks > 0 && (
                <span><ForkIcon /> {p.forks}</span>
              )}
              {p.demos?.map((d) => (
                <a key={d.label} className="live-badge" href={d.url} target="_blank" rel="noopener noreferrer">
                  <GoRocket style={{ marginRight: '4px' }} /> {d.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
