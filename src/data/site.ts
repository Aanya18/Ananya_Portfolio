// All the text on the site lives here. Edit this file to update the content.

export const person = {
  name: 'Ananya Maheshwari',
  title: 'AI/ML & Software Engineer',
  intro: 'I build AI agents, computer vision tools, and the websites and dashboards people use them through.',
  description:
    'Ananya Maheshwari, AI/ML and software engineer in Jaipur. AI agents, computer vision, websites and automation.',
  email: 'maheshwariananya0818@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ananyamaheshwari0818/',
  github: 'https://github.com/Aanya18',
  resume: '/Ananya_Maheshwari_Resume.pdf',
};

export const about = {
  lead: 'I take a product from idea to launch: the AI, the backend and the screens people use.',
  text: 'So far that has meant WhatsApp automation for an online store, attendance marked by face, a camera that counts people, and a website for a robotics community. I started out in data analysis and robotics simulation.',
};

export const education = {
  dates: '2021 – 2025',
  degree: 'B.Tech in Computer Science and Engineering',
  place: 'BK Birla Institute of Engineering and Technology, Pilani',
  grade: 'CGPA 7.9 out of 10',
};

// `example` is [name, id of the product or project on the page].
export const services = [
  { icon: 'agent', name: 'AI agents', text: 'Assistants that search your files, use tools, and give answers you can check.', example: ['Digilekh', 'digilekh'] },
  { icon: 'vision', name: 'Computer vision', text: 'Software that finds objects, recognises faces and reads text in pictures and video.', example: ['LabelFort', 'labelfort'] },
  { icon: 'web', name: 'Web and automation', text: 'Websites, dashboards, and automation for customer messages and social posts.', example: ['Mumtaz Fashion', 'mumtaz'] },
] as const;

export const work = [
  {
    dates: 'Jan 2025 – Present',
    role: 'Software Development Engineer',
    place: 'Predusk Technology',
    summary: 'Working on the AI and the software of two live products, Digilekh and LabelFort.',
    points: [
      'Build AI agents in LangGraph that call tools and answer with sources',
      'Write FastAPI services, with Celery and RabbitMQ handling the heavy jobs',
      'Serve the models behind chat, text reading and image labelling',
    ],
    tags: ['FastAPI', 'Celery', 'RabbitMQ', 'LangGraph', 'vLLM', 'PostgreSQL', 'Redis'],
  },
  {
    dates: 'Jun 2024 – Dec 2024',
    role: 'Research and Development Intern',
    place: 'Ungsung Engineers and Consultants',
    summary: 'Built reusable Python modules and robotics simulations.',
    points: [
      'Covered movement, sensor handling, control flow, and motor and sensor integration',
      'Wrote tutorials and sample programs for learning robotics through simulation',
    ],
    tags: ['Python'],
  },
  {
    dates: 'Apr 2024 – Jun 2024',
    role: 'Data Analyst Intern',
    place: 'SBI Funds Management',
    summary: 'Cleaned and analysed large mutual-fund datasets for reporting.',
    points: [
      'Explored the data for trends, performance patterns and risk indicators',
      'Designed Excel dashboards for decision-making',
    ],
    tags: ['Python', 'SQL', 'Excel'],
  },
];

export const products = [
  {
    name: 'Digilekh',
    demo: 'ask' as const,
    site: ['https://digilekh.predusk.ai/login', 'Open Digilekh (login needed)'],
    what: 'Document intelligence platform',
    summary: 'Teams upload files and recordings, ask questions in plain language, and get answers that show their source.',
    stats: [
      ['50+', 'PDF uploads processed'],
    ],
    points: [
      'Designed and built an AI processing feature end to end, from the model service to the live app, with accuracy validated by QA',
      'Built the pipeline from upload and OCR to a searchable index',
      'Built the agent that finds the right passages and answers from them',
      'Built key-detail extraction, summaries and audit checks',
      'Helped host Gemma on our own GPUs with vLLM, and integrated the Mistral API',
    ],
    tags: ['LangGraph', 'RAG', 'Tool-calling agents', 'vLLM', 'Gemma', 'Mistral', 'FastAPI', 'Celery', 'RabbitMQ', 'Qdrant', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'LabelFort',
    demo: 'label' as const,
    site: ['https://www.labelfort.ai/', 'Visit labelfort.ai'],
    what: 'Audit-ready data annotation platform',
    summary: 'AI makes the first labels on images, video and text, then trained reviewers check them.',
    stats: [
      ['6', 'AI-assisted tasks'],
      ['9', 'annotation tools'],
    ],
    points: [
      'Connected AI models for labelling from prompts, OCR, captions, visual Q&A, transcription and CSV Q&A',
      'Deployed YOLO as a service that draws bounding boxes and exports training-ready datasets',
      'Benchmarked InternVL and Moondream, including on handwriting',
    ],
    tags: ['YOLO', 'OpenCV', 'Moondream', 'InternVL', 'Hugging Face', 'PaddleOCR', 'DocTR', 'EasyOCR', 'Tesseract'],
  },
];

// `screens: 'NAME'` shows src/assets/projects/NAME-laptop.webp and NAME-phone.webp inside a laptop and a phone (the phone is optional).
// A project without `screens` gets a smaller, text-only card.
export const projects = [
  {
    name: 'Mumtaz Fashion: Online Store and AI Automation',
    screens: 'mumtaz',
    summary:
      'A live Shopify store in Saudi Arabia that sells sunglasses, leather wallets, belts and bags. I work on both the website and its AI automation, and the work is ongoing.',
    points: [
      'WhatsApp automation for customer messages and order details',
      'CRM tools for the store',
      'Regular social media posts created with AI',
      'AI-generated voice',
      'Built on the Claude and OpenAI APIs, and deployed on Cloudflare',
    ],
    tags: ['TypeScript', 'Cloudflare', 'Claude API', 'OpenAI API', 'WhatsApp', 'Shopify'],
    code: '',
    site: 'https://mumtazfashion.com/en',
  },
  {
    name: 'Robostaan: Robotics Learning Website',
    screens: 'robostaan',
    summary:
      'A live website for a robotics education community, with blogs, courses, projects and events. I built the whole website.',
    points: [
      'Pages for blogs, courses, projects, events and a photo gallery',
      'Sign-up and login, with personal pages for each user’s blogs, courses and projects',
      'Admin area, course enrolment, and likes and comments on blogs',
      'Newsletter sign-up and a contact page',
    ],
    tags: ['React', 'Supabase', 'Cloudinary', 'Netlify'],
    code: '',
    site: 'https://robostaan.in',
  },
  {
    name: 'Procurement Tracking Dashboard',
    screens: 'procurement',
    summary:
      'A web app where a procurement team tracks purchase orders, invoices, payments and despatch in one place.',
    points: [
      'Wrote most of the frontend and backend, working in a small team',
      'Dashboard with key figures, charts, filters and overdue orders',
      'Excel import with a preview step, plus CSV, Excel and PDF export',
      'Secure login, user roles and an audit log of changes',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
    code: '',
    site: '',
  },
  {
    name: 'Student Attendance Management System',
    screens: 'attendance',
    summary:
      'A full-stack platform that marks attendance by recognising faces and syncs the records to Google Sheets.',
    points: ['Automatic attendance from face embeddings', 'Separate access for admins, faculty and students', 'Attendance syncs to Google Sheets automatically'],
    tags: ['Python', 'Flask', 'InsightFace', 'OpenCV', 'Google Sheets API'],
    code: 'https://github.com/Aanya18/Attendance-Management-system',
    site: '',
  },
  {
    name: 'Real-Time People Counting and Object Tracking',
    screens: 'people-counting',
    summary: 'Detects and tracks people in live video, counts them, and shows the numbers on a dashboard.',
    points: ['Tracks each person across frames', 'Counts entries and exits', 'Works with video files and webcams'],
    tags: ['Python', 'YOLO', 'OpenCV', 'FastAPI', 'React'],
    code: 'https://github.com/Aanya18/People-Counting_System',
    site: '',
  },
  {
    name: 'Zomato Restaurant Data Analysis',
    summary: 'An end-to-end analysis of restaurant data to find dining trends and customer preferences.',
    points: ['Cleaned and explored the dataset', 'Charted dining trends', 'Turned findings into recommendations'],
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    code: '',
    site: '',
  },
];

export const skills = [
  ['Languages and data', ['Python', 'TypeScript', 'SQL', 'Pandas', 'Matplotlib', 'Seaborn']],
  ['Generative AI', ['RAG', 'LangGraph', 'Tool-calling agents', 'vLLM', 'Gemma', 'Mistral', 'Claude API', 'OpenAI API']],
  ['Machine learning', ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face']],
  ['Vision and OCR', ['YOLO', 'OpenCV', 'Moondream', 'InternVL', 'PaddleOCR', 'DocTR', 'EasyOCR', 'Tesseract']],
  ['Backend', ['FastAPI', 'Flask', 'Celery', 'RabbitMQ', 'SQLAlchemy']],
  ['Databases', ['PostgreSQL', 'MySQL', 'Supabase', 'Redis', 'Qdrant']],
  ['Tools', ['Docker', 'Cloudflare', 'Git', 'Playwright', 'Selenium']],
  ['Frontend basics', ['React', 'Next.js', 'HTML', 'CSS']],
] as [string, string[]][];
