// Static site content. Division/business copy lives here so components stay
// clean. Training tracks are also duplicated here as a FALLBACK: the live
// TrainingSection fetches from /api/tracks and uses this if the API is down.

export const businesses = [
  {
    id: 'construction',
    anchor: '#construction',
    code: 'VBT · PMC',
    accent: 'steel',
    parentLine: 'V B Technologies Pvt. Ltd · Direct Business',
    name: 'Construction',
    tileName: 'Construction',
    tileDomain: 'Project Management Consultancy · concept to handover',
    sub: "Project Management Consultancy: representing the owner's interest from concept to handover, so projects finish on time, on budget, and to specification.",
    cards: [
      {
        icon: 'building',
        title: 'Pre-Construction & Planning',
        text: 'Setting the project up to succeed before ground is broken.',
        points: ['Feasibility studies & cost estimation', 'Design coordination & value engineering', 'Tendering, contractor evaluation & award', 'Master schedules & procurement planning'],
      },
      {
        icon: 'site',
        title: 'Construction Management',
        text: 'Day-to-day control of quality, cost, and schedule on site.',
        points: ['Site supervision & quality assurance', 'Progress monitoring & reporting', 'Cost control, billing verification & claims', 'Safety & statutory compliance oversight'],
      },
      {
        icon: 'check',
        title: 'Handover & Close-Out',
        text: 'A clean finish, with nothing left ambiguous.',
        points: ['Snagging & defect rectification management', 'Commissioning coordination', 'As-built documentation & warranties', 'Final accounts & close-out reports'],
      },
    ],
    note: {
      title: "Owner's advocate",
      text: "As PMC, we sit on the client's side of the table: an independent, professional voice managing designers, contractors, and vendors so the owner's interests are protected at every stage.",
    },
  },
  {
    id: 'it',
    anchor: '#it',
    code: 'VBT · AI/IT',
    accent: 'copper',
    parentLine: 'V B Technologies Pvt. Ltd · Direct Business',
    name: 'AI Solutions & IT Products & Services',
    tileName: 'AI Solutions & IT',
    tileDomain: 'IT products, services & applied AI for enterprises',
    sub: 'AI solutions and enterprise software that move businesses from manual processes to intelligent systems: built pragmatically, deployed securely, and supported after launch.',
    cards: [
      {
        icon: 'ai',
        title: 'AI Solutions',
        text: 'Applied AI that solves real operational problems, not experiments.',
        points: ['AI chatbots, copilots & agentic AI workflows', 'Document intelligence & automation', 'Predictive analytics & forecasting', 'GPU-accelerated AI & custom integrations'],
      },
      {
        icon: 'software',
        title: 'Software Products & Development',
        text: 'Web, mobile, and enterprise applications tailored to your workflows.',
        points: ['Full-stack development (MERN / MEAN)', 'ERP, CRM & workflow systems', 'API development & system integration', 'UI/UX design & modernisation'],
      },
      {
        icon: 'shield',
        title: 'Managed IT Services',
        text: 'Keeping your technology reliable, secure, and current.',
        points: ['Cloud setup, migration & management', 'IT infrastructure & networking', 'Cybersecurity & data protection', 'Ongoing support & maintenance (AMC)'],
      },
    ],
    note: {
      title: 'Cross-business advantage',
      text: 'Our engineers build digital tools used across the group, from hospital asset tracking to construction progress dashboards, and the same team trains the next generation through our Training & Placement business.',
    },
  },
  {
    id: 'healthcare',
    anchor: '#healthcare',
    code: 'SMS · HEALTH',
    accent: 'teal',
    parentLine: 'Sridhar Medi Systems · A V B Group Company · Healthcare Business',
    name: 'Sridhar Medi Systems',
    tileName: 'Sridhar Medi Systems',
    tileDomain: 'MGPS, Modular OTs & Medical Instruments',
    tileBadge: 'A V B Group Company',
    sub: "The group's dedicated healthcare company: turnkey hospital infrastructure covering the life-critical systems patients never see but always depend on. Designed, installed, and maintained to relevant national and international standards.",
    cards: [
      {
        icon: 'pulse',
        title: 'Medical Gas Pipeline Systems (MGPS)',
        text: 'End-to-end design, supply, installation, testing, and commissioning of medical gas pipelines for hospitals of every scale.',
        points: ['Oxygen, nitrous oxide, medical air & vacuum lines', 'Manifold rooms, alarms & area valve service units', 'Bed-head panels & gas outlets', 'Testing, certification & AMC support'],
      },
      {
        icon: 'ot',
        title: 'Modular Operation Theatres (MOT)',
        text: 'Fully integrated modular OT complexes engineered for asepsis, workflow efficiency, and surgeon comfort.',
        points: ['Wall & ceiling systems with hermetic doors', 'Laminar airflow & HVAC integration', 'OT control panels, pendants & surgical lighting', 'Compliance-ready cleanroom environments'],
      },
      {
        icon: 'instrument',
        title: 'Medical Instruments',
        text: 'Supply and support of medical equipment and instruments, backed by installation assistance and after-sales service.',
        points: ['Hospital & surgical equipment supply', 'Installation & staff orientation', 'Preventive maintenance & service contracts', 'Sourcing support for specialised requirements'],
      },
    ],
    note: {
      title: 'Why it matters',
      text: "Medical gas and OT infrastructure are life-critical. Sridhar Medi Systems' work is engineered, installed, and documented so hospitals pass inspections confidently and clinicians can rely on every outlet, every day.",
    },
  },
];

export const fallbackTracks = [
  { code: 'T1', title: 'Aptitude & Verbal Ability', description: 'The screening-round foundation: quantitative aptitude, logical reasoning, and verbal ability drilled through timed mock tests modelled on real company patterns.', tags: ['Quant', 'Logical Reasoning', 'Verbal Ability', 'Mock Tests'] },
  { code: 'T2', title: 'Data Structures & Algorithms', description: 'The core of every product-company interview: DSA taught hands-on in both Java and Python, with pattern-based problem solving and live coding practice.', tags: ['Java', 'Python', 'DSA Patterns', 'Coding Rounds'] },
  { code: 'T3', title: 'Full-Stack Development', description: 'Industry-standard web stacks built project-first: students ship deployed, portfolio-ready applications, not tutorial clones.', tags: ['MERN', 'MEAN', 'REST APIs', 'Git & Deployment'] },
  { code: 'T4', title: 'Data Science & Machine Learning', description: 'From statistics and data wrangling to model building and evaluation, with real datasets and end-to-end ML project work.', tags: ['Python / Pandas', 'ML Models', 'Model Evaluation', 'Capstone Project'] },
  { code: 'T5', title: 'Agentic AI', description: 'The frontier skillset: building AI agents that use tools, plan multi-step tasks, and integrate LLMs into real applications.', tags: ['LLM Integration', 'AI Agents', 'Tool Use / RAG', 'Prompt Engineering'] },
  { code: 'T6', title: 'CUDA & GPU Programming', description: 'Rare, high-value skills for AI infrastructure roles: parallel programming on NVIDIA GPUs, kernel optimisation, and accelerating ML workloads.', tags: ['CUDA C/C++', 'Parallel Computing', 'GPU Optimisation', 'AI Acceleration'] },
];

export const pipelineSteps = [
  { title: 'Assess', text: 'Baseline skill assessment of the student cohort.' },
  { title: 'Train', text: 'Structured tracks with hands-on labs & projects.' },
  { title: 'Build', text: 'Portfolio projects & GitHub profiles that stand out.' },
  { title: 'Mock', text: 'Company-pattern mock interviews & coding tests.' },
  { title: 'Place', text: 'Interview readiness for product-company drives.' },
];

export const businessOptions = [
  { value: 'construction-pmc', label: 'Construction: Project Management Consultancy' },
  { value: 'ai-it', label: 'AI Solutions & IT Products & Services' },
  { value: 'training-placement', label: 'Training & Placement: for Engineering Colleges' },
  { value: 'healthcare-sms', label: 'Healthcare: Sridhar Medi Systems (MGPS / MOT / Instruments)' },
  { value: 'unsure', label: 'Not sure, route it for me' },
];
