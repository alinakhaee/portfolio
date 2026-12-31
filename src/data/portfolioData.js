/**
 * Single source of truth for portfolio content.
 * Edit this file to revise work experience, education, the skills radar,
 * and the CV download.
 *
 * Timeline dates use YYYY-MM. Radar `level` values are percentages (0-100).
 * Each experience `id` links the timeline bar to the matching list item.
 */

export const cvDownload = {
  href: '/CV.pdf',
  filename: 'Ali_Nakhaeisharif_CV.pdf',
};

export function getCurrentYearMonth() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${now.getFullYear()}-${month}`;
}

const currentYearMonth = getCurrentYearMonth();

export const timelineRange = {
  start: '2018-07',
  end: currentYearMonth,
};

export const timelineCheckpoints = [
  {
    id: 'moved-to-canada',
    date: '2023-08',
    label: 'Migrated to Canada',
    detail: 'August 2023',
  },
];

export const experiences = [
  {
    id: 'prompta-ai',
    type: 'work',
    role: 'Full-stack Software Engineer',
    featured: true,
    current: true,
    title: 'Full-stack Software Engineer at Prompta AI',
    description: 'Owned the platform architecture across backend, frontend, RAG, and cloud, reporting to the CEO and product manager, and led engineers across the platform.',
    languages: ['RAG', 'Qdrant', 'LLM Evaluation', 'WorkOS', 'Microsoft Entra', 'GCP', 'Cloud Armor', 'SSO'],
    details1: 'Full-stack Software Engineer at Prompta AI, owning architecture across backend, frontend, RAG, and cloud.',
    details2: '- Owned the platform\'s architecture across backend, frontend, RAG, and cloud, reporting to the CEO and product manager, and led engineers across the platform.'
      + '\n- Automated a manual consulting process for a **4,000+** employee client, cutting days of work (split surveys, manual merging and hand-built reports) to under **1 hour**, from survey creation to AI-enhanced report generation.'
      + '\n- Cut the most-used feature\'s (AI assistant) response start time from **5+ minutes** to under **10 seconds** by moving to a vector database (**Qdrant**), then evolved it into an agentic system with its first evaluations, raising flawless answers (correct in 3 of 3 runs) from **48%** to **62%**, with a **78%** average LLM-as-a-judge rubric score.'
      + '\n- Led an applied AI project through the **Vector Institute** program, introducing a new LLM-based change measurement metric that improved the flawless answer rate (correct in 3 of 3 runs) by **38%** in a controlled test.'
      + '\n- Consolidated **3** codebases and **5** databases into one backend, frontend, and database with test and production environments; with removal of Redis instances and other cleanup, cut monthly GCP spend by **45%** ($1,240 to $680).'
      + '\n- Led security work for a strict enterprise audit in under **2 months** (SSO via WorkOS and Microsoft Entra), advancing the contract; added Cloud Armor, blocking **98 to 99%** of 400 to 700 daily junk requests.',
    duration: '2025 to Present',
    timeline: {
      color: 'bg-violet-500',
      start: '2025-09',
      end: currentYearMonth,
    },
  },
  {
    id: 'meallens-ai',
    type: 'work',
    role: 'Full-stack Developer',
    title: 'Full-stack Developer at MealLens AI',
    description: 'Three-month co-op building a meal suggester with Python, Django, AWS, React Native, and the OpenAI API.',
    languages: ['Python', 'Django', 'AWS', 'React Native', 'Expo', 'OpenAI API', 'EC2', 'RDS', 'S3'],
    details1: 'MealLens AI is a meal suggester that recommends dishes by category, including cuisine, diet, and dietary restrictions. I joined for a three-month co-op through the MealLens CEO, who was connected with University of Windsor graduate studies. I built the product stack across data, API, mobile, and cloud. When the contract ended, the team offered an extension; I left to join Prompta AI.',
    details2: '- Generated the initial meal dataset with **OpenAI** LLMs and grew it past **10,000** entries, a large starting set for the product at that time, while keeping the full generation cost below **$70**.'
      + '\n- Built the full **REST API** in **Python** and **Django**, and connected the **React Native** Expo app to it.'
      + '\n- Deployed the service, database, and files on **AWS EC2**, **RDS**, and **S3**, and kept the monthly AWS cost below **$20** on average.',
    duration: 'May 2025 - Aug 2025 (3 months)',
    timeline: {
      color: 'bg-red-400',
      start: '2025-05',
      end: '2025-08',
    },
  },
  {
    id: 'neshan-maps',
    type: 'work',
    role: 'Back End Software Engineer',
    featured: true,
    title: 'Back End Software Engineer at Neshan Maps & Navigator',
    description: 'Back-end engineer on a maps platform used by over 10 million users, focused on real-time traffic processing, routing models, and production reliability.',
    languages: ['Java', 'RabbitMQ', 'Rust', 'Kubernetes', 'Prometheus', 'Grafana', 'Zabbix', 'XGBoost'],
    details1: 'Back End Software Engineer at Neshan Maps & Navigator, working on real-time data processing for a maps platform used by over 10 million users. From September 2023 to February 2025, I continued working in this role remotely from Canada.',
    details2: '- Served as the main point of contact and first incident responder for a 5-person Traffic team, and mentored its junior developer to handle incidents too.'
      + '\n- Cut traffic calculation time by **70%** during rush hours (**5 minutes** to **90 seconds**) by optimizing sliding window database queries, in a Java and RabbitMQ pipeline handling up to **800,000** location insertion events per minute.'
      + '\n- Rolled out the data team\'s zone-specific traffic model through a gradual A/B release, cutting arrival time (ETA) overestimates by **12%** on average in smaller cities.'
      + '\n- Designed a point-in-polygon spatial index in **Rust** to filter noisy locations near country borders for the network graph expansion, with **0** missed points and only milliseconds of added latency.'
      + '\n- Productionized the data team\'s models, including a fuel-efficient routing feature (**3,000** requests per second) and an XGBoost departure time predictor, in addition to supplying the data used to train and refine them.'
      + '\n- Worked with SRE on Kubernetes scaling, retries, and backups with no data loss in infra failures, and set up Prometheus, Grafana, and Zabbix monitoring to support **~100%** uptime.',
    duration: '2021 to 2025',
    timeline: {
      color: 'bg-amber-400',
      start: '2021-08',
      end: '2025-02',
    },
  },
  {
    id: 'smart-construction',
    type: 'work',
    role: 'Junior React Native Developer',
    title: 'Junior React Native Developer at Smart Construction Group',
    description: 'In Smart Construction Group, our project was to develop a system to improve communication between workers in a construction project.',
    languages: ['React Native', 'Expo', 'React', 'Mobile Development'],
    details1: 'Smart Construction Group, founded by an associate professor at Ferdowsi University of Mashhad, is a company that develops easy-to-use and useful software for a more convenient tracking of the construction projects.',
    details2: '- Was the main **React Native** developer on the app used by construction workers to submit daily progress, and built any assigned screens the other two members did not finish.\n- Implemented user-friendly components to enhance usability, getting over **90%** satisfaction from the users (construction workers).\n- Programmed +50 React Native components, reused in the React.js website to solidify the front-end system.',
    duration: 'Mar 2021 - Oct 2021 (8 months)',
    timeline: {
      color: 'bg-pink-300',
      start: '2021-03',
      end: '2021-10',
    },
  },
  {
    id: 'part-software',
    type: 'work',
    role: 'Back-end Intern',
    title: 'Back-end Intern at Part Software Group',
    description: 'In a selective internship program, I simulated an X (Twitter) REST API using Node.js, Express, and PostgreSQL.',
    languages: ['Nodejs', 'Express', 'PostgreSQL', 'Back-end Development', 'REST API'],
    details1: 'In a Back-end Development Internship program hosted by Part Software Group, I passed a comprehensive interview and was selected to be one of the 10 interns among 100+ student applicants.',
    details2: '- Utilized **Node.js**, **Express**, and **PostgreSQL** to build a social media REST API similar to X (Twitter).',
    duration: 'Apr 2020 - Aug 2020 (4 months)',
    timeline: {
      color: 'bg-purple-300',
      start: '2020-04',
      end: '2020-08',
    },
  },
  {
    id: 'msc-windsor',
    type: 'education',
    role: 'MSc in Computer Science',
    title: 'MSc in Computer Science (+1 publication)',
    description: 'University of Windsor. GPA 90.33/100. Computational geometry research with a CCCG 2025 publication.',
    languages: [],
    details1: 'MSc in Computer Science at the University of Windsor. GPA **90.33/100**, which is **3.61/4.0**. My supervisor was **Dr. Ahmad Biniaz**, and my research was in computational geometry.',
    details2: '- Published **Guarding Polygons With Mutually Visible π-Guards** at **CCCG 2025** (37th Canadian Conference on Computational Geometry), with Arash Ahadi, Ahmad Biniaz, and Mohammad Hashemi. Pages 100–106.\n- [DBLP paper record](https://dblp.org/rec/conf/cccg/AhadiBHN25.html)\n- [DBLP author page](https://dblp.org/pid/425/3593.html)\n- [Paper PDF](https://cccg-wads-2025.eecs.yorku.ca/cccg-papers/4A1.pdf)\n- [CCCG 2025 proceedings](https://cccg.ca/proceedings/2025/CCCG2025-Proceedings.pdf)\n- [Google Scholar search](https://scholar.google.com/scholar?q=Guarding+Polygons+With+Mutually+Visible+%CF%80-Guards)\n- [MSc thesis at Scholarship at UWindsor](https://hdl.handle.net/20.500.14776/12259)\n- [Supervisor: Dr. Ahmad Biniaz](https://www.uwindsor.ca/science/computerscience/1151/dr-ahmad-biniaz)',
    duration: '2023 to 2025',
    timeline: {
      color: 'bg-emerald-300',
      start: '2023-09',
      end: '2025-05',
    },
  },
  {
    id: 'bsc-ferdowsi',
    type: 'education',
    role: 'BSc in Computer Engineering',
    title: 'BSc in Computer Engineering',
    description: 'Ferdowsi University of Mashhad. GPA 91.5/100.',
    languages: [],
    details1: 'BSc in Computer Engineering at Ferdowsi University of Mashhad. GPA **91.5/100**, which is **3.66/4.0**.',
    details2: '',
    duration: '2018 to 2023',
    timeline: {
      color: 'bg-sky-300',
      start: '2018-09',
      end: '2023-03',
    },
  },
];

export const timelineIntervals = experiences
  .filter((item) => item.timeline)
  .map((item) => ({
    id: item.id,
    title: item.title,
    role: item.role || item.title,
    duration: item.duration,
    color: item.timeline.color,
    start: item.timeline.start,
    end: item.current ? currentYearMonth : item.timeline.end,
    type: item.type,
    featured: Boolean(item.featured),
    current: Boolean(item.current),
  }));

export const skillsData = [
  { skill: 'Python', skillMobile: 'Python', level: 95 },
  { skill: 'Java', skillMobile: 'Java', level: 100 },
  { skill: 'JavaScript', skillMobile: 'JS', level: 90 },
  { skill: 'Rust', skillMobile: 'Rust', level: 80 },
  { skill: 'Django', skillMobile: 'Django', level: 95 },
  { skill: 'Spring Boot', skillMobile: 'Spring', level: 100 },
  { skill: 'React.js', skillMobile: 'React', level: 90 },
  { skill: 'React Native', skillMobile: 'RN', level: 90 },
  { skill: 'RAG & LLMs', skillMobile: 'RAG', level: 90 },
  { skill: 'PostgreSQL', skillMobile: 'SQL', level: 95 },
  { skill: 'GCP', skillMobile: 'GCP', level: 100 },
  { skill: 'Kubernetes', skillMobile: 'K8s', level: 75 },
];

export const radarHoverNote =
  'My current stack now is Python, Django, React.js, RAG and evaluation, and GCP. I used to work professionally over 3 years with Java and Spring Boot and Docker and Kubernetes. PostgreSQL has always been my main DB.';
