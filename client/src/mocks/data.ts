export const services = [
  {
    id: 1,
    title: 'Financial Planning',
    description: 'Comprehensive financial roadmaps tailored to your goals, covering retirement, education, and wealth accumulation strategies.',
    icon: 'ri-line-chart-line',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Tax Advisory',
    description: 'Expert tax strategies to minimize liabilities, ensure compliance, and maximize deductions for individuals and businesses.',
    icon: 'ri-file-list-3-line',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    title: 'Investment Management',
    description: 'Data-driven portfolio management with risk assessment, asset allocation, and continuous performance monitoring.',
    icon: 'ri-bar-chart-grouped-line',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3fd7c1a?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Business Consulting',
    description: 'Strategic guidance for business growth, operational efficiency, market expansion, and competitive positioning.',
    icon: 'ri-briefcase-4-line',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    title: 'Wealth Protection',
    description: 'Asset protection strategies, estate planning, and insurance solutions to safeguard your wealth for future generations.',
    icon: 'ri-shield-check-line',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    title: 'Risk Assessment',
    description: 'In-depth risk analysis and mitigation strategies for investments, business operations, and market fluctuations.',
    icon: 'ri-error-warning-line',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
  },
];

export const stats = [
  { id: 1, value: '15+', label: 'Years Experience', suffix: '' },
  { id: 2, value: '2500', label: 'Clients Served', suffix: '+' },
  { id: 3, value: '98', label: 'Client Satisfaction', suffix: '%' },
  { id: 4, value: '150', label: 'Team Experts', suffix: '+' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Richard Hampton',
    role: 'CEO, Hampton Industries',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face',
    quote: 'Advisio transformed our approach to financial management. Their strategic insights helped us reduce tax liabilities by 40% while growing our investment portfolio significantly.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    role: 'Founder, TechVentures LLC',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face',
    quote: 'The team at Advisio provided exceptional guidance during our company merger. Their expertise in due diligence and financial structuring was invaluable to the successful completion.',
    rating: 5,
  },
  {
    id: 3,
    name: 'James Patterson',
    role: 'Private Client',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    quote: 'For over a decade, Advisio has managed my family portfolio with outstanding results. Their personalized approach and deep market knowledge give me complete peace of mind.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Emily Chen',
    role: 'CFO, GreenLeaf Corp',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
    quote: 'Working with Advisio on our corporate restructuring was a game-changer. They identified cost savings we never knew existed and streamlined our entire financial operation.',
    rating: 5,
  },
];

export const team = [
  {
    id: 1,
    name: 'Alexander Grant',
    role: 'Managing Director',
    bio: 'With over 20 years in financial services, Alexander leads our strategic vision and client relationships.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 2,
    name: 'Victoria Sterling',
    role: 'Head of Tax Advisory',
    bio: 'Victoria specializes in complex tax structures for high-net-worth individuals and multinational corporations.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 3,
    name: 'Marcus Webb',
    role: 'Chief Investment Officer',
    bio: 'Marcus brings institutional-grade investment expertise to our portfolio management practice.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 4,
    name: 'Olivia Reynolds',
    role: 'Senior Business Consultant',
    bio: 'Olivia advises Fortune 500 companies on operational efficiency and market expansion strategies.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
];

export const pricing = [
  {
    id: 1,
    name: 'Essential',
    price: '2,500',
    period: 'per quarter',
    description: 'Perfect for individuals and small businesses starting their financial journey.',
    features: [
      'Personal financial assessment',
      'Basic tax planning',
      'Quarterly portfolio review',
      'Email support',
      'Annual strategy session',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Professional',
    price: '6,000',
    period: 'per quarter',
    description: 'Comprehensive services for growing businesses and established professionals.',
    features: [
      'Everything in Essential',
      'Advanced tax optimization',
      'Monthly portfolio review',
      'Priority phone support',
      'Business consulting hours',
      'Risk assessment reports',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored pricing',
    description: 'Bespoke solutions for corporations and high-net-worth family offices.',
    features: [
      'Everything in Professional',
      'Dedicated account team',
      'Real-time portfolio tracking',
      '24/7 concierge support',
      'M&A advisory services',
      'Estate planning',
      'International tax strategy',
    ],
    highlighted: false,
  },
];

export const faqs = [
  {
    id: 1,
    question: 'What industries does Advisio specialize in?',
    answer: 'We serve clients across technology, healthcare, real estate, manufacturing, and professional services. Our diverse expertise allows us to provide industry-specific insights and tailored financial strategies.',
  },
  {
    id: 2,
    question: 'How does your fee structure work?',
    answer: 'Our fees vary based on the scope of services and complexity of your financial situation. We offer transparent quarterly billing with no hidden charges. Enterprise clients receive custom proposals based on their specific needs.',
  },
  {
    id: 3,
    question: 'What is your minimum investment requirement?',
    answer: 'For our Essential plan, there is no minimum investment requirement. Professional and Enterprise plans may have asset thresholds depending on the services required. We welcome clients at all wealth levels.',
  },
  {
    id: 4,
    question: 'How often will I meet with my advisor?',
    answer: 'Essential clients receive quarterly review meetings. Professional clients have monthly portfolio reviews plus additional consulting hours. Enterprise clients enjoy a dedicated team with weekly check-ins and on-demand availability.',
  },
  {
    id: 5,
    question: 'Can you help with international investments?',
    answer: 'Absolutely. Our international tax strategy and cross-border investment services are included in Enterprise plans. We have partnerships with financial institutions in over 30 countries to facilitate global wealth management.',
  },
  {
    id: 6,
    question: 'What makes Advisio different from other firms?',
    answer: 'Our proprietary risk assessment methodology, combined with decades of market experience, gives our clients a measurable advantage. We focus on long-term relationships and measurable outcomes rather than transactional services.',
  },
];