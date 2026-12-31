export interface Project {
  slug: string;
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  impact: string[]; 
  category: string;
  tech: string[];
  status: 'live' | 'building' | 'completed';
  year: string;
  gradient: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'smk-digital-ecosystem',
    id: 'smk-digital-ecosystem',
    title: 'SMK Al Kaaffah Digital Ecosystem',
    description: 'A comprehensive digital platform for vocational school management, student data, and educational resources built from the ground up.',
    longDescription: 'Designed and developed a full-stack digital ecosystem for SMK Al Kaaffah — covering student information systems, learning resources, and administrative workflows. Reduced manual paperwork by 80% and improved teacher-student communication.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity'],
    liveUrl: 'https://smkalkaaffah.sch.id',
    githubUrl: 'https://github.com/smk-digital-ecosystem',
    overview: 'A comprehensive digital platform for vocational school management, student data, and educational resources built from the ground up.',
    problem: 'Manual paperwork and inefficient communication between teachers and students.',
    solution: 'A full-stack digital ecosystem that streamlines administrative tasks and improves communication.',
    impact: [
      'Reduced manual paperwork by 80%',
      'Improved teacher-student communication',
      'Enhanced data management and reporting'
    ],
    category: 'Education Technology',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity'],
    status: 'live',
    year: '2026',
    gradient: 'from-amber-900/40 via-stone-900/60 to-card',
    featured: true,
  },
  {
    slug: 'student-log-book',
    id: 'student-log-book',
    title: 'Student Wrong-Doing Log Book',
    description: 'A structured digital log system for tracking student behavior, interventions, and follow-up actions across vocational school grades.',
    longDescription: 'Replaced physical log books with a searchable, filterable digital system. Allows teachers to record incidents, assign follow-up tasks, and generate reports for parent communication.',
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://bukupelanggaransiswaak.freedev.app/login.php?i=1',
    githubUrl: 'https://github.com/student-log-book',
    overview: 'A structured digital log system for tracking student behavior, interventions, and follow-up actions across vocational school grades.',
    problem: 'Inefficient tracking and management of student behavior and interventions.',
    solution: 'A searchable, filterable digital system that streamlines the logging and reporting process.',
    impact: [
      'Improved tracking of student behavior',
      'Enhanced communication with parents',
      'Streamlined administrative tasks'
    ],
    category: 'Education Technology',
    status: 'completed',
    year: '2026',
    gradient: 'from-rose-900/30 via-stone-900/60 to-card',
    featured: true,
    tech: []
  },
 {
    slug: 'bkk-career-portal',
    id: 'bkk-career-portal',
    title: 'BKK Career & Recruitment Portal',
    description:
      'An integrated school-to-industry career platform connecting students and alumni with partner companies — featuring job postings, Google sign-in applications, a professional CV builder, and student interest tracking for counselors.',
    longDescription:
      'Built a full-featured career and recruitment portal for Bursa Kerja Khusus (BKK) that streamlines industry partnerships, enables direct job applications via Google OAuth, provides an in-app professional CV builder, and equips school counselors with survey-based student interest tracking.',
    category: 'Data & Career',
    tech: ['React', 'TypeScript', 'Chart.js', 'Supabase'],
    liveUrl: 'https://bkk.smkalkaaffah.sch.id',
    status: 'live',
    year: '2026',
    gradient: 'from-blue-900/30 via-stone-900/60 to-card',
    featured: true,
    techStack: ['React', 'TypeScript', 'Chart.js', 'Supabase'],
    overview:
      'A centralized digital career ecosystem for SMK Al Kaaffah Kepanjen (BKK) designed to bridge vocational students, alumni, school counselors (Guru BK), and partner companies in one seamless platform.',
    problem:
      'Job vacancies were previously shared informally via chat groups, making it hard to manage partner companies, track who applied where, help students build standardized CVs, and map student career interests systematically.',
    solution:
      'Developed a role-based portal where admins and industry partners can publish job openings, students and alumni can apply directly using Google authentication and build professional CVs in-app, and school counselors (Guru BK) can monitor student career preferences through structured surveys.',
    impact: [
      'Centralized partner company onboarding and job vacancy publishing in one verified portal.',
      'Simplified applications for students and alumni with one-click Google login and a built-in professional CV builder.',
      'Equipped Guru BK with survey-driven student interest tracking to support better career guidance and placement.'
    ]
  },
  {
    slug: 'cermofarm-durian-landing',
    id: 'cermofarm-durian-landing',
    title: 'Cermofarm — Premium Durian Farm',
    description:
      'A sleek digital storefront and agrotourism landing page for a premium durian farm in Malang — showcasing daily harvest stock, durian catalogs, and farm-visit reservations.',
    longDescription:
      'Designed and deployed a high-converting landing page for Cermofarm, a local Musang King durian orchard in Malang. Built to highlight tree-ripened harvest quality, display live daily stock updates, showcase the durian catalog, and streamline farm dining reservations and direct orders.',
    category: 'Landing Page & E-Commerce',
    tech: ['Next.js', 'Tailwind CSS', 'Cloudflare Workers'],
    liveUrl: 'https://cermofarm.fandyazis17.workers.dev/',
    status: 'live',
    year: '2026',
    gradient: 'from-emerald-950/60 via-stone-900/60 to-card',
    featured: true,
    techStack: ['Next.js', 'Tailwind CSS', 'Cloudflare Workers'],
    overview:
      'A bespoke web experience built for Cermofarm, a premium Musang King durian orchard located in the cool highlands of Malang. The site serves as both a digital catalog and a direct booking hub for durian lovers and agrotourism visitors.',
    problem:
      'Local orchard owners often rely solely on word-of-mouth or manual chat inquiries, making it hard to communicate daily harvest availability, showcase premium product value, and organize dine-in farm visit reservations efficiently.',
    solution:
      'Crafted a rich, appetite-appealing storefront featuring dark emerald aesthetics, clear navigation for daily harvests ("Panen Hari Ini"), a curated durian catalog, farm location details, and direct call-to-action buttons for stock checks and orchard reservations—deployed on Cloudflare Workers for fast edge loading.',
    impact: [
      'Elevated brand perception for a local agricultural business with a premium, mobile-ready digital presence.',
      'Streamlined customer discovery for daily harvest stock, catalog browsing, and farm-visit reservations.',
      'Delivered fast, reliable global performance via Cloudflare Workers edge deployment.'
    ]
  },
  {
    slug: 'progresif-solusindo',
    id: 'progresif-solusindo',
    title: 'Progresif Solusindo — CCTV & IT Solutions',
    description:
      'A service-focused business website for a trusted CCTV, access door, and IT solutions provider in Malang — featuring service catalogs, promo packages, and instant WhatsApp consultation.',
    longDescription:
      'Designing and building a high-converting digital storefront for Progresif Solusindo in Lowokwaru, Malang. Showcases security systems (CCTV, access door), hardware & software solutions, promotional packages, a project portfolio, and direct WhatsApp booking to capture local residential and business leads.',
    category: 'Business & IT Services',
    tech: ['Next.js', 'Tailwind CSS', 'Cloudflare Workers'],
    liveUrl: 'https://progresifsolusindo.fandyazis17.workers.dev/',
    status: 'building',
    year: '2026',
    gradient: 'from-sky-950/60 via-slate-900/60 to-card',
    featured: true,
    techStack: ['Next.js', 'Tailwind CSS', 'Cloudflare Workers'],
    overview:
      'A modern company profile and lead-generation website for Progresif Solusindo, a Lowokwaru, Malang-based provider of CCTV installation, access door systems, maintenance, and IT hardware/software solutions for homes, offices, and businesses.',
    problem:
      'Local security and IT service providers often struggle to build immediate trust online, clearly present service packages and pricing, and convert visitors into inquiries without friction.',
    solution:
      'Built a trust-first landing page highlighting verified 5.0 Google Reviews, official warranty guarantees, transparent promo packages ("Paket Promo"), a dedicated portfolio section, and prominent one-click WhatsApp consultation buttons—deployed on Cloudflare Workers for fast edge performance.',
    impact: [
      'Currently in active development with core hero, trust indicators, navigation, and WhatsApp consultation flows completed.',
      'Structured to boost local lead conversion with clear starting prices, promo highlights, and strong social proof.',
      'Engineered for fast, reliable edge delivery on Cloudflare Workers.'
    ]
  },
  {
    slug: 'digital-learning-resources',
    id: 'digital-learning-resources',
    title: 'Digital Learning Resources',
    description: 'A curated library of interactive learning materials, video lessons, and assessments for vocational networking and IT curriculum.',
    longDescription: 'Developed a structured content system with multimedia resources aligned to national competency standards. Includes interactive quizzes, video modules, and downloadable materials for 300+ internship students.',
    category: 'Instructional Design',
    tech: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
    status: 'building',
    year: '2024',
    gradient: 'from-emerald-900/30 via-stone-900/60 to-card',
    featured: false,
    techStack: [],
    overview: "",
    problem: "",
    solution: "",
    impact: []
  },
];