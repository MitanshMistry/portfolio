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
    github: 'https://github.com/MitanshMistry',
    linkedin: 'https://www.linkedin.com/in/mitanshmistry',
    resume: 'Mitansh_Mistry_Resume.pdf',
  },

  featured: [
    {
      project: 'project-one',
      label: 'Featured project',
      bg: 'images/parkhfx-desktop.webp',
      phone: 'images/parkhfx-mobile.webp',
    },
    {
      project: 'project-two',
      label: 'Featured project',
      bg: 'images/proofly-desktop.png',
      phone: 'images/proofly-dashboard.png',
    },
    {
      project: 'project-three',
      label: 'Featured project',
      bg: 'images/halifax-street-records-desktop.png',
      phone: 'images/halifax-street-records-dashboard.png',
    },
  ],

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
  // img icon image (optional, replaces the glyph) · shots screenshots [{ src, alt }] (optional, replaces the placeholders)
  projects: {
    'project-one': {
      t: 'ParkHFX',
      s: 'Peer-to-peer parking marketplace for Halifax',
      ic: 'code',
      c: ['#5eb0ff', '#0a64e8'],
      i: [['Backend', 'Java 25', 'Spring Boot 3.5'], ['Frontend', 'React 19', 'TypeScript, Vite, Leaflet'], ['Database', 'PostGIS', 'PostgreSQL 16, Flyway'], ['Listings', '70', 'Seeded, Halifax area']],
      w: 'ParkHFX is a peer-to-peer parking marketplace for Halifax, built for drivers and local parking hosts. I built a React and TypeScript frontend with an interactive Leaflet map, and a Spring Boot backend on PostgreSQL/PostGIS with JWT authentication, spatial listing search, and bookings. Double bookings are prevented at the database level: a GiST exclusion constraint rejects overlapping pending or confirmed reservations.',
      wMore: 'Drivers can browse listings by text, map bounds, covered parking, or EV charging, open details with photos, amenities, host information, and availability, and review a date-and-time reservation. Booking ranges are half-open, so one booking can end exactly when the next begins, and pending holds expire after ten minutes. Listings are stored as PostGIS geography points with a spatial index, seeded with 70 Halifax-area listings. The live site on GitHub Pages is a frontend demo running on local demo listing data, and checkout is a demo; payments are not enabled. The full stack, including the API and database, runs locally with Docker Compose.',
      v: [
        ['0.3', 'Slices 1-3', 'In progress', 'Added the double-booking guard, authentication, and the listings API with map search. The booking flow, host dashboard, and deployment are next.'],
      ],
      r: [['24', 'Backend tests passing'], ['70', 'Seeded Halifax listings'], ['3', 'Frontend tests passing']],
      stack: 'React 19, TypeScript, Vite, Leaflet, Java 25, Spring Boot 3.5, PostgreSQL/PostGIS',
      live: 'https://mitanshmistry.github.io/parkhfx/#/explore',
      repo: 'https://github.com/MitanshMistry/parkhfx',
      liveText: 'mitanshmistry.github.io/parkhfx',
      repoText: 'github.com/MitanshMistry/parkhfx',
      img: 'images/parkhfx-icon.svg',
      shots: [
        { src: 'images/parkhfx-mobile.webp', alt: 'ParkHFX home page on a phone, showing the destination, date and arrival time search form.' },
        { src: 'images/parkhfx-listing.webp', alt: 'ParkHFX listing page on a phone, showing a photo of a Downtown Halifax driveway, the price of $3 per hour and a Choose a time button.' },
        { src: 'images/parkhfx-details.webp', alt: 'ParkHFX listing details on a phone for Barrington Private Driveway, showing its features, availability and host.' },
      ],
    },
    'project-two': {
      t: 'Proofly',
      s: 'Private receipt and warranty vault for personal purchases',
      ic: 'bolt',
      c: ['#315DCE', '#315DCE'],
      img: 'images/proofly-icon.svg',
      i: [['Backend', 'Java 21', 'Spring Boot 3.4, Spring Security'], ['Frontend', 'React 19', 'TypeScript, Vite, TanStack Query'], ['Database', 'PostgreSQL 16', 'Flyway, H2 for local dev'], ['OCR', 'Tesseract.js', 'Runs in the browser']],
      w: 'Proofly is a private, searchable vault that keeps purchase records, receipt evidence, product details, and warranty information together in one place. I built a React and TypeScript frontend and a Spring Boot REST API on PostgreSQL, with session-based authentication, CSRF protection, and Flyway migrations. Receipt OCR runs in the browser with Tesseract.js, and its results are treated as suggestions for the user to review.',
      wMore: 'Users can add purchases manually or upload receipt images, and store product identifiers, warranty coverage, return dates, and supporting documents. Purchases can be searched and filtered, organized into collections, and viewed grouped by store, and the app shows warranty status and purchase history. Purchase data exports as CSV, and warranty reminders export as an iCalendar (.ics) file for import into a calendar; the app does not send email or push notifications. Uploaded evidence is stored as files, while searchable purchase metadata stays in the relational database. Proofly runs locally on an in-memory H2 database with a demo sign-in (data resets when the backend stops), or as a Docker Compose stack with PostgreSQL, the API, and an Nginx-served frontend. Evidence uses local filesystem storage and Compose uses development credentials, so a public deployment would need persistent storage, new secrets, and HTTPS.',
      v: [
        ['0.1', 'Local-first', 'In progress', 'The current build covers purchase tracking from entry to export: manual entry or receipt upload with in-browser OCR suggestions, warranty and return-date tracking, collections and store views, and CSV and calendar exports. The backend uses session-based authentication with CSRF protection and Flyway-managed PostgreSQL migrations, with a local H2 profile for database-free development, and both the backend and frontend include test suites.'],
      ],
      r: [['10', 'Backend tests passing'], ['2', 'Export formats (CSV, iCalendar)'], ['3', 'Containerized services (PostgreSQL, API, frontend)']],
      stack: 'React 19, TypeScript, Vite, TanStack Query, Tesseract.js, Java 21, Spring Boot 3.4, PostgreSQL',
      live: 'https://mitanshmistry.github.io/proofly/',
      liveText: 'mitanshmistry.github.io/proofly',
      repo: 'https://github.com/MitanshMistry/proofly',
      repoText: 'github.com/MitanshMistry/proofly',
      shots: [
        { src: 'images/proofly-dashboard.png', alt: 'Proofly read-only demo dashboard showing sample purchases and active, expiring, expired, and incomplete warranty summaries.' },
        { src: 'images/proofly-purchases.png', alt: 'Proofly purchases list showing fictional sample purchases, warranty statuses, a warranty filter, sort control, and global search.' },
        { src: 'images/proofly-warranty.png', alt: 'Proofly warranty coverage page showing sample purchases and filters for all, active, expiring, expired, and missing warranty records.' },
      ],
    },
    'project-three': {
      t: 'Halifax Street Records',
      s: 'Resident-focused dashboard of HRM street-surface reports',
      ic: 'db',
      c: ['#174c6e', '#0b6b7a'],
      img: 'images/halifax-street-records-icon.svg',
      i: [['Sample', '5,076 reports', 'Nov 2025 – Oct 2026'], ['Typical close', '1 day', 'Recorded close date'], ['Districts', '16', 'Numeric HRM districts'], ['Data sources', '4', 'Public Cityworks datasets']],
      w: 'Halifax Street Records is a resident-focused summary of past HRM Street Surface Maintenance reports. I built a Python data pipeline that processes public Cityworks datasets and publishes aggregate-only data to a static dashboard. Residents can explore recorded close-time estimates, reports without a close date, reporting patterns, and district summaries.',
      wMore: 'The site includes an All of HRM summary and pages for each of the 16 numeric district codes. For the 5,076 reports started from November 1, 2025 to October 31, 2026, the estimated typical time until a close date was recorded was 1 calendar day; for about 9 in 10 reports, it was 4 days. The source category is broader than potholes. A recorded close date does not confirm a repair, and this published snapshot is not a live feed, HRM service, or individual request tracker.',
      v: [
        ['2026.11', 'Data snapshot', '24 Nov 2026', 'Published an aggregate-only dashboard snapshot with All of HRM and district-level views, sourced estimates, and clear data limitations.'],
      ],
      r: [['5,076', 'Reports in the sample'], ['16', 'HRM districts covered'], ['4', 'Public source datasets']],
      stack: 'Python, static HTML, CSS, inline SVG, vanilla JavaScript, GitHub Pages',
      live: 'https://mitanshmistry.github.io/halifax-street-records/',
      liveText: 'mitanshmistry.github.io/halifax-street-records',
      repo: 'https://github.com/MitanshMistry/halifax-street-records',
      repoText: 'github.com/MitanshMistry/halifax-street-records',
      shots: [
        { src: 'images/halifax-street-records-dashboard.png', alt: 'Mobile view of Halifax Street Records showing the report summary title and All of HRM district selector.' },
        { src: 'images/halifax-street-records-report-trends.png', alt: 'Mobile view of the monthly HRM street-surface report chart, including the March 2025 peak.' },
        { src: 'images/halifax-street-records-report-history.png', alt: 'Mobile view of Halifax Street Records’ methodology page explaining that a recorded close date does not prove a road was repaired.' },
      ],
    },
  },
};