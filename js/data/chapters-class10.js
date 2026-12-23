/**
 * CBSE Class 10 Subject Data (2026-27 additions for English, Hindi A and IT 402)
 * Official Rationalized Syllabus
 */

const CLASS_10 = [
  {
    id: "science",
    name: "Science",
    examKey: "science",
    groups: [
      {
        id: "science",
        name: null,
        chapters: [
          { id: "ch1", no: 1, name: "Chemical Reactions and Equations", pdfs: null },
          { id: "ch2", no: 2, name: "Acids, Bases and Salts", pdfs: null },
          { id: "ch3", no: 3, name: "Metals and Non-metals", pdfs: null },
          { id: "ch4", no: 4, name: "Carbon and its Compounds", pdfs: null },
          { id: "ch5", no: 5, name: "Life Processes", pdfs: null },
          { id: "ch6", no: 6, name: "Control and Coordination", pdfs: null },
          { id: "ch7", no: 7, name: "How do Organisms Reproduce?", pdfs: null },
          { id: "ch8", no: 8, name: "Heredity", pdfs: null },
          { id: "ch9", no: 9, name: "Light – Reflection and Refraction", pdfs: null },
          { id: "ch10", no: 10, name: "Human Eye and Colourful World", pdfs: null },
          { id: "ch11", no: 11, name: "Electricity", pdfs: null },
          { id: "ch12", no: 12, name: "Magnetic Effects of Electric Current", pdfs: null },
          { id: "ch13", no: 13, name: "Our Environment", pdfs: null }
        ]
      }
    ]
  },
  {
    id: "maths",
    name: "Mathematics",
    examKey: "maths",
    groups: [
      {
        id: "maths",
        name: null,
        chapters: [
          { id: "ch1", no: 1, name: "Real Numbers", pdfs: null },
          { id: "ch2", no: 2, name: "Polynomials", pdfs: null },
          { id: "ch3", no: 3, name: "Pair of Linear Equations in Two Variables", pdfs: null },
          { id: "ch4", no: 4, name: "Quadratic Equations", pdfs: null },
          { id: "ch5", no: 5, name: "Arithmetic Progressions", pdfs: null },
          { id: "ch6", no: 6, name: "Triangles", pdfs: null },
          { id: "ch7", no: 7, name: "Coordinate Geometry", pdfs: null },
          { id: "ch8", no: 8, name: "Introduction to Trigonometry", pdfs: null },
          { id: "ch9", no: 9, name: "Some Applications of Trigonometry", pdfs: null },
          { id: "ch10", no: 10, name: "Circles", pdfs: null },
          { id: "ch11", no: 11, name: "Areas Related to Circles", pdfs: null },
          { id: "ch12", no: 12, name: "Surface Areas and Volumes", pdfs: null },
          { id: "ch13", no: 13, name: "Statistics", pdfs: null },
          { id: "ch14", no: 14, name: "Probability", pdfs: null }
        ]
      }
    ]
  },
  {
    id: "sst",
    name: "Social Science",
    examKey: "sst",
    groups: [
      {
        id: "history",
        name: "History",
        chapters: [
          { id: "hist_ch1", no: 1, name: "The Rise of Nationalism in Europe", pdfs: null },
          { id: "hist_ch2", no: 2, name: "Nationalism in India", pdfs: null },
          { id: "hist_ch3", no: 3, name: "The Making of a Global World", pdfs: null },
          { id: "hist_ch4", no: 4, name: "The Age of Industrialisation", pdfs: null },
          { id: "hist_ch5", no: 5, name: "Print Culture and the Modern World", pdfs: null }
        ]
      },
      {
        id: "geography",
        name: "Geography",
        chapters: [
          { id: "geo_ch1", no: 1, name: "Resources and Development", pdfs: null },
          { id: "geo_ch2", no: 2, name: "Forest and Wildlife Resources", pdfs: null },
          { id: "geo_ch3", no: 3, name: "Water Resources", pdfs: null },
          { id: "geo_ch4", no: 4, name: "Agriculture", pdfs: null },
          { id: "geo_ch5", no: 5, name: "Minerals and Energy Resources", pdfs: null },
          { id: "geo_ch6", no: 6, name: "Manufacturing Industries", pdfs: null },
          { id: "geo_ch7", no: 7, name: "Life Lines of National Economy", pdfs: null }
        ]
      },
      {
        id: "civics",
        name: "Political Science (Civics)",
        chapters: [
          { id: "pol_ch1", no: 1, name: "Power Sharing", pdfs: null },
          { id: "pol_ch2", no: 2, name: "Federalism", pdfs: null },
          { id: "pol_ch3", no: 3, name: "Gender, Religion and Caste", pdfs: null },
          { id: "pol_ch4", no: 4, name: "Political Parties", pdfs: null },
          { id: "pol_ch5", no: 5, name: "Outcomes of Democracy", pdfs: null }
        ]
      },
      {
        id: "economics",
        name: "Economics",
        chapters: [
          { id: "eco_ch1", no: 1, name: "Development", pdfs: null },
          { id: "eco_ch2", no: 2, name: "Sectors of the Indian Economy", pdfs: null },
          { id: "eco_ch3", no: 3, name: "Money and Credit", pdfs: null },
          { id: "eco_ch4", no: 4, name: "Globalisation and the Indian Economy", pdfs: null },
          { id: "eco_ch5", no: 5, name: "Consumer Rights", pdfs: null }
        ]
      }
    ]
  }
  ,
  {
    id: "english", name: "English Language & Literature (184)", examKey: "english",
    groups: [
      { id: "english_reading", name: "Reading Skills", chapters: [
        { id: "eng_read_1", no: 1, name: "Unseen Discursive Passage", pdfs: null },
        { id: "eng_read_2", no: 2, name: "Case-Based Factual Passage", pdfs: null }
      ]},
      { id: "english_grammar", name: "Grammar", chapters: [
        { id: "eng_gram_1", no: 1, name: "Determiners", pdfs: null },
        { id: "eng_gram_2", no: 2, name: "Tenses", pdfs: null },
        { id: "eng_gram_3", no: 3, name: "Modals", pdfs: null },
        { id: "eng_gram_4", no: 4, name: "Subject–Verb Concord", pdfs: null },
        { id: "eng_gram_5", no: 5, name: "Reported Speech", pdfs: null }
      ]},
      { id: "english_writing", name: "Writing Skills", chapters: [
        { id: "eng_write_1", no: 1, name: "Formal Letter", pdfs: null },
        { id: "eng_write_2", no: 2, name: "Analytical Paragraph", pdfs: null }
      ]},
      { id: "first_flight_prose", name: "First Flight — Prose", chapters: [
        { id: "eng_ff_p1", no: 1, name: "A Letter to God", pdfs: null },
        { id: "eng_ff_p2", no: 2, name: "Nelson Mandela – Long Walk to Freedom", pdfs: null },
        { id: "eng_ff_p3", no: 3, name: "Stories About Flying", pdfs: null },
        { id: "eng_ff_p4", no: 4, name: "From the Diary of Anne Frank", pdfs: null },
        { id: "eng_ff_p5", no: 5, name: "Glimpses of India", pdfs: null },
        { id: "eng_ff_p6", no: 6, name: "Mijbil the Otter", pdfs: null },
        { id: "eng_ff_p7", no: 7, name: "Madam Rides the Bus", pdfs: null },
        { id: "eng_ff_p8", no: 8, name: "The Sermon at Benares", pdfs: null },
        { id: "eng_ff_p9", no: 9, name: "The Proposal", pdfs: null }
      ]},
      { id: "first_flight_poetry", name: "First Flight — Poems", chapters: [
        { id: "eng_ff_po1", no: 1, name: "Dust of Snow", pdfs: null },
        { id: "eng_ff_po2", no: 2, name: "Fire and Ice", pdfs: null },
        { id: "eng_ff_po3", no: 3, name: "A Tiger in the Zoo", pdfs: null },
        { id: "eng_ff_po4", no: 4, name: "How to Tell Wild Animals", pdfs: null },
        { id: "eng_ff_po5", no: 5, name: "The Ball Poem", pdfs: null },
        { id: "eng_ff_po6", no: 6, name: "Amanda!", pdfs: null },
        { id: "eng_ff_po7", no: 7, name: "The Trees", pdfs: null },
        { id: "eng_ff_po8", no: 8, name: "Fog", pdfs: null },
        { id: "eng_ff_po9", no: 9, name: "The Tale of Custard the Dragon", pdfs: null },
        { id: "eng_ff_po10", no: 10, name: "For Anne Gregory", pdfs: null }
      ]},
      { id: "footprints_without_feet", name: "Footprints Without Feet", chapters: [
        { id: "eng_fwf1", no: 1, name: "A Triumph of Surgery", pdfs: null },
        { id: "eng_fwf2", no: 2, name: "The Thief's Story", pdfs: null },
        { id: "eng_fwf3", no: 3, name: "The Midnight Visitor", pdfs: null },
        { id: "eng_fwf4", no: 4, name: "A Question of Trust", pdfs: null },
        { id: "eng_fwf5", no: 5, name: "Footprints Without Feet", pdfs: null },
        { id: "eng_fwf6", no: 6, name: "The Making of a Scientist", pdfs: null },
        { id: "eng_fwf7", no: 7, name: "The Necklace", pdfs: null },
        { id: "eng_fwf8", no: 8, name: "Bholi", pdfs: null },
        { id: "eng_fwf9", no: 9, name: "The Book that Saved the Earth", pdfs: null }
      ]},
      { id: "words_expressions", name: "Words and Expressions – II (Workbook)", chapters: [
        { id: "eng_we1", no: 1, name: "Workbook Unit 1", pdfs: null },
        { id: "eng_we2", no: 2, name: "Workbook Unit 2", pdfs: null },
        { id: "eng_we3", no: 3, name: "Workbook Unit 3", pdfs: null },
        { id: "eng_we4", no: 4, name: "Workbook Unit 4", pdfs: null },
        { id: "eng_we7", no: 7, name: "Workbook Unit 7", pdfs: null },
        { id: "eng_we8", no: 8, name: "Workbook Unit 8", pdfs: null },
        { id: "eng_we9", no: 9, name: "Workbook Unit 9", pdfs: null },
        { id: "eng_we10", no: 10, name: "Workbook Unit 10", pdfs: null },
        { id: "eng_we11", no: 11, name: "Workbook Unit 11", pdfs: null }
      ]}
    ]
  },
  {
    id: "hindi_a", name: "Hindi Course A (002)", examKey: "hindi_a",
    groups: [
      { id: "hindi_a_prose", name: "क्षितिज भाग–2 — गद्य खंड", chapters: [
        { id: "hin_prose_1", no: 1, name: "नेताजी का चश्मा", pdfs: null },
        { id: "hin_prose_2", no: 2, name: "बालगोबिन भगत", pdfs: null },
        { id: "hin_prose_3", no: 3, name: "लखनवी अंदाज़", pdfs: null },
        { id: "hin_prose_4", no: 4, name: "एक कहानी यह भी", pdfs: null },
        { id: "hin_prose_5", no: 5, name: "नौबतखाने में इबादत", pdfs: null },
        { id: "hin_prose_6", no: 6, name: "संस्कृति", pdfs: null }
      ]},
      { id: "hindi_a_poetry", name: "क्षितिज भाग–2 — काव्य खंड", chapters: [
        { id: "hin_poem_1", no: 1, name: "सूरदास के पद", pdfs: null },
        { id: "hin_poem_2", no: 2, name: "राम–लक्ष्मण–परशुराम संवाद", pdfs: null },
        { id: "hin_poem_3", no: 3, name: "आत्मकथ्य", pdfs: null },
        { id: "hin_poem_4", no: 4, name: "उत्साह और अट नहीं रही है", pdfs: null },
        { id: "hin_poem_5", no: 5, name: "यह दंतुरित मुस्कान और फसल", pdfs: null },
        { id: "hin_poem_6", no: 6, name: "संगतकार", pdfs: null }
      ]},
      { id: "hindi_a_critika", name: "कृतिका भाग–2", chapters: [
        { id: "hin_critika_1", no: 1, name: "माता का आँचल", pdfs: null },
        { id: "hin_critika_2", no: 2, name: "साना-साना हाथ जोड़ि", pdfs: null },
        { id: "hin_critika_3", no: 3, name: "मैं क्यों लिखता हूँ", pdfs: null }
      ]},
      { id: "hindi_a_grammar", name: "व्यावहारिक व्याकरण", chapters: [
        { id: "hin_gram_1", no: 1, name: "रचना के आधार पर वाक्य भेद", pdfs: null },
        { id: "hin_gram_2", no: 2, name: "वाच्य", pdfs: null },
        { id: "hin_gram_3", no: 3, name: "पद परिचय", pdfs: null },
        { id: "hin_gram_4", no: 4, name: "अलंकार", pdfs: null }
      ]},
      { id: "hindi_a_writing", name: "रचनात्मक लेखन", chapters: [
        { id: "hin_write_1", no: 1, name: "अनुच्छेद लेखन", pdfs: null },
        { id: "hin_write_2", no: 2, name: "पत्र लेखन", pdfs: null },
        { id: "hin_write_3", no: 3, name: "स्ववृत्त / ई-मेल लेखन", pdfs: null },
        { id: "hin_write_4", no: 4, name: "विज्ञापन / संदेश लेखन", pdfs: null }
      ]},
      { id: "hindi_a_reading", name: "अपठित बोध", chapters: [
        { id: "hin_read_1", no: 1, name: "अपठित गद्यांश", pdfs: null },
        { id: "hin_read_2", no: 2, name: "अपठित काव्यांश", pdfs: null }
      ]}
    ]
  },
  {
    id: "it402", name: "Information Technology (402)", examKey: "it402",
    groups: [
      { id: "it402_employability", name: "Part A — Employability Skills", chapters: [
        { id: "it_emp_1", no: 1, name: "Communication Skills–II", pdfs: null },
        { id: "it_emp_2", no: 2, name: "Self-Management Skills–II", pdfs: null },
        { id: "it_emp_3", no: 3, name: "ICT Skills–II", pdfs: null },
        { id: "it_emp_4", no: 4, name: "Entrepreneurial Skills–II", pdfs: null },
        { id: "it_emp_5", no: 5, name: "Green Skills–II", pdfs: null }
      ]},
      { id: "it402_writer", name: "Part B — Digital Documentation (LibreOffice Writer)", chapters: [
        { id: "it_writer_1", no: 1, name: "Introduction to Styles", pdfs: null },
        { id: "it_writer_2", no: 2, name: "Working with Images", pdfs: null },
        { id: "it_writer_3", no: 3, name: "Advanced Features of Writer", pdfs: null }
      ]},
      { id: "it402_calc", name: "Part B — Electronic Spreadsheet (LibreOffice Calc)", chapters: [
        { id: "it_calc_4", no: 4, name: "Analyse Data Using Scenarios and Goal Seek", pdfs: null },
        { id: "it_calc_5", no: 5, name: "Using Macros in Spreadsheet", pdfs: null },
        { id: "it_calc_6", no: 6, name: "Linking Spreadsheet Data", pdfs: null },
        { id: "it_calc_7", no: 7, name: "Share and Review a Spreadsheet", pdfs: null }
      ]},
      { id: "it402_base", name: "Part B — Database Management System (LibreOffice Base)", chapters: [
        { id: "it_base_8", no: 8, name: "Introduction to Database Management System", pdfs: null },
        { id: "it_base_9", no: 9, name: "Starting with LibreOffice Base", pdfs: null },
        { id: "it_base_10", no: 10, name: "Working with Multiple Tables", pdfs: null },
        { id: "it_base_11", no: 11, name: "Queries in Base", pdfs: null },
        { id: "it_base_12", no: 12, name: "Forms and Reports", pdfs: null }
      ]},
      { id: "it402_workplace", name: "Part B — Maintain Healthy, Safe and Secure Working Environment", chapters: [
        { id: "it_safe_13", no: 13, name: "Health, Safety and Security at Workplace", pdfs: null },
        { id: "it_safe_14", no: 14, name: "Workplace Quality Measures", pdfs: null },
        { id: "it_safe_15", no: 15, name: "Prevent Accidents and Emergencies", pdfs: null }
      ]},
      { id: "it402_practical", name: "Practical & Project Work", chapters: [
        { id: "it_practical_1", no: 1, name: "Practical Examination & Viva Voce", pdfs: null },
        { id: "it_practical_2", no: 2, name: "Project Work / Field Visit", pdfs: null },
        { id: "it_practical_3", no: 3, name: "Portfolio / Practical File", pdfs: null }
      ]}
    ]
  }

];

if (typeof window !== "undefined") {
  window.CLASS_10 = CLASS_10;
}

const CLASS_10_RESOURCES = {
  science: [
    { title: "Competency Focused Practice Questions — Vol 1", path: "assets/pdfs/class10/science/cfpq-vol1.pdf" },
    { title: "Competency Focused Practice Questions — Vol 2", path: "assets/pdfs/class10/science/cfpq-vol2.pdf" }
  ],
  maths: [
    { title: "Competency Focused Practice Questions — Vol 1", path: "assets/pdfs/class10/maths/cfpq-vol1.pdf" },
    { title: "Competency Focused Practice Questions — Vol 2", path: "assets/pdfs/class10/maths/cfpq-vol2.pdf" },
    { title: "Competency Focused Practice Questions — Vol 3", path: "assets/pdfs/class10/maths/cfpq-vol3.pdf" },
    { title: "Competency Focused Practice Questions — Vol 4", path: "assets/pdfs/class10/maths/cfpq-vol4.pdf" }
  ],
  sst: [
    { title: "Competency Focused Practice Questions — Vol 1", path: "assets/pdfs/class10/sst/cfpq-vol1.pdf" },
    { title: "Competency Focused Practice Questions — Vol 2", path: "assets/pdfs/class10/sst/cfpq-vol2.pdf" }
  ],
  english: [],
  hindi_a: [],
  it402: []
};

if (typeof window !== "undefined") {
  window.CLASS_10_RESOURCES = CLASS_10_RESOURCES;
}

const CBSE_PYQ_PORTAL_URL = "https://www.cbse.gov.in/cbsenew/question-paper.html";

if (typeof window !== "undefined") {
  window.CBSE_PYQ_PORTAL_URL = CBSE_PYQ_PORTAL_URL;
}
