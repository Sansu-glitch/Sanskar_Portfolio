/** Central portfolio data — customized for Sanskar Singh. Keep claims aligned with his resume. */
export type Palette = { from: string; via: string; to: string; accent: string };
export const profile = {
  fullName: 'Sanskar Singh', displayName: 'Sanskar Singh', firstName: 'SANSKAR', seriesTag: 'THE SERIES',
  originalLabel: 'A SANSKAR ORIGINAL', role: 'Software Developer · AI & Automation',
  tagline: ['Software Developer', 'Computer Vision', 'Python & Java'],
  intro: 'Computer Science & Engineering (IoT) undergraduate at NIET who builds practical computer-vision and automation systems with Python, Flask, and APIs. Interested in software development and backend engineering.',
  location: 'Greater Noida, Uttar Pradesh, India', email: 'sanskarsingh4027@gmail.com',
  links: { linkedin: 'https://www.linkedin.com/in/sanskar-singh-7ba524273/', github: 'https://github.com/Sansu-glitch' },
  resumePdf: '/assets/Sanskar_Singh_Resume.pdf',
portrait: {
  src: '/assets/sansu.png',
  alt: 'Professional portrait of Sanskar Singh'
},
  interests: ['Generative AI', 'Computer Vision', 'Backend Development', 'IoT & Automation'],
};
export const education = [{ school: 'Noida Institute of Engineering & Technology (NIET)', place: 'Greater Noida, Uttar Pradesh', degree: 'B.Tech — Computer Science & Engineering (IoT)', period: '2023 – 2026', score: 'CGPA 7.72 / 10' }];
export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];
export type Metric = { value: string; label: string };
export type Project = { id: string; title: string; year: string; genre: string; logline: string; stack: string[]; build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants' };
export const projects: Project[] = [
 { id:'drishti-ai', title:'Drishti — AI Visual Assistance', year:'2026', genre:'AI • Computer Vision • Accessibility', logline:'A visual assistance app that turns camera scenes and printed text into spoken guidance for users with visual impairments.', stack:['Python','Flask','YOLOv8','EasyOCR','BLIP','Whisper','Gemini Vision','gTTS'], build:['Built a Flask application combining object detection, OCR, image captioning and speech input to support visual assistance.','Added spatial cues such as left, right and center, plus distance estimates for directional guidance.','Integrated Hindi and English voice commands, Gemini Vision scene understanding, and a demo mode for offline walkthroughs.','Configured deployment on Render with GitHub-triggered updates and a lazy-loaded Whisper model.'], features:['YOLOv8 object detection','EasyOCR text reading','BLIP image captioning','Whisper speech input','Hindi and English voice commands','Spatial guidance and demo mode'], metrics:[{value:'4 models',label:'vision and speech pipeline'},{value:'2 languages',label:'voice command support'},{value:'Live',label:'Render deployment'}], github:'https://github.com/Sansu-glitch/drishti-vision-assistant', palette:{from:'#071a22',via:'#0b5962',to:'#060b10',accent:'#4ce1d2'}, motif:'shield' },
 { id:'appointment-bot', title:'Appointment Scheduling Bot', year:'2026', genre:'Automation • Telegram • Workflow', logline:'A chat-first appointment scheduling workflow built with the Telegram Bot API and n8n.', stack:['Telegram Bot API','n8n','REST APIs','Workflow Automation'], build:['Built a Telegram bot for scheduling interactions through a familiar chat interface.','Orchestrated booking, rescheduling and cancellation workflows in n8n.','Connected third-party APIs to process requests with minimal manual intervention.'], features:['Book appointments in chat','Reschedule existing bookings','Cancel appointments','n8n workflow orchestration','Third-party API integration'], metrics:[{value:'3 actions',label:'booking, rescheduling, cancellation'},{value:'Chat-first',label:'Telegram interface'},{value:'Automated',label:'workflow execution'}], palette:{from:'#061a12',via:'#146341',to:'#060b09',accent:'#5de5a4'}, motif:'flow' },
 { id:'php-crm', title:'Customer Relationship Management', year:'2025', genre:'Web Development • PHP • Database', logline:'A CRM web application for maintaining customer records and interaction history with a PHP and MySQL backend.', stack:['PHP','MySQL','HTML','CSS','JavaScript','XAMPP'], build:['Developed a CRM to organize customer records and interaction history.','Implemented backend functionality in PHP with MySQL persistence.','Used normalized tables for customer data and improved retrieval with SQL query optimization.'], features:['Customer record management','Interaction history','PHP backend','MySQL relational database','Normalized database tables'], metrics:[{value:'PHP',label:'server-side logic'},{value:'MySQL',label:'relational storage'},{value:'CRUD',label:'customer record workflows'}], palette:{from:'#1a0d02',via:'#7a4310',to:'#0a0806',accent:'#ffbd62'}, motif:'tenants' },
];
export type Achievement = { id:string; title:string; org:string; detail:string; laurel:string; link?:string };
export const achievements: Achievement[] = [
 {id:'drishti',title:'Drishti AI',org:'Accessibility Project',detail:'Combined computer vision, OCR, image captioning and speech models in a practical visual assistance workflow.',laurel:'Project Highlight'},
 {id:'automation',title:'Workflow Builder',org:'Telegram + n8n',detail:'Connected chat-based appointment actions with automated workflows and third-party APIs.',laurel:'Automation'},
 {id:'database',title:'Database Developer',org:'PHP + MySQL CRM',detail:'Built customer data workflows using relational tables and SQL query optimization.',laurel:'Web Development'},
];
export type Certification = { issuer:string; name:string; link:string };
export const certifications: Certification[] = [
 {issuer:'Oracle',name:'Oracle Database Certification',link:'https://www.oracle.com/education/'},
 {issuer:'Infosys Springboard',name:'IoT ARM Training',link:'https://infyspringboard.onwingspan.com/'},
 {issuer:'Infosys Springboard',name:'Linux Training',link:'https://infyspringboard.onwingspan.com/'},
];
export type Skill = { name:string; mono:string; note?:string };
export type SkillCategory = { id:string; title:string; subtitle:string; skills:Skill[] };
export const skillCategories: SkillCategory[] = [
 {id:'languages',title:'Languages',subtitle:'Programming and scripting',skills:[{name:'Python',mono:'Py',note:'Project use'},{name:'Java',mono:'Jv'},{name:'SQL',mono:'Sq'},{name:'PHP',mono:'Ph'}]},
 {id:'ai',title:'AI & Computer Vision',subtitle:'Models and applied AI',skills:[{name:'YOLOv8',mono:'Y8'},{name:'EasyOCR',mono:'Oc'},{name:'BLIP',mono:'Bl'},{name:'Whisper',mono:'Wh'},{name:'Gemini Vision',mono:'Gv'},{name:'OpenCV',mono:'Cv'}]},
 {id:'web',title:'Web & Backend',subtitle:'Building useful applications',skills:[{name:'Flask',mono:'Fl'},{name:'HTML',mono:'Ht'},{name:'CSS',mono:'Cs'},{name:'REST APIs',mono:'Ap'}]},
 {id:'data',title:'Databases',subtitle:'Structured data and persistence',skills:[{name:'MySQL',mono:'My'},{name:'MongoDB',mono:'Mg'}]},
 {id:'tools',title:'Tools & Platforms',subtitle:'Development and deployment',skills:[{name:'Git / GitHub',mono:'Gt'},{name:'VS Code',mono:'Vs'},{name:'Linux',mono:'Lx'},{name:'Render',mono:'Re'},{name:'n8n',mono:'n8'},{name:'Ngrok',mono:'Ng'},{name:'XAMPP',mono:'Xa'}]},
 {id:'fundamentals',title:'CS Fundamentals',subtitle:'Core engineering foundations',skills:[{name:'DSA',mono:'Ds'},{name:'DBMS',mono:'Db'},{name:'Operating Systems',mono:'Os'},{name:'OOP',mono:'Oo'}]},
];
export const skillEvidence: Record<string,string[]> = { Python:['Drishti visual assistance','Telegram + n8n automation'], Java:['Technical skills'], SQL:['PHP/MySQL CRM'], PHP:['Customer Relationship Management'], Flask:['Drishti visual assistance'], YOLOv8:['Drishti visual assistance'], EasyOCR:['Drishti visual assistance'], BLIP:['Drishti visual assistance'], Whisper:['Drishti visual assistance'], 'Gemini Vision':['Drishti visual assistance'], MySQL:['Customer Relationship Management'], 'Git / GitHub':['Project repositories'], Linux:['Infosys Springboard Linux Training'], 'REST APIs':['Drishti and automation integrations'], n8n:['Appointment Scheduling Bot'] };
export type Episode = { code:string; title:string; description:string; tags:string[]; runtime:string; palette:Palette };
export type Season = { number:number; title:string; period:string; synopsis:string; episodes:Episode[] };
const crimson:Palette={from:'#24060b',via:'#6e0d1d',to:'#09070a',accent:'#ff3d5a'};
const amber:Palette={from:'#1c1003',via:'#6b3c06',to:'#0a0806',accent:'#ffb547'};
const ocean:Palette={from:'#04121f',via:'#0f4c6e',to:'#05080d',accent:'#4cc9ff'};
const violet:Palette={from:'#120822',via:'#3d1a6e',to:'#07060c',accent:'#b98bff'};
const jade:Palette={from:'#03150f',via:'#0d5a40',to:'#050a08',accent:'#46e3a8'};
export const seasons:Season[]=[
 {number:1,title:'The Foundation',period:'2023 – Present',synopsis:'Studying Computer Science & Engineering with an Internet of Things specialization at NIET.',episodes:[{code:'S01 E01',title:'The Engineer',description:'B.Tech in Computer Science & Engineering (IoT) at NIET, Greater Noida, with a CGPA of 7.72/10.',tags:['B.Tech','CSE','IoT','CGPA 7.72'],runtime:'2023 – 2026',palette:violet}]},
 {number:2,title:'Building with AI',period:'2025 – 2026',synopsis:'Applying computer vision and speech models to accessibility-focused software.',episodes:[{code:'S02 E01',title:'Drishti',description:'A Flask-based visual assistance system combining YOLOv8, EasyOCR, BLIP, Whisper and Gemini Vision.',tags:['Python','Flask','Computer Vision'],runtime:'Project',palette:crimson},{code:'S02 E02',title:'Voice & Vision',description:'Added Hindi and English voice commands, spatial cues, spoken feedback and a demo mode.',tags:['Whisper','gTTS','Accessibility'],runtime:'Project feature',palette:jade}]},
 {number:3,title:'Automate the Workflow',period:'2025 – 2026',synopsis:'Connecting chat interfaces, workflow automation and data-backed web applications.',episodes:[{code:'S03 E01',title:'The Scheduler',description:'Telegram bot and n8n workflows for appointment booking, rescheduling and cancellation.',tags:['Telegram','n8n','APIs'],runtime:'Project',palette:ocean},{code:'S03 E02',title:'The CRM',description:'PHP and MySQL customer relationship management with normalized data tables and SQL optimization.',tags:['PHP','MySQL','SQL'],runtime:'Project',palette:amber}]},
 {number:4,title:'The Next Chapter',period:'Now streaming',synopsis:'Continuing to grow in software development, backend engineering, AI and automation.',episodes:[{code:'S04 E01',title:'Build. Test. Improve.',description:'Focused on practical software, reliable APIs, database fundamentals and accessible AI applications.',tags:['Backend','GenAI','IoT'],runtime:'In progress',palette:violet}]},
];
export type TopPick={label:string;title:string;detail:string;palette:Palette};
export const topPicks:TopPick[]=[
 {label:'Featured project',title:'Drishti AI',detail:'Computer vision • speech • accessibility',palette:crimson},
 {label:'Automation',title:'Appointment Bot',detail:'Telegram + n8n workflows',palette:jade},
 {label:'Web application',title:'PHP / MySQL CRM',detail:'Customer data and interaction history',palette:amber},
 {label:'Core language',title:'Python',detail:'Computer vision and automation projects',palette:ocean},
 {label:'Education',title:'CSE · IoT',detail:'NIET • CGPA 7.72 / 10',palette:violet},
 {label:'Certification',title:'Oracle Database',detail:'Oracle certification',palette:jade},
 {label:'Tools',title:'GitHub',detail:'Project repositories and version control',palette:ocean},
 {label:'Current direction',title:'Backend & AI',detail:'Building useful software systems',palette:crimson},
];
export type IntroSlide={kicker:string;title:string;lines:string[];chips?:string[]};
export const introSlides:IntroSlide[]=[
 {kicker:'Education',title:'B.Tech · CSE (IoT)',lines:['Noida Institute of Engineering & Technology, Greater Noida','CGPA 7.72 / 10'],chips:['Computer Science','IoT']},
 {kicker:'AI project',title:'Drishti sees. Drishti speaks.',lines:['YOLOv8 detection · EasyOCR text reading · BLIP captioning','Whisper speech input · Gemini Vision scene understanding'],chips:['Python','Flask','Computer Vision']},
 {kicker:'Automation',title:'Less manual work.',lines:['Telegram Bot API with n8n workflows','Appointment booking, rescheduling and cancellation'],chips:['Telegram','n8n','APIs']},
 {kicker:'Web development',title:'Customer data, organized.',lines:['PHP and MySQL CRM','Normalized tables and SQL query optimization'],chips:['PHP','MySQL','SQL']},
 {kicker:'Certified',title:'Learning in practice.',lines:['Oracle Database Certification','IoT ARM Training · Linux Training — Infosys Springboard'],chips:['Database','IoT','Linux']},
];
export type ProfileId='sanskar'|'recruiter'|'developer'|'creative';
export type SectionId='about'|'journey'|'originals'|'picks'|'skills'|'moments'|'story';
export const viewerProfiles:{id:ProfileId;name:string;blurb:string;color:string;order:SectionId[]}[]=[
 {id:'sanskar',name:'Sanskar',blurb:'The full series, in order',color:'#e5132b',order:['about','journey','originals','picks','skills','moments','story']},
 {id:'recruiter',name:'Recruiter',blurb:'Resume, skills & projects first',color:'#4cc9ff',order:['story','skills','originals','moments','about','journey','picks']},
 {id:'developer',name:'Developer',blurb:'Projects, stack & GitHub first',color:'#46e3a8',order:['originals','skills','journey','moments','about','picks','story']},
 {id:'creative',name:'Explorer',blurb:'The story arc & highlights first',color:'#ffb547',order:['journey','picks','originals','moments','about','skills','story']},
];
export const sectionMeta:Record<SectionId,{nav:string;card:string;meta:string;palette:Palette}>={
 about:{nav:'About',card:'About Me',meta:'The Pilot • Education & focus',palette:violet},
 journey:{nav:'Journey',card:'My Journey',meta:`${seasons.length} Seasons • ${seasons.reduce((n,s)=>n+s.episodes.length,0)} Episodes`,palette:amber},
 originals:{nav:'Originals',card:'My Projects',meta:`${projects.length} Originals • Projects`,palette:crimson},
 picks:{nav:'Top Picks',card:'Top Picks',meta:'Selected projects & skills',palette:jade},
 skills:{nav:'Skills',card:'My Skills',meta:`${skillCategories.length} Categories`,palette:ocean},
 moments:{nav:'Moments',card:'Highlights',meta:`${achievements.length} Highlights • ${certifications.length} Certifications`,palette:crimson},
 story:{nav:'Resume',card:'The Full Story',meta:'Resume • View & download',palette:violet},
};
