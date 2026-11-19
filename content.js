/* ==========================================================================
   content.js: every piece of text and data on the site lives here.
   Edit this file to change your name, links, projects and skills.
   Leave a link as '#' to show a "Placeholder link" notice instead of opening it.
   (The <title> and share-preview tags in index.html are edited there.)
   ========================================================================== */
const CONTENT = {
  person: {
    name: 'Mitansh Mistry',
    initials: 'MM',
    headline: 'Data Analyst and Software Developer',
    headlineShort: 'Data Analyst and Software Developer',
    status: 'Open to full-time roles',
    banner: 'Open to full-time roles',
    email: 'mitanshmistry1@gmail.com',
    vcf: 'mitansh-mistry.vcf',
  },

  links: {
    github: '#',
    linkedin: 'https://www.linkedin.com/in/mitanshmistry',
    resume: '#',
  },

  featured: {
    project: 'project-one',
    label: 'Featured project',
    title: 'Campus Resource Optimization Platform',
    blurb: 'Real-time campus facility booking with conflict resolution and usage insights.',
  },

  about: 'Bachelor of Applied Computer Science student at Dalhousie University, with experience in full-stack development, data analysis, and software engineering. Interested in building reliable web applications, data-driven systems, and practical tools.',
  education: {
    school: 'Dalhousie University',
    degree: 'Bachelor of Applied Computer Science · Expected December 2026',
  },

  skills: [
    { label: 'Languages', value: 'JavaScript, TypeScript, Python, Java, SQL', icon: 'code', color: 'var(--blue)' },
    { label: 'Frontend', value: 'React, Next.js, HTML5, CSS', icon: 'grid', color: 'var(--purple)' },
    { label: 'Backend', value: 'Node.js, Express, Django, FastAPI, Spring Boot', icon: 'db', color: 'var(--green)' },
    { label: 'Data & Cloud', value: 'PostgreSQL, MongoDB, Azure, Power BI', icon: 'db', color: 'var(--cyan)' },
    { label: 'Tools', value: 'Git, Docker, AWS, Postman, Jira', icon: 'tool', color: 'var(--orange)' },
  ],

  // t title · s subtitle · ic icon · c icon colors · i info strip [label, value, sub]
  // w description · v versions [number, short date, full date, notes] (newest first)
  // r results [number, label] · live / repo links ('#' = placeholder)
  projects: {
    'project-one': {
      t: 'Campus Resource Optimization Platform',
      s: 'Real-time facility booking and campus space optimization.',
      ic: 'code',
      c: ['#5eb0ff', '#0a64e8'],
      i: [['Locations', '10+', 'Campus facilities'], ['Bookings', '50+', 'Processed'], ['Conflict reduction', '40%', 'During testing'], ['Utilization', '+25%', 'During testing']],
      w: 'Built a mobile-responsive facility-booking platform using Django and PostgreSQL across more than ten campus locations. The platform processes bookings, resolves concurrent conflicts, displays live availability through WebSockets, and recommends locations using usage patterns.',
      v: [
        ['1.0', 'Resume project', 'Project release', 'Built and tested the booking platform with live availability and conflict resolution.'],
      ],
      r: [['50+', 'Bookings processed'], ['40%', 'Conflict reduction'], ['25%', 'Utilization improvement']],
      stack: 'Python, Django, PostgreSQL, WebSockets',
      live: '#',
      repo: '#',
    },
    'project-two': {
      t: 'Personalized Event & Social Recommender',
      s: 'Event discovery and content-based recommendations.',
      ic: 'bolt',
      c: ['#ffb340', '#f2570c'],
      i: [['Event APIs', '3+', 'Integrated'], ['Events', '30+', 'Normalized weekly'], ['Testing', '25+', 'Users'], ['Relevance', '85%', 'During testing']],
      w: 'Engineered an ETL pipeline that normalizes events from three or more APIs, including Meetup and Eventbrite, into a centralized discovery feed. Built a content-based recommendation engine, authentication, periodic API polling, and a responsive web interface.',
      v: [
        ['1.0', 'Resume project', 'Project release', 'Built and tested event discovery, authentication, and recommendation features.'],
      ],
      r: [['30+', 'Events weekly'], ['85%', 'Recommendation relevance'], ['25+', 'Test users']],
      stack: 'Node.js, MongoDB, REST APIs',
      live: '#',
      repo: '#',
    },
  },
};
