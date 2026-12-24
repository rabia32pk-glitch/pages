/**
 * ============================================================================
 * SUMMIT INTERNATIONAL — CEREMONY PRESENTATION DATA
 * ============================================================================
 * Update this file when member details, photos, and the school logo arrive.
 * Supported photo formats: .png, .jpg, .jpeg, .webp (place in assets/images/members/)
 * Place school logo in: assets/images/logo/ (and update eventInfo.logo below)
 */

window.CEREMONY_DATA = {
  eventInfo: {
    schoolName: 'Summit International',
    eventTitle: 'Annual Result Day & Graduation Ceremony',
    ceremonyTagline: 'Annual Prize Distribution Ceremony — Celebrating Excellence, Dedication & Achievement',
    academicSession: 'Academic Session 2025 – 2026',
    venueOrNote: 'Honoring Our Leadership, Coordinators & Dedicated Faculty',
    logo: 'assets/images/logo/summit-logo.png',
    autoPlayIntervalMs: 5000
  },

  /**
   * 1. VICE PRINCIPAL (Shown right after the Opening Slide)
   */
  vicePrincipal: {
    name: 'Azhar Shah Gellani',
    designation: 'Vice Principal — Summit International',
    photo: 'assets/images/members/vice-principal.jpg',
    captionBadge: 'School Leadership',
    details: [
      { label: 'Designation', value: 'Vice Principal' },
      { label: 'Role', value: 'Academic & Administrative Leadership' },
      { label: 'Institution', value: 'Summit International School' }
    ],
    highlights: [
      'Guiding academic excellence and holistic student development',
      'Mentoring faculty and overseeing campus-wide educational standards'
    ],
    message: '"Education is not merely the pursuit of grades, but the cultivation of character, curiosity, and confidence."'
  },

  /**
   * 2. COORDINATORS (3 Coordinators — Each gets a dedicated animated slide)
   */
  coordinators: [
    {
      name: 'Miss Sajida',
      designation: 'Coordinator — Early Years Department & Science Teacher',
      wing: 'Early Years Department',
      photo: 'assets/images/members/coordinator-1.jpg',
      captionBadge: 'Early Years Coordinator',
      details: [
        { label: 'Department', value: 'Early Years Department' },
        { label: 'Subject', value: 'Science Teacher' },
        { label: 'Focus Area', value: 'Curriculum & Student Progress' }
      ],
      highlights: [
        'Coordinating Early Years academic planning and student growth',
        'Inspiring curiosity and foundational Science learning'
      ],
      message: 'Committed to fostering a supportive and inspiring learning environment.'
    },
    {
      name: 'Miss Fakhra',
      designation: 'Coordinator — Primary Department & English Teacher',
      wing: 'Primary Department',
      photo: 'assets/images/members/coordinator-2.jpg',
      captionBadge: 'Primary Coordinator',
      details: [
        { label: 'Department', value: 'Primary Department' },
        { label: 'Subject', value: 'English Teacher' },
        { label: 'Focus Area', value: 'Instructional Excellence' }
      ],
      highlights: [
        'Leading Primary Department faculty collaboration and classroom quality',
        'Cultivating English communication, discipline, and student growth'
      ],
      message: 'Every milestone reached today reflects consistent care and teamwork.'
    },
    {
      name: 'Sir Mudassir',
      designation: 'Coordinator — Secondary Department',
      wing: 'Secondary Department',
      photo: 'assets/images/members/coordinator-3.jpg',
      captionBadge: 'Secondary Coordinator',
      details: [
        { label: 'Department', value: 'Secondary Department' },
        { label: 'Subjects', value: 'Mathematics & Physics' },
        { label: 'Focus Area', value: 'Academic Standards & STEM Excellence' }
      ],
      highlights: [
        'Coordinating Secondary Department academics, results, and student mentoring',
        'Building strong analytical foundations in Mathematics and Physics'
      ],
      message: 'Proudly celebrating every learner’s dedication and growth this year.'
    }
  ],

  /**
   * 3. CLASS-WISE TEACHERS (Ordered sequentially by Class / Grade)
   * Add or edit classes in exact order; each entry renders its own animated slide.
   */
  teachers: [
    {
      className: 'Early Year 1',
      name: 'Miss Syeda Sowaiba',
      designation: 'Teacher — Early Year 1 (English)',
      photo: 'assets/images/members/teacher-early-year-1-english.jpg',
      captionBadge: 'Early Year 1 • English',
      details: [
        { label: 'Class Assigned', value: 'Early Year 1' },
        { label: 'Subject', value: 'English' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Developing early English reading, phonics, and expression skills'
      ],
      message: 'Building a joyful foundation in language and confidence for young learners.'
    },
    {
      className: 'Early Year 1',
      name: 'Miss Sana',
      designation: 'Co-Teacher — Early Year 1',
      photo: 'assets/images/members/co-teacher-early-year-1-sana.jpg',
      captionBadge: 'Early Year 1 • Co-Teacher',
      details: [
        { label: 'Class Assigned', value: 'Early Year 1' },
        { label: 'Role', value: 'Co-Teacher' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Supporting Early Year 1 classroom learning, care, and student guidance'
      ],
      message: 'Nurturing every young learner with kindness, patience, and dedication.'
    },
    {
      className: 'Early Year 1',
      name: 'Miss Irum',
      designation: 'Teacher — Early Year 1',
      photo: 'assets/images/members/teacher-early-year-1-irum.jpg',
      captionBadge: 'Early Year 1 • Teacher',
      details: [
        { label: 'Class Assigned', value: 'Early Year 1' },
        { label: 'Role', value: 'Teacher' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Inspiring joyful learning, creativity, and early childhood confidence'
      ],
      message: 'Every child shines when guided with warmth, encouragement, and care.'
    },
    {
      className: 'Early Year 2',
      name: 'Miss Mishal Iqbal',
      designation: 'Teacher — Early Year 2',
      photo: 'assets/images/members/teacher-early-year-1.jpg',
      details: [
        { label: 'Class Assigned', value: 'Early Year 2' },
        { label: 'Department', value: 'Early Years Department' },
        { label: 'Focus Area', value: 'Early Childhood Foundation' }
      ],
      highlights: [
        'Nurturing foundational curiosity, manners, and joyful learning'
      ],
      message: 'Helping our youngest learners take their very first proud steps.'
    },
    {
      className: 'Early Year 2',
      name: 'Miss Mehrab Riaz',
      designation: 'Co-Teacher — Early Year 2',
      photo: 'assets/images/members/co-teacher-early-year-1.jpg',
      captionBadge: 'Early Year 2 • Co-Teacher',
      details: [
        { label: 'Class Assigned', value: 'Early Year 2' },
        { label: 'Role', value: 'Co-Teacher' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Supporting classroom activities, care, and individualized student attention'
      ],
      message: 'Guiding little learners with warmth, patience, and encouragement every day.'
    },
    {
      className: 'Early Year 3',
      name: 'Miss Saba Rana',
      designation: 'Teacher — Early Year 3',
      photo: 'assets/images/members/teacher-early-year-3-saba-rana.jpg',
      captionBadge: 'Early Year 3 • Teacher',
      details: [
        { label: 'Class Assigned', value: 'Early Year 3' },
        { label: 'Role', value: 'Teacher' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Preparing Early Year 3 students for primary school with confidence and care'
      ],
      message: 'Congratulations to our wonderful young learners on every milestone achieved!'
    },
    {
      className: 'Grade 1',
      name: 'Miss Sadia',
      designation: 'Teacher — Grade 1 (English)',
      photo: 'assets/images/members/teacher-grade-1-sadia.jpg',
      captionBadge: 'Grade 1 • English',
      details: [
        { label: 'Class Assigned', value: 'Grade 1' },
        { label: 'Subject', value: 'English' },
        { label: 'Department', value: 'Primary Department' }
      ],
      highlights: [
        'Building strong English reading, writing, and classroom communication skills'
      ],
      message: 'Guiding Grade 1 learners with patience, warmth, and encouragement.'
    },
    {
      className: 'Grade 1',
      name: 'Miss Ayesha',
      designation: 'Co-Teacher — Grade 1',
      photo: 'assets/images/members/co-teacher-grade-1-ayesha.jpg',
      captionBadge: 'Grade 1 • Co-Teacher',
      details: [
        { label: 'Class Assigned', value: 'Grade 1' },
        { label: 'Role', value: 'Co-Teacher' },
        { label: 'Department', value: 'Primary Department' }
      ],
      highlights: [
        'Supporting Grade 1 classroom instruction, activities, and student care'
      ],
      message: 'Encouraging every young learner to grow with confidence and curiosity.'
    },
    {
      className: 'Grade 2',
      name: 'Miss Sidra',
      designation: 'Teacher — Grade 2 (Computer Science)',
      photo: 'assets/images/members/teacher-grade-2-sidra.jpg',
      captionBadge: 'Grade 2 • Computer Science',
      details: [
        { label: 'Class Assigned', value: 'Grade 2' },
        { label: 'Subject', value: 'Computer Science' },
        { label: 'Department', value: 'Primary Department' }
      ],
      highlights: [
        'Introducing Grade 2 students to foundational digital literacy and computing'
      ],
      message: 'Empowering young minds with curiosity, logic, and digital confidence.'
    },
    {
      className: 'Grade 3',
      name: 'Miss Iman',
      designation: 'Teacher — Grade 3 (Tarbiyah & Islamiyat)',
      photo: 'assets/images/members/teacher-grade-3-iman.jpg',
      captionBadge: 'Grade 3 • Tarbiyah & Islamiyat',
      details: [
        { label: 'Class Assigned', value: 'Grade 3' },
        { label: 'Subjects', value: 'Tarbiyah & Islamiyat' },
        { label: 'Department', value: 'Primary Department' }
      ],
      highlights: [
        'Nurturing strong moral character, Islamic values, and respectful conduct'
      ],
      message: 'Instilling faith, character, and kindness in every young heart.'
    },
    {
      className: 'Zoology',
      sectionLabel: 'Science Faculty • Zoology',
      overviewSub: 'Zoology Teacher',
      kicker: '✦ Subject • Zoology',
      name: 'Miss Tahira',
      designation: 'Teacher — Zoology',
      photo: 'assets/images/members/teacher-zoology-tahira.jpg',
      captionBadge: 'Zoology Teacher',
      details: [
        { label: 'Designation', value: 'Teacher' },
        { label: 'Subject', value: 'Zoology' },
        { label: 'Focus Area', value: 'Biological & Life Sciences' }
      ],
      highlights: [
        'Inspiring scientific inquiry and a deep appreciation for life sciences'
      ],
      message: 'Cultivating curiosity, observation, and excellence in science.'
    },
    {
      className: 'Science',
      sectionLabel: 'Science Faculty • Science',
      overviewSub: 'Science Teacher',
      kicker: '✦ Subject • Science',
      name: 'Miss Sundas',
      designation: 'Teacher — Science',
      photo: 'assets/images/members/teacher-science-sundas.jpg',
      captionBadge: 'Science Teacher',
      details: [
        { label: 'Designation', value: 'Teacher' },
        { label: 'Subject', value: 'Science' },
        { label: 'Focus Area', value: 'Scientific Learning & Discovery' }
      ],
      highlights: [
        'Encouraging hands-on curiosity, observation, and clear scientific thinking'
      ],
      message: 'Nurturing inquisitive minds to explore and understand the world around them.'
    },
    {
      className: 'English',
      sectionLabel: 'Language Faculty • English',
      overviewSub: 'English Teacher',
      kicker: '✦ Subject • English',
      name: 'Miss Amina Atta',
      designation: 'Teacher — English',
      photo: 'assets/images/members/teacher-english-amina-atta.jpg',
      captionBadge: 'English Teacher',
      details: [
        { label: 'Designation', value: 'Teacher' },
        { label: 'Subject', value: 'English' },
        { label: 'Focus Area', value: 'Language, Reading & Expression' }
      ],
      highlights: [
        'Strengthening English fluency, comprehension, and confident communication'
      ],
      message: 'Inspiring students to express their ideas with clarity, grace, and confidence.'
    },
    {
      className: 'English',
      sectionLabel: 'Language Faculty • English',
      overviewSub: 'English Teacher',
      kicker: '✦ Subject • English',
      name: 'Miss Saima Khalid',
      designation: 'Teacher — English',
      photo: 'assets/images/members/teacher-english-saima-khalid.jpg',
      captionBadge: 'English Teacher',
      details: [
        { label: 'Designation', value: 'Teacher' },
        { label: 'Subject', value: 'English' },
        { label: 'Focus Area', value: 'Reading, Grammar & Writing' }
      ],
      highlights: [
        'Building strong literacy skills, creative writing, and student confidence'
      ],
      message: 'Guiding every student toward clear expression and lifelong learning.'
    }
  ],

  closingSlide: {
    eyebrow: 'Summit International',
    title: 'Congratulations to All Graduates & Position Holders',
    subtitle: 'Thank you to our Leadership, Coordinators, Teachers, Students, and Parents for making this year remarkable.',
    chips: [
      'Annual Result Day',
      'Graduation Ceremony',
      'Prize Distribution 2026'
    ]
  }
};
