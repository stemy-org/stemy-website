// All site content lives here so it can be updated without touching layout code.

const MEDIA = 'https://static.wixstatic.com/media/'

// Photos and PDFs copied into the project by the "Save photos from Wix" GitHub workflow
// (scripts/save-media.mjs). Anything not saved yet still loads from the old Wix library.
const SAVED = import.meta.glob('./assets/{media,files}/*', { eager: true, query: '?url', import: 'default' })
const saved = (folder, name) => SAVED[`./assets/${folder}/${name}`]
export const localName = (id) => {
  const ext = id.split('.').pop().toLowerCase().replace('jpeg', 'jpg')
  return `${id.split('~')[0]}.${ext}`
}

/** Image from the STEMY media library: the saved copy if there is one, else resized from Wix. */
export const img = (id, w = 900) => saved('media', localName(id)) ||
  `${MEDIA}${id}/v1/fit/w_${w},h_${w},q_85,enc_auto/${id.split('~')[0]}.jpg`
export const fill = (id, w, h) => saved('media', localName(id)) ||
  `${MEDIA}${id}/v1/fill/w_${w},h_${h},al_c,q_85,enc_auto/${id.split('~')[0]}.jpg`
/** A PDF from the old site's file library. */
const doc = (name) => saved('files', name) || `https://www.stemy.org/_files/ugd/${name}`

export const LOGO = saved('media', 'stemy-logo.png') ||
  `${MEDIA}7eb588_d9b357e17ca64e7baa3ffeb517b4ed64~mv2.png/v1/crop/x_0,y_0,w_2154,h_481/fill/w_464,h_104,al_c,q_90,enc_auto/stemy-logo.png`

export const CONTACT = {
  email: 'info@stemy.org',
  city: 'Louisville, KY',
  donateUrl: 'https://gofund.me/5ffbece7',
  applyUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdwGHcN42kVibswL7klwCrQponAdrF3iO8jEmg7LWdwCmt0Sw/viewform',
}

export const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/stemylou/' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCNx-2D5YHz9dNi4pYv-sh8g' },
  { label: 'Facebook', href: 'https://www.facebook.com/STEMYLou/' },
  { label: 'X', href: 'https://x.com/stemylou' },
]

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us', children: [
    { to: '/about', label: 'Our story' },
    { to: '/sponsors', label: 'Sponsors' },
  ] },
  { to: '/programs', label: 'Programs', children: [
    { to: '/programs/tech-workshop', label: 'Tech Workshop' },
    { to: '/programs/stemechanics', label: 'STEMechanics' },
    { to: '/programs/math-a-maniacs', label: 'Math-a-Maniacs' },
    { to: '/programs/innovation', label: 'Innovation Journal' },
    { to: '/programs/science-kits', label: 'Science Kits' },
    { to: '/programs/funding', label: 'Funding' },
    { to: '/programs/outreach', label: 'Outreach' },
  ] },
  { to: '/members', label: 'Members' },
  { to: '/events', label: 'Events', children: [
    { to: '/events/sepstember', label: 'sepSTEMber' },
  ] },
  { to: '/donate', label: 'Donate' },
  { to: '/contact', label: 'Contact us' },
]

export const IMAGES = {
  hero: '7eb588_1bbb720c7b224ed3aea392668968bbdf~mv2.jpg',
  mission: '066aa6_412516792ceb4ebba2421a5a521b6efc~mv2.png',
  educate: '7eb588_046971d52b374f5daa86c9f6eaf9c2d2~mv2.jpg',
  explore: '7eb588_ef1c9257a8d147fcb3dbca8c98a3f282~mv2_d_4032_3024_s_4_2.jpg',
  empower: '7eb588_501f5d969c9d4f0f82b9c8f9b3fbc23a~mv2.jpg',
  sepstember: '91dc2b_ede60909984343e092139b3251fc2f0f~mv2.jpg',
  sepstember2: '91dc2b_1720b53a0c624f37a3eda71a34f731d4~mv2.jpg',
  about: 'd6f956_b7d62f0c88b24582b17061ae5d240004~mv2.jpg',
  join: 'd6f956_c09fb794813043ed92e59849f5e79a67~mv2.jpg',
  team: 'ab7af0_66a5f7ee02f547f8ba9cc1a2be66e60c~mv2.png',
}

export const STATS = [
  { value: 2500, suffix: '+', label: 'Students reached' },
  { value: 150, suffix: '+', label: 'Student volunteers' },
  { value: 24000, prefix: '$', suffix: '+', label: 'Raised for workshops' },
]

export const INITIATIVES = [
  { title: 'Educate', image: IMAGES.educate, text: 'STEMY aims to educate Louisville youth about STEM through engaging, hands-on activities with real-world applications.' },
  { title: 'Explore', image: IMAGES.explore, text: 'STEMY aims to spark a sense of exploration in students so they gain a natural curiosity about the world and STEM.' },
  { title: 'Empower', image: IMAGES.empower, text: 'STEMY aims to empower Louisville youth to get excited about STEM and its implications in a STEM-based world.' },
]

export const STORY = [
  { year: '2016', image: IMAGES.about, title: 'A few students, one classroom', text: 'STEMY began as an after-school gathering of a few passionate students eager to help their peers with science fair projects.' },
  { year: 'The gap', image: IMAGES.explore, title: 'Too many students left out', text: 'Budget restraints meant many schools in our district couldn’t provide quality STEM education, much less extracurricular enrichment. Nationally, less than half of 8th-grade teachers in high-poverty schools have sufficient resources to teach science.' },
  { year: '501(c)(3)', image: IMAGES.educate, title: 'STEM + Youth = STEMY', text: 'We evolved into STEMY, a nonprofit dedicated to high-quality STEM opportunities for every student in our community, regardless of gender or background.' },
  { year: 'Today', image: IMAGES.hero, title: '2,500+ students reached', text: 'Through peer-to-peer workshops, a peer-reviewed scientific journal, and science kits, our entirely youth-driven team has directly reached over 2,500 students.' },
]

export const PROGRAMS = [
  {
    slug: 'tech-workshop', name: 'Tech Workshop', kind: 'Workshop', color: '#3ba9f1',
    tagline: 'CAD, coding, and 3D printing for elementary and middle schoolers.',
    images: ['ab7af0_8f2eccdca73c437ba15e885215a3e23c~mv2.png', '8a7637_a07bd742e31d4c4cbff9317d04ca733b~mv2.jpg', 'ab7af0_6eb0ba6d269b4a159f22c0e10ad2fe04~mv2.png'],
    body: [
      'Tech Workshop is a two-week after-school workshop for elementary and middle schoolers that teaches technology skills such as CAD, coding, and 3D printing. We aim to open doors to STEM careers for underserved students at the schools we visit.',
      'Lessons have included CAD, coding with Scratch, and 3D printing on a printer we bring to each school. Past workshops have been held at Coral Ridge Elementary and Mill Creek Elementary.',
      'Students learn to design in Onshape from scratch. We guide them through sketches, extrusions, and assemblies, then take their models from digital design to a physical, printed prototype.',
    ],
  },
  {
    slug: 'stemechanics', name: 'STEMechanics', kind: 'Workshop', color: '#f39c12',
    tagline: 'STEMY’s hands-on engineering workshop.',
    images: ['8735f7_56716014210744b99e545a7d75cd3f49~mv2.jpg', '8735f7_61d2fbc8465240359207ca8f3389f9db~mv2.jpg', '8735f7_7b0c438576304fc9b159cc6c6a17b029~mv2.jpg', '8735f7_ac1db34a187a454e9eccb57ce6ad97e2~mv2.jpg'],
    body: [
      'STEMechanics runs after-school workshops at elementary and middle schools where students explore engineering principles through hands-on projects that build creativity, innovation, and collaboration.',
      'Every workshop is built around the engineering design process, so students leave knowing how engineers actually think and excited to pursue engineering themselves.',
    ],
    timeline: [
      { date: 'Oct 2022', place: 'Atkinson Elementary', theme: 'Rube Goldberg Machines' },
      { date: 'Mar 2023', place: 'Jeffersontown Elementary', theme: 'Rube Goldberg Machines' },
      { date: 'Oct 2023', place: 'Trunnell Elementary', theme: 'Planes' },
      { date: 'Oct 2024', place: 'Wilkerson Elementary', theme: 'Bridges' },
      { date: 'Dec 2025', place: 'Wilkerson Elementary', theme: 'Ornaments' },
    ],
  },
  {
    slug: 'math-a-maniacs', name: 'Math-a-Maniacs', kind: 'Workshop', color: '#e84a5f',
    tagline: 'Fun math that isn’t usually taught in the classroom.',
    images: ['f4f1eb_0008a409858e4baa84609861cb436727~mv2.jpg', 'dcb7ee_bf82832f38484c2e80cdc651487e9fb5~mv2.png'],
    body: [
      'Math-a-Maniacs is a six-week after-school workshop for middle schoolers. Lessons cover fun math topics and their real-world applications, and every session includes an engaging activity to help break the negative mentality around math.',
      'Past lessons have covered fractals, the golden ratio, statistics, and vectors, at Olmsted South Middle School, the Academy @ Shawnee, Farnsley Middle School, and Johnson Traditional Middle School.',
      'We also run hands-on library workshops on topics like fractals and chaos theory that blend math with art. No prior knowledge or materials needed, just expect to leave with cool knowledge and cool creations. Math-a-Maniacs also makes math videos on YouTube and TikTok.',
    ],
  },
  {
    slug: 'innovation', name: 'Innovation Journal', kind: 'Workshop', color: '#8e44ad',
    tagline: 'A peer-reviewed scientific journal for high school research.',
    images: ['f4f1eb_563ae9b00d32485dbbcd5695286eb82a~mv2.jpg', 'f4f1eb_3f89bb74ccac4d73b2ed038a095563b3~mv2.png'],
    body: [
      'Innovation is a formal scientific journal exclusively showcasing research driven by high schoolers. It gives young researchers the chance to publish in a professional format, alongside feature articles on the latest research trends and tips for student researchers.',
      'All research articles are written by high school students and peer-reviewed by STEMY team members. Feature articles offer commentary, analysis of scientific trends, and editorials about personal experiences in research.',
      'Our Peer Mentorship Program pairs experienced student researchers who have presented at ISEF, KYSEF, JSHS, AJAS, and other national conventions with peers new to research, guiding them through every part of the scientific process.',
    ],
    links: [
      { label: '2022 Edition', href: doc('f4f1eb_687bf9f1d1b644a48a5886d00a47ae57.pdf') },
      { label: '2021 Edition', href: doc('f4f1eb_09b9abc90d8d4b7099ab7291b1e64060.pdf') },
      { label: '2019 Edition', href: doc('d6f956_d9c17e09f2fc4bac8104336282413bc6.pdf') },
      { label: '2018 Edition', href: doc('d6f956_1874909ebf524a4db82ab8fad8c1b484.pdf') },
    ],
    note: 'Want to submit research or find a mentor? Email info@stemy.org.',
  },
  {
    slug: 'science-kits', name: 'Science Kits', kind: 'Workshop', color: '#16a085',
    tagline: 'Cutting-edge science, packed in a box.',
    images: ['7eb588_7e960c8eb20540a28b526fb4f9d1e970~mv2.jpg', '7eb588_1b2cb93dbb4f451080915d53bde239ea~mv2.jpg', '7eb588_85f1daf5fb4449598454d94d8fc2b475~mv2.jpg', '7eb588_e4b08114740e43ab972b8d5dfb41a609~mv2.jpg'],
    body: [
      'STEMY Science Kits let youth experience cutting-edge science and apply it to real-world issues. Each kit includes every material needed plus an illustrated booklet where student characters use STEM as a superpower to solve real problems.',
      'Our first kits focus on paper microfluidics, an emerging field that uses the properties of paper to create low-cost diagnostic tests for global health.',
      'Affordability and accessibility come first: we partner with local, underserved schools, and our model is built so that for every kit purchased, one is donated to a student in need. Kits were piloted in workshops at Shelby Elementary.',
    ],
    note: 'Interested in kits for your classroom? Email info@stemy.org.',
  },
  {
    slug: 'funding', name: 'Funding', kind: 'Department', color: '#64b743',
    tagline: 'Keeping every workshop stocked and running.',
    images: ['8a7637_7282e55b20ca48c4ab51e31693c883ff~mv2.png'],
    body: [
      'The Funding team works behind the scenes so every workshop program has the resources it needs at locations across Louisville. We host fundraisers, apply for grants, and network with the community to spread the word about STEMY.',
      'Our biggest fundraiser of the year is sepSTEMber, held every September, where members compete in teams to raise as much as they can through online donations. In both 2024 and 2025, sepSTEMber beat its goal by hundreds of dollars.',
    ],
  },
  {
    slug: 'outreach', name: 'Outreach', kind: 'Department', color: '#2c3e50',
    tagline: 'Spreading the word across Louisville.',
    images: ['8a7637_df14fac61f1d4b438e73f3d50b3f4f9b~mv2.jpg', '8a7637_0cd39d272aa44a1fb164a021c9b2ea8e~mv2.jpg'],
    body: [
      'Outreach maintains STEMY’s social media presence and raises awareness of our mission. The team works with every workshop program to contact schools, design flyers, and share information about what we offer.',
      'Outreach also leads recruitment for new members, reaching schools and organizations across the Louisville area so every student interested in our work has the chance to apply.',
    ],
  },
]

export const LEADERSHIP = [
  { name: 'Sriram Achaththekoot', role: 'CEO', photo: 'ab7af0_bc7855abe3da4777912d58c44a3354d0~mv2.jpg', bio: 'Head of Innovation. Likes research and watching Netflix in his free time.' },
  { name: 'Dhairya Patel', role: 'COO', photo: 'ab7af0_a9acc2b2b39a431384f3b3d7b386cff6~mv2.jpg', bio: 'STEMechanics Program Head. Loves solving Rubik’s Cubes in his free time.' },
  { name: 'Shlok Jena', role: 'CAO', photo: 'ab7af0_cfa35ee9f06b4f329af77d3e91e1ac76~mv2.png', bio: 'Science Kits Program Head. Loves math, coding, and pickleball.' },
  { name: 'Santoshi Kumaran', role: 'CFO', photo: 'ab7af0_366fca2fa3104bfe85c8101e1f45416c~mv2.png', bio: 'Funding Head. Loves reading books and playing the piano.' },
  { name: 'Edward Kim', role: 'CTO', photo: 'ab7af0_4fc31c99ee3d48d69470df8d3b13d802~mv2.png', bio: 'Tech Workshop Program Head. Likes math, coding, and playing the clarinet.' },
  { name: 'Abigael Liberal', role: 'CMO', photo: 'ab7af0_b04c0f29855e4b60a43d71f7c946e428~mv2.jpg', bio: 'Ballard High School. Involved in theatre and wrestling, and super excited to get youth excited about STEM.' },
  { name: 'Sahil Tendolkar', role: 'CMO', photo: 'ab7af0_d977a412e8914b4388abc0de8b413b67~mv2.jpg', bio: 'Head of Outreach. Enjoys tennis, exploring the financial world, and meeting new people.' },
  { name: 'Charles Cao', role: 'CPO', photo: 'ab7af0_be8f18c4010e4bc9a073438a9b850d21~mv2.jpg', bio: 'Head of Math-a-Maniacs. Loves playing pickleball and eating.' },
]

export const MEMBERS = [
  { name: 'Aanya', photo: '4c4dc7_0b3f165a7dd6420ea6056e6fe66aea5b~mv2.jpg', school: 'duPont Manual', bio: 'In the MST magnet. Loves singing, watching movies, and spending time with friends and family.' },
  { name: 'Aryan Goswami', photo: '4c4dc7_1b8f77da70ae4dd3bb8577c09bac95a5~mv2.jpg', school: 'duPont Manual', bio: 'Interested in computer science and builds coding projects outside of school.' },
  { name: 'Asmita Shanmuganathan', photo: '4c4dc7_58eefa6fca4345f683462899ca106d54~mv2.jpg', school: 'duPont Manual', bio: 'Passionate about radiology and accessible healthcare.' },
  { name: 'Bhavya', photo: 'a579af_6a5af8e0fbe64a30b6e079287d7260d9~mv2.png', school: '', bio: 'Interested in STEM, specifically biology and medicine.' },
  { name: 'Alejandro Brown', photo: 'a579af_d48b8bd270304075979098b1a6dd0a18~mv2.jpg', school: 'duPont Manual', bio: 'Builds software applications to help those in need and enjoys any kind of rock music.' },
  { name: 'Diya', photo: 'a579af_c91a09614b3543bfbff36c87659de6e7~mv2.png', school: 'duPont Manual', bio: 'Enjoys reading, dancing, volunteering in her community, and spending time with friends.' },
  { name: 'Gabrielle', photo: 'a579af_3d3f0647b0f84d60b85bc3ce08186428~mv2.jpeg', school: '', bio: 'Out and about living life. Loves running, trying new foods, and traveling.' },
  { name: 'Keerthi Sriram', photo: 'a579af_e01c39f89da34de8bb3bfe43f49036b3~mv2.jpg', school: 'duPont Manual', bio: 'Has a strong passion for science. Outside of school, loves dancing and the arts.' },
  { name: 'Ketan Horlander', photo: 'a579af_0604684885bf490b801f741dacd1d6bb~mv2.jpg', school: 'duPont Manual', bio: 'Passionate about engineering, playing soccer, and hanging out with friends.' },
  { name: 'Lucas Tatum', photo: '91dc2b_a92c82218c71461c9343c8191ff20299~mv2.png', school: 'duPont Manual', bio: 'Science is always his favorite class, and he loves making music in his free time.' },
  { name: 'Lilah', photo: '91dc2b_32f0a7a327ed4d2ba78879d403218aec~mv2.jpeg', school: 'Ballard', bio: 'In the biomedical sciences pathway. Shows goats, rabbits, and poultry in 4-H and helps run her family’s farm.' },
  { name: 'Rithi Nithin', photo: '91dc2b_658a28d4d98849c09ba4a45d565394cc~mv2.jpg', school: 'duPont Manual', bio: 'Loves playing and watching lacrosse, and reading.' },
  { name: 'Sasha', photo: '91dc2b_7ab8739c75ba4ff788d9682bf1706fbc~mv2.jpg', school: 'North Oldham', bio: 'Plays trumpet, loves the outdoors, and is part of robotics, engineering, and volunteering clubs.' },
  { name: 'Shlok Jena', photo: '91dc2b_7530720031b946fc8bad683e7c87499c~mv2.jpg', school: 'duPont Manual', bio: 'In the MST program with a deep passion for mathematics and computer science.' },
  { name: 'Santoshi Kumaran', photo: '91dc2b_4d0149c2705b45e8a5109a03ac8cb929~mv2.jpg', school: 'duPont Manual', bio: 'Loves piano, martial arts, and reading mysteries, and enjoys helping others.' },
  { name: 'Shreya', photo: '91dc2b_32dea34c8feb4a3687b642fa66679912~mv2.jpg', school: 'duPont Manual', bio: 'Enjoys spending time with friends, playing tennis, and watching Netflix.' },
  { name: 'Sivani Babu', photo: '91dc2b_99d7b79b3030488187c6d86e96fed886~mv2.jpg', school: 'duPont Manual', bio: 'Interested in science and policy. Enjoys dancing, reading, and painting.' },
  { name: 'Sriram', photo: '91dc2b_9dd25f5aaca74d859c6f49628c67ef92~mv2.png', school: 'Class of 2027', bio: 'His favorite subject is math, and he watches Suits in his free time.' },
  { name: 'Vaughn Ramirez', photo: '91dc2b_888dc65f62124c02a628cab981909bdb~mv2.jpg', school: 'duPont Manual', bio: 'In the MST magnet. A competitive dancer and Eagle Scout who enjoys everything outdoors.' },
  { name: 'Viet', photo: '91dc2b_1f955e9101b244ffb3531d2ac265e1ee~mv2.jpg', school: 'duPont Manual', bio: 'Loves playing volleyball, baking, and playing the piano.' },
  { name: 'Veeksha Katta', photo: '91dc2b_39a83594e82249e5a19ac5dee6bbf1ed~mv2.png', school: 'North Oldham', bio: 'President of her school’s Science Fair and active across academics and extracurriculars.' },
  { name: 'Joseph Ndhiry', photo: '91dc2b_372d1414ea3b4cf7af100cf80918d2ea~mv2.jpeg', school: 'duPont Manual', bio: 'Loves STEM, and also enjoys cooking and vocal music.' },
  { name: 'Ria', photo: '91dc2b_4c3facfbf46942a385d78aaae5e4d44b~mv2.jpeg', school: 'duPont Manual', bio: 'Interested in the medical field. Plays violin, volleyball, and gymnastics.' },
]

export const SPONSORS_PUBLIC = ['The Awesome Foundation', 'Karma for Cara', 'The Pollination Project', 'Nickelodeon HALO', 'Samtec Inc.', 'Heine Brothers’']

export const SPONSORS_PRIVATE = [
  'Mr. Srinivas Pavuluri', 'Ms. Megan Smith', 'Ms. Anne-Britton Arnett', 'Mr. Ajay Singg', 'Mr. Srikanth Mallekav', 'Ms. Rosemary Fama', 'Ms. Aruna Vashishta', 'Mr. Deepak Nagpal', 'Mr. Muralee Achaththekoot', 'Ms. R Nett', 'Mr. Aidan Sheridan-Rabideau', 'Mr. Yuechun Ma', 'Mr. Pradyumna Kumar', 'Mr. and Mrs. Morgan', 'The Jasnoffs', 'Ms. Shiny Jose', 'Mr. Rajeswar Chinnuswami', 'Mr. Chandra Bhanjdeo Purnendu', 'Mr. Vinay Kuriyal', 'Ms. Sivakami Visvanathan', 'Mr. Rama Ravindran', 'Ms. Bharti Gupta', 'Mr. Neel Patel', 'Mr. Tom Devasia', 'Mr. Clay Chew', 'Mr. Miraj Patel', 'Mr. Jaimin Trivedi', 'Ms. Elshaddai Melaku', 'Mr. Jack Deitz', 'Ms. Meena Deshpande', 'Mr. Pradeep Padmanabhan', 'Ms. Shraya Ramani', 'Mr. and Mrs. Agarwal', 'Ms. Anamika Arora', 'Ms. Jaseena Elikkotttil', 'Mr. Navjyot Vidwan', 'Ms. Vidya Iyer', 'Mr. Samir Kulkarni', 'Ms. Devi Sankar', 'Mr. Satish Akula', 'Mr. Fairoj Shaikh', 'Mr. Reise Officer', 'Mr. Dilip Penmecha', 'Mr. Chandra Shekara Julakanti', 'Mr. Kishore Maranganti', 'Mr. Vishnu Reddy Singireddy', 'Mr. Balaji Soundararaj', 'Mr. Srinivas Dharanipragada', 'Mr. Krishna Garla', 'Mr. Edwin Rosenberg', 'Mr. Naveed Mohammed', 'Mr. Arshad Hussain', 'Mr. Eric Scheider', 'Mr. Sheshgiri Pai', 'Mr. Renato Ferreira', 'Ms. Dattatraya Shetty', 'Ms. Mayukha Bhamidipati', 'Ms. Katie Wolff', 'Ms. Smita Ranjan', 'Mr. Yangsheng Chen', 'Mr. Britton Newman', 'Ms. Jahnavi Doddapeneni', 'Mr. Raghavulu Kodumuri', 'Ms. Geetika Garg', 'Mr. Rakesh Duvoor', 'Mr. Dileep K', 'Mr. Kirthivasan Subramanian', 'Mr. John Huff', 'Mr. Sunder Iyer', 'Ms. Sujatha Raman', 'Ms. Yacine Diop', 'Ms. Sanjana Ramanathan', 'Mr. Visvanathan Daivangaperumal', 'Ms. Shabna Puzhakkaraillath', 'Mr. and Ms. Dhareshwar',
]
