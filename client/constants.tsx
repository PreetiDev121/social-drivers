
import React from 'react';
import { MaturityLevel, SocialDriver } from './types';

export const MATURITY_SCALE: MaturityLevel[] = [
  {
    level: 1,
    label: "Reactive/Absent",
    description: "The organization only acts when forced by external crisis or legal mandate; no internal alignment exists."
  },
  {
    level: 2,
    label: "Compliance-Focused",
    description: "CSR is viewed as a 'Resource' to be managed for brand protection; focus is purely on external objects/metrics."
  },
  {
    level: 3,
    label: "Emerging Engagement",
    description: "There is a growing 'Connective Focus' and awareness of stakeholder needs, but it is not yet a systemic habit."
  },
  {
    level: 4,
    label: "Strategically Aligned",
    description: "The organization actively balances personal values with global transparency; CSR is part of its 'functional fit' in the world."
  },
  {
    level: 5,
    label: "Integrally Embedded",
    description: "The organization acts as a 'vital organ' in society, where every decision is a systemic contribution that balances personal integrity and global health."
  }
];

export const SOCIAL_DRIVERS: SocialDriver[] = [
  {
    id: "stakeholders",
    title: "Evolving Stakeholder Expectations",
    description: "Consumers, employees, and investors demand ethical operations and a positive social contribution beyond profit.",
    icon: "fa-users",
    color: "#85D9F7" // Light Blue
  },
  {
    id: "awareness",
    title: "Increased Public Awareness",
    description: "Growing global awareness (e.g., climate, inequality) puts pressure on companies to address their impact.",
    icon: "fa-earth-americas",
    color: "#C4E37A" // Green
  },
  {
    id: "globalization",
    title: "Globalization & Transparency",
    description: "International business and digital media create global visibility and demand for transparent operations.",
    icon: "fa-globe",
    color: "#F9C82E" // Yellow
  },
  {
    id: "talent",
    title: "Talent Attraction & Retention",
    description: "Strong CSR/purpose makes a company more appealing to prospective employees, boosting morale and engagement.",
    icon: "fa-id-card",
    color: "#85D9F7"
  },
  {
    id: "loyalty",
    title: "Customer Loyalty & Brand Reputation",
    description: "CSR enhances customer trust, loyalty, and brand equity through a positive social image.",
    icon: "fa-award",
    color: "#C4E37A"
  },
  {
    id: "governance",
    title: "Addressing Governance Gaps",
    description: "Companies step in to address social issues not adequately covered by weak or under-resourced governments.",
    icon: "fa-building-columns",
    color: "#F9C82E"
  },
  {
    id: "crisis",
    title: "Crisis Response",
    description: "Social, economic, or environmental crises often act as a catalyst to launch or accelerate CSR initiatives.",
    icon: "fa-bolt-lightning",
    color: "#85D9F7"
  },
  {
    id: "values",
    title: "Cultural & Traditional Values",
    description: "Company actions are intrinsically influenced by the cultural and traditional values of their operating society.",
    icon: "fa-hands-holding-heart",
    color: "#C4E37A"
  }
];

export const APP_COLORS = {
  blue: "#85D9F7",
  green: "#C4E37A",
  yellow: "#F9C82E",
  navy: "#001F3F",
  magenta: "#FF00FF"
};
