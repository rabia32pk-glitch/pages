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
   * 0. OPENING PPT SLIDES (Shown at the very start of the ceremony)
   */
  pptSlides: [
    { title: 'Bismillah-ir-Rahman-ir-Rahim', image: 'assets/images/ppt-slides/slide-01.jpg' },
    { title: 'Surah Hud (11:88)', image: 'assets/images/ppt-slides/slide-02.jpg' },
    { title: 'Summit International School Campus', image: 'assets/images/ppt-slides/slide-03.jpg' },
    { title: 'About the School', image: 'assets/images/ppt-slides/slide-04.jpg' },
    { title: "Director's Vision — Advocate Hashaam Dogar", image: 'assets/images/ppt-slides/slide-05.jpg' },
    { title: "Principal's Message", image: 'assets/images/ppt-slides/slide-06.jpg' },
    { title: 'Vision', image: 'assets/images/ppt-slides/slide-07.jpg' },
    { title: 'Mission', image: 'assets/images/ppt-slides/slide-08.jpg' },
    { title: 'Values', image: 'assets/images/ppt-slides/slide-09.jpg' },
    { title: 'Core Values', image: 'assets/images/ppt-slides/slide-10.jpg' },
    { title: 'Examination & Assessment System', image: 'assets/images/ppt-slides/slide-11.jpg' },
    { title: "Achievements & Students' Development", image: 'assets/images/ppt-slides/slide-12.jpg' }
  ],

  /**
   * 0.5 FACULTY GROUP PHOTO (Shown right after the PPT slides)
   */
  facultyGroup: {
    kicker: 'Summit International School • Lal Qila Campus, Pakpattan',
    title: 'Our Leadership & Dedicated Faculty',
    subtitle: 'Annual Result Day & Graduation Ceremony — Celebrating Excellence Together',
    photo: 'assets/images/members/faculty-group.jpg',
    chips: [
      'Academic Session 2025 – 2026',
      'Honoring Our Educators'
    ]
  },

  /**
   * 1. VICE PRINCIPAL (Shown right after the Faculty Group Photo)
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
    },
    {
      className: 'Early Year 3',
      name: 'Miss Laiba',
      designation: 'Co-Teacher — Early Year 3',
      photo: 'assets/images/members/co-teacher-early-year-3-laiba.jpg',
      captionBadge: 'Early Year 3 • Co-Teacher',
      details: [
        { label: 'Class Assigned', value: 'Early Year 3' },
        { label: 'Role', value: 'Co-Teacher' },
        { label: 'Department', value: 'Early Years Department' }
      ],
      highlights: [
        'Supporting Early Year 3 learning, care, and classroom readiness'
      ],
      message: 'Guiding young learners with warmth, patience, and encouragement.'
    }
  ],

  /**
   * 4. STUDENTS (Displayed after Teachers, 6 students per slide)
   * Supports both merit/result cards (position, roll, fatherName, marks, percentage, grade)
   * and optional portrait photo cards (photo).
   */
  students: [
    // Pre-Nursery – A (PN) — Position Holders • Final-term exam (Session 2026)
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '07', name: 'Abdullah Ahmad', fatherName: 'M Mubarik Boota', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '04', name: 'Abeera', fatherName: 'Usama Zaheer', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '03', name: 'Ayan Ifthakar', fatherName: 'Ifthakar Ahmad', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '20', name: 'Essa Zubair', fatherName: 'Zubair Shoukat', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '19', name: 'Faiq Ali', fatherName: 'M Shahid', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '13', name: 'Marwa Fatima', fatherName: 'Zahid Rasool', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '1st', roll: '06', name: 'Zoya Bisharat', fatherName: 'Bisharat Ali', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '2nd', roll: '08', name: 'Azlan Waqas', fatherName: 'M Waqas', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '2nd', roll: '17', name: 'Moosa Zulafqar', fatherName: 'M Zulafqar', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '3rd', roll: '12', name: 'Abrish Fatima', fatherName: 'Asif Ali', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '3rd', roll: '22', name: 'Afra Fatima', fatherName: 'Rao Amjad Ali', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '3rd', roll: '21', name: 'Anees Ur Rehman', fatherName: 'Moazzam Ali', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '3rd', roll: '01', name: 'Eman Fatima', fatherName: 'M Arslan', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '3rd', roll: '25', name: 'Zohan Imran', fatherName: 'Muhammad Imran', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '4th', roll: '02', name: 'Abdul Hadi', fatherName: 'Usman Razaq', marks: '247 / 250', percentage: '98.8%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '4th', roll: '26', name: 'Maha Misal', fatherName: 'Waqar Azeem', marks: '247 / 250', percentage: '98.8%', grade: 'A+' },
    { className: 'Pre-Nursery – A (PN)', position: '4th', roll: '09', name: 'Moeeza Batool', fatherName: 'Rana M Saqib', marks: '247 / 250', percentage: '98.8%', grade: 'A+' },

    // Pre-Nursery – B (PN) — Position Holders • Final-term exam (Session 2026)
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '26', name: 'Ibrahim Jamshaid', fatherName: 'Muhammad Jamshaid Iqbal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '04', name: 'Ibrahim Sajid', fatherName: 'Muhammad Sajid', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '10', name: 'Mirha Majid', fatherName: 'Majid Muneer', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '37', name: 'Muhammad Shahmeer Adil', fatherName: 'Muhammad Adil', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '15', name: 'Raees Usman', fatherName: 'Muhammad Usman', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '39', name: 'Sehar Faisal', fatherName: 'Rana Faisal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '1st', roll: '03', name: 'Shah Zaman', fatherName: 'Syed Jabbar Hassan', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '12', name: 'Abeeha Fatima', fatherName: 'Faisal Imran', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '09', name: 'Ahad Ali', fatherName: 'Adeel Arshad', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '32', name: 'Essa Shabaz', fatherName: 'Shahbaz Ali', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '16', name: 'Hassan Adeel', fatherName: 'Adeel Ahmad', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '40', name: 'Muhammad', fatherName: 'Ahmad Ali', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '38', name: 'Muhammad Abu Bakar', fatherName: 'Mudasser Iqbal', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '01', name: 'Sara Fatima', fatherName: 'Muhammad Sajid', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '06', name: 'Syed Abdullah Hassain', fatherName: 'Syed Shakeel Hussain', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '08', name: 'Yashfa Amir', fatherName: 'Hafiz Amir Nadeem', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '2nd', roll: '07', name: 'Zaryab Ali Dogar', fatherName: 'Sharafat Ali', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '02', name: 'Hamza Nadeem', fatherName: 'Muhammad Nadeem', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '13', name: 'Haram Usman', fatherName: 'Muhammad Usman', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '19', name: 'Mehmat Ali', fatherName: 'Ghulam Murtaza', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '14', name: 'Miral Fatima', fatherName: 'Muhammad Bilal Idrees', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '05', name: 'Mirha Dastager', fatherName: 'Ghulam Dastaghir', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '17', name: 'Muhammad Shamsham', fatherName: 'Muhammad Hassan', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '23', name: 'Muhammad Zohan', fatherName: 'Abdul Basit', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '34', name: 'Nawal Haider', fatherName: 'Haider Ali', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '18', name: 'Rizwa Fatima', fatherName: 'Muhammad Rizwan', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '20', name: 'Sultan Saeed', fatherName: 'Rizwan Saeed', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '31', name: 'Urwa Sajjad', fatherName: 'Sajjad Hassan', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '22', name: 'Yashfa Mudassir', fatherName: 'Muhammad Mudassir Aslam', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '3rd', roll: '11', name: 'Zohan Ahmad', fatherName: 'Asif Ali', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '4th', roll: '36', name: 'Abdul Momin', fatherName: 'Moazzam Ali', marks: '245 / 250', percentage: '98%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '4th', roll: '30', name: 'Meerab Shahzadi', fatherName: 'Muhammad Bilal', marks: '245 / 250', percentage: '98%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '4th', roll: '29', name: 'Muhammad Saad', fatherName: 'Muhammad Bilal', marks: '245 / 250', percentage: '98%', grade: 'A+' },
    { className: 'Pre-Nursery – B (PN)', position: '4th', roll: '25', name: 'Usman Akhbar Khan', fatherName: 'Zaid Anwar Khan', marks: '245 / 250', percentage: '98%', grade: 'A+' },

    // Nursery (NUR) — Position Holders • Final-term exam (Session 2026)
    { className: 'Nursery (NUR)', position: '1st', roll: '27', name: 'Abdul Ahad', fatherName: 'Faisal Iqbal Hanse', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '30', name: 'Abdullah Waqas', fatherName: 'Muhammad Waqas', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '29', name: 'Abrish Fatima', fatherName: 'Ali Haider', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '18', name: 'Anaya Fatima', fatherName: 'Muhammad Abid', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '38', name: 'Farheen Ijaz', fatherName: 'Muhammad Ijaz', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '23', name: 'Humaira Nasir', fatherName: 'Nasir Hayat', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '32', name: 'Mirha Waqas', fatherName: 'Muhammad Waqas', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '35', name: 'Mohsin Hassan', fatherName: 'Muhammad Hassan', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '06', name: 'Rayyan Naveed', fatherName: 'Hafiz Naveed', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '12', name: 'Sanaya Asad', fatherName: 'Muhammad Asad', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '28', name: 'Shahveer Zia', fatherName: 'Muhammad Zia', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '31', name: 'Shazan Fahad', fatherName: 'Fahad Naseer', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '11', name: 'Shazil Zaman', fatherName: 'Muhammad Zaman', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '25', name: 'Taha Nadeem', fatherName: 'Muhammad Nadeem', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '24', name: 'Umee Ammara', fatherName: 'Muhammad Nadeem', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '1st', roll: '13', name: 'Wahaj Waheed', fatherName: 'Muhammad Waheed', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '2nd', roll: '33', name: 'Azan Faisal', fatherName: 'Faisal Shameem', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '2nd', roll: '21', name: 'Irha Umer', fatherName: 'Muhammad Umer', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '2nd', roll: '34', name: 'Syeda Ishal', fatherName: 'Juneed', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '3rd', roll: '17', name: 'Aiza Faisal', fatherName: 'Muhammad Faisal', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'Nursery (NUR)', position: '4th', roll: '26', name: 'Hooria Naz', fatherName: 'Abdul Manan', marks: '247 / 250', percentage: '98.8%', grade: 'A+' },

    // KG (KG) — Position Holders • Final-term exam (Session 2026)
    { className: 'KG (KG)', position: '1st', roll: '07', name: 'Abdul Hadi', fatherName: 'Jamshaid Iqbal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '04', name: 'Aiman Shahid', fatherName: 'Muhammad Shahid', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '24', name: 'Ali Musa', fatherName: 'Shahbaz Ali', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '14', name: 'Aroofa Noor', fatherName: 'Muhammad Asim Mirza', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '05', name: 'Ayat Noor', fatherName: 'Abdul Jabbar', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '20', name: 'Hadia Mudassar', fatherName: 'Mudassar Iqbal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '06', name: 'Haris Ahmad', fatherName: 'Abdul Raof', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '17', name: 'Ibtasam', fatherName: 'Zahid Rasool', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '16', name: 'Muhammad Ahamd', fatherName: 'Allah Dita', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '08', name: 'Muhammad Shahraan Hassan', fatherName: 'Hassan Ali', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '19', name: 'Muhammad Taha', fatherName: 'Abdul Ghafar', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '02', name: 'Musa Faisal', fatherName: 'Faisal Imran', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '09', name: 'Noor Fatima', fatherName: 'Faisal Iqbal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '15', name: 'Syeda Saliha Shakeel', fatherName: 'Syed Shakeel Hussain', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '11', name: 'Syeda Zahra Zafar', fatherName: 'Syed Zafar Iqbal', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '23', name: 'Tahreem Fatima', fatherName: 'Muhammad Asif', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '22', name: 'Umar Haroon', fatherName: 'Muhammad Haroon', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '1st', roll: '18', name: 'Usman Hider', fatherName: 'Afshan Ali', marks: '250 / 250', percentage: '100%', grade: 'A+' },
    { className: 'KG (KG)', position: '2nd', roll: '27', name: 'Noor Fatima', fatherName: 'Muhammad Akram', marks: '249 / 250', percentage: '99.6%', grade: 'A+' },
    { className: 'KG (KG)', position: '3rd', roll: '03', name: 'Zeemal Fatima', fatherName: 'Muhammad Tanveer', marks: '248 / 250', percentage: '99.2%', grade: 'A+' },
    { className: 'KG (KG)', position: '4th', roll: '29', name: 'Abdullah', fatherName: 'Sajjid Ali', marks: '245 / 250', percentage: '98%', grade: 'A+' },
    { className: 'KG (KG)', position: '4th', roll: '25', name: 'Sameer', fatherName: 'Ahmad', marks: '245 / 250', percentage: '98%', grade: 'A+' },

    // Grade 1 (G-01) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 1 (G-01)', position: '1st', roll: '09', name: 'Asma Hayat', fatherName: 'Zafar Hayat', marks: '350 / 350', percentage: '100%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '1st', roll: '20', name: 'Hania Mueed', fatherName: 'Abdul Mueed', marks: '350 / 350', percentage: '100%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '1st', roll: '01', name: 'Muhammad Shamas Qamar', fatherName: 'Basharat Ul Qamar', marks: '350 / 350', percentage: '100%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '1st', roll: '05', name: 'Ume Rubab', fatherName: 'Sajid Ali', marks: '350 / 350', percentage: '100%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '1st', roll: '03', name: 'Unzila Fatima', fatherName: 'Afzaal Ul Qamar', marks: '350 / 350', percentage: '100%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '2nd', roll: '12', name: 'Arooj Fatima', fatherName: 'Akhtar Ali', marks: '349 / 350', percentage: '99.7%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '2nd', roll: '21', name: 'Mirha Fatima', fatherName: 'M Abdullah', marks: '349 / 350', percentage: '99.7%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '2nd', roll: '17', name: 'Muhammad Ibrahim', fatherName: 'Mazhar Ali', marks: '349 / 350', percentage: '99.7%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '3rd', roll: '23', name: 'Ali Ramzan', fatherName: 'M Ramzan', marks: '341 / 350', percentage: '97.4%', grade: 'A+' },
    { className: 'Grade 1 (G-01)', position: '4th', roll: '26', name: 'Muhammad Ahsaan', fatherName: 'M Boota', marks: '339 / 350', percentage: '96.9%', grade: 'A+' },

    // Grade 2 (G-02) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 2 (G-02)', position: '1st', roll: '02', name: 'Syeda Zainab Zafar', fatherName: 'Syed Zafar Iqbal', marks: '360 / 360', percentage: '100%', grade: 'A+' },
    { className: 'Grade 2 (G-02)', position: '2nd', roll: '04', name: 'Yahya Usama', fatherName: 'M Usama Zaheer', marks: '359 / 360', percentage: '99.7%', grade: 'A+' },
    { className: 'Grade 2 (G-02)', position: '3rd', roll: '05', name: 'Muhammad Mahad Umar', fatherName: 'M Umar Shahzad', marks: '357 / 360', percentage: '99.2%', grade: 'A+' },
    { className: 'Grade 2 (G-02)', position: '4th', roll: '20', name: 'Arsla Hammad', fatherName: 'Hammad Zahoor', marks: '356 / 360', percentage: '98.9%', grade: 'A+' },

    // Grade 3 (G-03) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 3 (G-03)', position: '1st', roll: '06', name: 'Syeda Fatima Zafar', fatherName: 'Syed Zafar Iqbal', marks: '358 / 360', percentage: '99.4%', grade: 'A+' },
    { className: 'Grade 3 (G-03)', position: '2nd', roll: '18', name: 'Areefa Fatima', fatherName: 'Qaisar Shahbaz', marks: '357 / 360', percentage: '99.2%', grade: 'A+' },
    { className: 'Grade 3 (G-03)', position: '2nd', roll: '20', name: 'Wali Amjad', fatherName: 'Amjad Hussain', marks: '357 / 360', percentage: '99.2%', grade: 'A+' },
    { className: 'Grade 3 (G-03)', position: '3rd', roll: '05', name: 'Aima Zahid', fatherName: 'M Zahid', marks: '353 / 360', percentage: '98.1%', grade: 'A+' },
    { className: 'Grade 3 (G-03)', position: '4th', roll: '19', name: 'Aliyan Naveed', fatherName: 'Naveed Ahmad', marks: '351 / 360', percentage: '97.5%', grade: 'A+' },

    // Grade 4 (G-04) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 4 (G-04)', position: '1st', roll: '01', name: 'Hafiza Minsa Imran', fatherName: 'M Imran', marks: '399 / 400', percentage: '99.8%', grade: 'A+' },
    { className: 'Grade 4 (G-04)', position: '2nd', roll: '13', name: 'Aima Safdar', fatherName: 'M Safdar', marks: '392 / 400', percentage: '98%', grade: 'A+' },
    { className: 'Grade 4 (G-04)', position: '3rd', roll: '08', name: 'Laviza Fatima', fatherName: 'M Nadeem', marks: '391 / 400', percentage: '97.8%', grade: 'A+' },
    { className: 'Grade 4 (G-04)', position: '4th', roll: '16', name: 'Asjal Hayat', fatherName: 'Abid Farooq', marks: '386 / 400', percentage: '96.5%', grade: 'A+' },

    // Grade 5 (G-05) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 5 (G-05)', position: '1st', roll: '02', name: 'Eshaal Usama', fatherName: 'M Usama Zaheer', marks: '394 / 400', percentage: '98.5%', grade: 'A+' },
    { className: 'Grade 5 (G-05)', position: '2nd', roll: '08', name: 'Mehak Fatima', fatherName: 'M Boota', marks: '392 / 400', percentage: '98%', grade: 'A+' },
    { className: 'Grade 5 (G-05)', position: '3rd', roll: '13', name: 'Muhammad Tayyab', fatherName: 'Tassaduq Hussain', marks: '391 / 400', percentage: '97.8%', grade: 'A+' },
    { className: 'Grade 5 (G-05)', position: '4th', roll: '05', name: 'Ayat Amjad', fatherName: 'Amjad Hussain', marks: '385 / 400', percentage: '96.3%', grade: 'A+' },

    // Grade 6 (G-06) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 6 (G-06)', position: '1st', roll: '06', name: 'Muhammad Mughees Sajid', fatherName: 'Sajid Hussain', marks: '445 / 450', percentage: '98.9%', grade: 'A+' },
    { className: 'Grade 6 (G-06)', position: '1st', roll: '01', name: 'Yashfa Habib', fatherName: 'Usama Habib', marks: '445 / 450', percentage: '98.9%', grade: 'A+' },
    { className: 'Grade 6 (G-06)', position: '2nd', roll: '10', name: 'Muhammad Ahsan Boota', fatherName: 'M Boota', marks: '442 / 450', percentage: '98.2%', grade: 'A+' },
    { className: 'Grade 6 (G-06)', position: '3rd', roll: '07', name: 'Talha Imran', fatherName: 'M Imran Afridi', marks: '434 / 450', percentage: '96.4%', grade: 'A+' },
    { className: 'Grade 6 (G-06)', position: '4th', roll: '09', name: 'Abdul Mueez', fatherName: 'Abdul Basit', marks: '432 / 450', percentage: '96%', grade: 'A+' },

    // Grade 7 (G-07) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 7 (G-07)', position: '1st', roll: '12', name: 'Ahmad Ayan Abdullah', fatherName: 'Ahmad Saleem', marks: '424 / 450', percentage: '94.2%', grade: 'A+' },
    { className: 'Grade 7 (G-07)', position: '2nd', roll: '01', name: 'Muhammad Mamoon Rehman', fatherName: 'M Rizwan Khalid', marks: '409 / 450', percentage: '90.9%', grade: 'A+' },
    { className: 'Grade 7 (G-07)', position: '3rd', roll: '13', name: 'Saweira Khan', fatherName: 'Mian Khan', marks: '407 / 450', percentage: '90.4%', grade: 'A+' },
    { className: 'Grade 7 (G-07)', position: '4th', roll: '07', name: 'Abdul Manan', fatherName: 'M Tanveer', marks: '400 / 450', percentage: '88.9%', grade: 'A' },

    // Pre-9th (PRE-9) — Position Holders • Final-term exam (Session 2026)
    { className: 'Pre-9th (PRE-9)', position: '1st', roll: '01', name: 'Saim Ramzan', fatherName: 'M Ramzan', marks: '244 / 260', percentage: '93.8%', grade: 'A+' },
    { className: 'Pre-9th (PRE-9)', position: '2nd', roll: '02', name: 'Saim Imran', fatherName: 'M Imran Afridi', marks: '218 / 260', percentage: '83.8%', grade: 'A' },
    { className: 'Pre-9th (PRE-9)', position: '3rd', roll: '05', name: 'Muhammad Ali', fatherName: 'Gulam Qadir', marks: '217 / 260', percentage: '83.5%', grade: 'A' },
    { className: 'Pre-9th (PRE-9)', position: '4th', roll: '04', name: 'Ahsan Fareed', fatherName: 'Nazar Fareed', marks: '209 / 260', percentage: '80.4%', grade: 'A' },

    // Grade 9 - Girls (G-09) — Position Holders • Final-term exam (Session 2026)
    { className: 'Grade 9 - Girls (G-09)', position: '1st', roll: '04', name: 'Sara Imran', fatherName: 'M Imran', marks: '282 / 290', percentage: '97.2%', grade: 'A+' },
    { className: 'Grade 9 - Girls (G-09)', position: '2nd', roll: '13', name: 'Sadia Khan', fatherName: 'Haji M Khan', marks: '273 / 290', percentage: '94.1%', grade: 'A+' },
    { className: 'Grade 9 - Girls (G-09)', position: '3rd', roll: '02', name: 'Noor-ul-Huda', fatherName: 'Tasadduq Hussain', marks: '272 / 290', percentage: '93.8%', grade: 'A+' },
    { className: 'Grade 9 - Girls (G-09)', position: '4th', roll: '01', name: 'Bakhth Awar Salman', fatherName: 'Syed Salman Shah', marks: '261 / 290', percentage: '90%', grade: 'A+' }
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
