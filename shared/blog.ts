export type BlogPost = { slug:string; category:string; title:string; description:string; sections:[string,string][]; sources:{label:string;url:string}[]; related:string };

// Editorial articles only. Review official sources and claims before publishing additions.
export const posts: BlogPost[] = [
  {
    "slug": "understanding-assam-school-education",
    "category": "Education landscape",
    "title": "Understanding Assam’s school education landscape",
    "description": "A practical introduction to school boards, learning resources and language of instruction for families and tutors in Assam.",
    "sections": [
      [
        "Start with the school and syllabus",
        "Assam’s education landscape cannot be understood through a single syllabus or language. Families should confirm the school’s board, prescribed books and medium of instruction before arranging supplementary tuition. A tutor who is comfortable with a topic may still need to adapt their approach to the learner’s textbook and examination format."
      ],
      [
        "What happened to SEBA and AHSEC?",
        "The Assam State School Education Board (ASSEB) now has two divisions: Division I, formerly SEBA, and Division II, formerly AHSEC. Families may still encounter the older names when looking for resources. Use the official board website to check which division applies to the learner and verify the current syllabus and announcements."
      ],
      [
        "Make use of existing learning resources",
        "SCERT Assam publishes textbook information, while its DIKSHA resources provide digital learning materials linked to selected textbooks. Before paying for additional books or lessons, ask the school what is already available and whether the learner needs help understanding or applying those materials."
      ],
      [
        "Where private tuition fits",
        "Tuition should complement classroom learning rather than automatically replace it. A useful first session identifies a specific gap, such as reading comprehension, fractions or exam writing. Agree on how progress will be measured and revisit whether additional lessons are still necessary."
      ]
    ],
    "sources": [
      {
        "label": "Assam State School Education Board",
        "url": "https://asseb.in/"
      },
      {
        "label": "SCERT Assam textbook resources",
        "url": "https://scert.assam.gov.in/portlet-innerpage/books"
      },
      {
        "label": "SCERT Assam DIKSHA resources",
        "url": "https://scert.assam.gov.in/frontimpotentdata/diksha-and-energized-textbook"
      }
    ],
    "related": "/tutors/guwahati"
  },
  {
    "slug": "home-tuition-beyond-guwahati",
    "category": "Tuition landscape",
    "title": "Home tuition beyond Guwahati: planning around local needs",
    "description": "What families and independent tutors should consider when arranging tuition in different communities across Assam.",
    "sections": [
      [
        "Local context matters",
        "Arranging tuition in a city neighbourhood can involve different practical constraints from arranging it in a smaller town or village. Availability, journey length, teaching language and connectivity need to be checked locally rather than assumed from a city-wide or statewide average. This is a planning guide, not a survey of tutor supply."
      ],
      [
        "Build a schedule that can actually work",
        "Ask the teacher and family to agree on travel time, lesson duration, cancellation expectations and a realistic weekly schedule. During periods of disrupted travel, decide in advance whether a lesson can be rescheduled or whether both parties have the resources for a remote session."
      ],
      [
        "Choose the right format",
        "One-to-one lessons allow focused attention; small groups can work when learners share similar goals and levels. Remote sessions may reduce travel but require a suitable device and connection. Test the format before committing to a long schedule."
      ],
      [
        "Keep the learning goal central",
        "Assess whether the learner can explain and apply a concept independently. A short set of practice tasks and regular feedback may be more useful than simply increasing tuition hours. Shikshak’s current discovery guides focus on Guwahati; availability elsewhere should not be assumed."
      ]
    ],
    "sources": [],
    "related": "/tutors/guwahati"
  },
  {
    "slug": "supporting-multilingual-learners-assam",
    "category": "Learning & teaching",
    "title": "Supporting multilingual learners in Assam",
    "description": "Practical strategies for tutors working across home languages, school mediums and subject vocabulary.",
    "sections": [
      [
        "Ask before assuming",
        "Find out which language the learner uses at home, which language is used at school and which language they prefer for difficult explanations. Do not assume that every child in Assam has the same linguistic background or that conversational confidence automatically means confidence with academic vocabulary."
      ],
      [
        "Connect concepts to familiar language",
        "A tutor can introduce a concept using familiar examples, then help the student learn the terminology required by the textbook. Ask the learner to explain the idea back in their own words before practising written answers in the expected examination language."
      ],
      [
        "Use suitable materials",
        "SCERT Assam’s DIKSHA page describes learning resources in multiple languages, including Assamese, English, Bodo, Bengali and Hindi. Check the grade, topic and language of a resource before using it. The school textbook remains a useful reference for terminology and expected depth."
      ],
      [
        "Measure understanding, not accent",
        "Track progress through independent problem-solving, reading comprehension and accurate written explanations. Correct misunderstandings respectfully. When a language barrier makes it difficult to assess a subject, involve the family and agree on a practical approach."
      ]
    ],
    "sources": [
      {
        "label": "SCERT Assam DIKSHA",
        "url": "https://scert.assam.gov.in/portlet-innerpage/diksha"
      }
    ],
    "related": "/tutors/guwahati/english"
  },
  {
    "slug": "hslc-higher-secondary-study-planning",
    "category": "Exams & study",
    "title": "A practical study plan for HSLC and higher secondary learners in Assam",
    "description": "Build a manageable revision routine around the current syllabus, practice papers and specific learning gaps.",
    "sections": [
      [
        "Confirm the exam requirements",
        "Begin with the current syllabus and examination instructions from the learner’s school and the relevant ASSEB division. Do not rely on a previous year’s timetable or assume that the pattern remains unchanged. Use official announcements when planning dates."
      ],
      [
        "Diagnose the gaps",
        "List each subject and identify chapters the learner can explain, those requiring practice and those requiring new instruction. Use recent school assessments and sample problems as evidence. Prioritise recurring mistakes and prerequisite concepts."
      ],
      [
        "Plan a weekly cycle",
        "Set realistic blocks for revision, independent problem-solving and feedback. Include breaks and time to review errors. For a numerical subject, practise showing the full working; for written subjects, use timed responses and review clarity. Revisit difficult topics rather than simply moving through a checklist."
      ],
      [
        "Make tuition targeted",
        "Share the study plan with the tutor and agree on the specific tasks to cover in each session. Track whether the student can complete similar questions without help. Avoid promises of guaranteed marks or results."
      ]
    ],
    "sources": [
      {
        "label": "ASSEB official information and announcements",
        "url": "https://asseb.in/"
      }
    ],
    "related": "/tutors/guwahati/class-10"
  }
];
export const blogPaths = ['/blog', ...posts.map(p=>'/blog/'+p.slug)];
