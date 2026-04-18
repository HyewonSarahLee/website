/*
  How to add slides:
  ─────────────────
  Option A — Image slides (recommended for PPT exports)
    1. Export each PPT slide as PNG: File → Export → PNG, one per slide
    2. Drop the files into  public/slides/<folder>/
    3. Reference them as  { type: 'image', src: '/slides/<folder>/slide-01.png' }

  Option B — Google Slides embed
    1. File → Share → Publish to web → Embed
    2. Copy the src URL from the <iframe> tag
    3. Use  { type: 'embed', url: '<paste url here>' }
*/

const presentations = [
  {
    id: 'validateu',
    title: 'ValidateU',
    subtitle: 'Brand Identity & Research Framework',
    category: 'Branding · Research',
    color: '#284b63',
    description:
      'Complete brand identity deck for ValidateU — a marketing research agency built for student founders. Covers ICP synthesis, mood board, and research methodology.',
    slides: [
      // Replace these with your actual exported slide images:
      // { type: 'image', src: '/slides/validateu/slide-01.png' },
      // { type: 'image', src: '/slides/validateu/slide-02.png' },
      // Or a Google Slides embed:
      // { type: 'embed', url: 'https://docs.google.com/presentation/d/XXXXX/embed?start=false&loop=false' },
      { type: 'placeholder', label: 'Cover — ValidateU Brand Deck',        index: 1 },
      { type: 'placeholder', label: 'Problem: Student Founders Need Data',  index: 2 },
      { type: 'placeholder', label: 'ICP Hypothesis Framework',             index: 3 },
      { type: 'placeholder', label: 'Mood Board & Visual Identity',          index: 4 },
      { type: 'placeholder', label: 'Signal → Insight → Action Flow',       index: 5 },
      { type: 'placeholder', label: 'Research Methodology',                 index: 6 },
      { type: 'placeholder', label: 'Pricing & Demand Validation',          index: 7 },
      { type: 'placeholder', label: 'Next Steps',                            index: 8 },
    ],
  },
  {
    id: 'netflix',
    title: 'Netflix Subscription',
    subtitle: 'Social Media Listening Study',
    category: 'Analytics · Social Listening',
    color: '#3c6e71',
    description:
      '17,390 Reddit & social posts analyzed. Deep-dive into Netflix churn drivers, competitor switching signals, and a 9-panel Tableau dashboard — built with SQL + Meltwater.',
    slides: [
      { type: 'placeholder', label: 'Cover — Netflix Social Listening',          index: 1 },
      { type: 'placeholder', label: 'Research Questions & Hypotheses',           index: 2 },
      { type: 'placeholder', label: 'Boolean Query Architecture',                index: 3 },
      { type: 'placeholder', label: 'Sentiment Distribution: 66.3% Negative',    index: 4 },
      { type: 'placeholder', label: 'Top Churn Driver: Price Sensitivity (19%)', index: 5 },
      { type: 'placeholder', label: 'Competitor Switching — Disney+, Hulu, Max', index: 6 },
      { type: 'placeholder', label: 'SQL CASE Statement Classification',         index: 7 },
      { type: 'placeholder', label: '9-Panel Tableau Dashboard',                  index: 8 },
      { type: 'placeholder', label: 'Strategic Recommendations',                  index: 9 },
    ],
  },
  {
    id: 'pizza',
    title: 'Eyes On The Pies',
    subtitle: 'Texas AdPitch Competition Deck',
    category: 'Media Strategy · Competition',
    color: '#e05a50',
    description:
      '24-hour AdPitch competition entry — weekday foot traffic campaign for The Pizza Press. Covers the "Early Professional" persona, media channel mix, and LTV:CAC benchmarks.',
    slides: [
      { type: 'placeholder', label: 'Cover — Eyes On The Pies',                  index: 1 },
      { type: 'placeholder', label: 'The Brief: Grow Weekday Foot Traffic',       index: 2 },
      { type: 'placeholder', label: '"Early Professional" Consumer Persona',      index: 3 },
      { type: 'placeholder', label: 'Awareness-to-Loyalty Journey Map',          index: 4 },
      { type: 'placeholder', label: 'Media Habit Research — Gen Z & YP',         index: 5 },
      { type: 'placeholder', label: 'Channel Strategy & Platform Mix',            index: 6 },
      { type: 'placeholder', label: 'LTV:CAC Ratios & Geofencing Benchmarks',    index: 7 },
      { type: 'placeholder', label: 'Campaign Creative Concepts',                 index: 8 },
      { type: 'placeholder', label: 'Measurement & KPIs',                         index: 9 },
    ],
  },
]

export default presentations
