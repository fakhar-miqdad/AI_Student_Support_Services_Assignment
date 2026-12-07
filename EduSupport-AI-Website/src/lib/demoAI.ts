export interface DemoResponse {
  answer: string;
  topics: string[];
}

function matchesTopic(message: string, keywords: string[]): boolean {
  return keywords.some((k) => {
    const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, (ch) => '\\' + ch);
    return new RegExp('(^|[^a-z0-9])' + escaped + '([^a-z0-9]|$)', 'i').test(message);
  });
}

type Subject = 'ai' | 'python' | 'math' | 'recursion' | 'big-o' | 'sql' | 'data structures' | null;

function detectSubject(m: string): Subject {
  if (
    matchesTopic(m, [
      'artificial intelligence',
      'ai',
      'machine learning',
      'deep learning',
      'neural network',
      'chatgpt',
      'chatbot',
    ])
  ) {
    return 'ai';
  }
  if (matchesTopic(m, ['python'])) return 'python';
  if (
    matchesTopic(m, [
      'math',
      'maths',
      'mathematics',
      'calculus',
      'derivative',
      'integral',
      'integration',
      'algebra',
      'probability',
      'statistics',
      'matrix',
      'matrices',
      'linear algebra',
      'geometry',
      'trigonometry',
    ])
  ) {
    return 'math';
  }
  if (matchesTopic(m, ['recursion', 'recursive'])) return 'recursion';
  if (matchesTopic(m, ['big-o', 'big o', 'complexity', 'algorithm'])) return 'big-o';
  if (matchesTopic(m, ['sql', 'database', 'join', 'normalization'])) return 'sql';
  if (matchesTopic(m, ['data structure', 'linked list', 'tree', 'stack', 'queue'])) {
    return 'data structures';
  }
  return null;
}

type KnownSubject = Exclude<Subject, null>;

const subjectNames: Record<KnownSubject, string> = {
  ai: 'Artificial Intelligence',
  python: 'Python',
  math: 'mathematics',
  recursion: 'recursion',
  'big-o': 'Big-O notation',
  sql: 'SQL and databases',
  'data structures': 'data structures',
};

function subjectExplanation(subject: KnownSubject): string {
  switch (subject) {
    case 'ai':
      return 'Artificial Intelligence (AI) means making computers do tasks that normally need human thinking, such as understanding language, recognizing pictures or making decisions. Instead of giving the computer fixed rules for everything, we usually let it learn patterns from lots of examples \u2014 this is called machine learning. Two real-life examples you already use: (1) Email spam filtering \u2014 your inbox studies millions of emails that people marked as spam, learns the patterns (odd links, certain phrases), and automatically moves new spam out of your inbox. (2) Voice assistants like Siri or Google Assistant \u2014 they convert your speech to text, then use AI models trained on huge amounts of language to work out what you asked and respond, which is why they improve over time.';
    case 'python':
      return 'Python is a programming language known for simple, readable syntax, which is why most universities use it for a first programming course. You write instructions line by line and the computer runs them top to bottom, and it comes with a huge library of ready-made tools. Here is a complete, simple example \u2014 a program that greets a student and adds two marks:\n\nname = "Sara"\nmarks1 = 18\nmarks2 = 15\ntotal = marks1 + marks2\nprint("Hello, " + name)\nprint("Total marks:", total)\n\nRunning this prints: Hello, Sara on the first line and Total marks: 33 on the second. Notice there is no setup or boilerplate \u2014 that simplicity is exactly why Python is popular for data science, automation and AI as well.';
    case 'math':
      return 'Mathematics is best learned by connecting each new rule to a concrete example. Three core ideas cover most first-year courses: (1) Algebra \u2014 solving equations by doing the same operation to both sides, e.g. for 2x + 3 = 11, subtract 3 from both sides to get 2x = 8, then divide by 2 to get x = 4. (2) Calculus \u2014 the derivative measures how fast something changes: if a car\u2019s distance is d(t) = 5t\u00b2, the derivative d\u2032(t) = 10t is its speed at time t. (3) Probability \u2014 the chance of an event is favorable outcomes over total outcomes: a coin has a 1/2 chance of heads, and rolling an even number on a die is 3/6 = 1/2. When revising, always redo one worked example by hand before attempting practice problems.';
    case 'recursion':
      return 'Recursion is when a function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs two things: a base case that stops the calls, and a recursive step that moves toward the base case. For example, computing factorial(n) works as: if n is 0 or 1, return 1 (base case); otherwise return n * factorial(n - 1). A good study strategy is to trace one example by hand, writing each call on paper, until the "unwinding" feels natural.';
    case 'big-o':
      return 'Big-O notation describes how an algorithm\u2019s running time grows as the input grows. O(1) means constant time (e.g. array access), O(log n) means the input halves each step (e.g. binary search), O(n) means a single pass (e.g. linear search), and O(n\u00b2) usually means nested loops over the same data (e.g. bubble sort). For exam prep, practice identifying the loop structure first: one loop over n is O(n), a loop inside a loop is usually O(n\u00b2).';
    case 'sql':
      return 'Databases store data in tables, and SQL is the language used to query them. The most useful concept is the JOIN: an INNER JOIN returns rows that match in both tables, while a LEFT JOIN keeps every row from the first table even if there is no match. Normalization is the process of organizing tables to avoid repeating data \u2014 aim to understand 1NF (atomic values), 2NF (no partial dependencies) and 3NF (no transitive dependencies) for exams.';
    case 'data structures':
      return 'Core data structures to master: an array stores items contiguously for fast index access; a linked list stores nodes with pointers for fast insertion; a stack is last-in-first-out (undo history); a queue is first-in-first-out (print jobs); and a binary search tree keeps sorted values so each comparison halves the search space. For each one, learn the time complexity of insert, search and delete \u2014 that comparison is a very common exam question.';
  }
}

export function getAcademicDemoResponse(message: string): DemoResponse {
  const m = message.toLowerCase();
  const subject = detectSubject(m);

  // Study-plan intent is checked first so questions like "make a study plan for
  // my AI exam" get a plan, but the plan is tailored to the detected subject.
  const wantsPlan = matchesTopic(m, [
    'study plan',
    'revision',
    'revise',
    'exam',
    'prepare',
    'preparing',
    'prep',
  ]);
  if (wantsPlan) {
    const focus =
      subject === null
        ? 'Start by collecting your lecture notes and past papers, then list every topic and rate your confidence in each.'
        : `Since you are focusing on ${subjectNames[subject]}, start by listing its topics from your lecture notes and rating your confidence in each.`;
    return {
      answer: `Here is a simple 5-day study plan you can adapt: Day 1 \u2014 ${focus} Day 2\u20133 \u2014 study your two weakest topics first using active recall: read, close the notes, write what you remember, then check. Day 4 \u2014 attempt a past paper or practice questions under timed conditions. Day 5 \u2014 review your mistakes and re-test only the topics you got wrong. Short daily sessions of 45\u201350 minutes with breaks work better than one long cramming session.`,
      topics: subject ? ['study plan', subject] : ['study plan'],
    };
  }

  if (subject) {
    return {
      answer: subjectExplanation(subject),
      topics: [subject],
    };
  }

  return {
    answer:
      'That is a great academic question. As a demo assistant, I can give general study guidance: break the topic into its core definitions, work through one worked example by hand, then try a practice problem without notes. I have detailed sample answers for questions about Artificial Intelligence, Python, mathematics, recursion, Big-O notation, SQL and data structures \u2014 ask about one of those for a more specific explanation. When a real AI service is connected later, this response would be replaced by a live one.',
    topics: ['general study guidance'],
  };
}

export function getHelpdeskDemoResponse(message: string): DemoResponse {
  const m = message.toLowerCase();
  if (matchesTopic(m, ['admission', 'apply', 'application', 'enroll'])) {
    return {
      answer:
        'Demo answer: admissions generally involve submitting an application form with your academic transcripts, meeting the stated entry requirements, and completing any orientation steps after acceptance. For your college\u2019s exact dates and requirements, please check the official admissions office page or submit a support request on this page so the right office can follow up.',
      topics: ['admissions'],
    };
  }
  if (matchesTopic(m, ['fee', 'tuition', 'payment', 'pay'])) {
    return {
      answer:
        'Demo answer: colleges typically offer several tuition payment options, such as a single payment per term or an installment plan, and fee deadlines are usually published at the start of each term. For your exact fee statement and deadlines, contact the finance office or submit a support request here and the right office will follow up.',
      topics: ['fees'],
    };
  }
  if (matchesTopic(m, ['scholarship', 'financial aid', 'grant'])) {
    return {
      answer:
        'Demo answer: scholarships are usually awarded on academic merit or financial need, and most require a short application with your grades and sometimes an essay. Check the scholarship bulletin board and the official student affairs page for what is currently open, or submit a support request so the correct office can advise you.',
      topics: ['scholarships'],
    };
  }
  if (matchesTopic(m, ['library', 'lab', 'wifi', 'id card', 'hostel', 'transport'])) {
    return {
      answer:
        'Demo answer: most campus services \u2014 library access, computer labs, campus WiFi and your student ID card \u2014 are arranged through the student services desk, usually in the main administration building. If you tell me more about which service you need, or submit a support request, the appropriate office will be notified.',
      topics: ['campus services'],
    };
  }
  return {
    answer:
      'Demo answer: I can help with general questions about admissions, fees, scholarships and campus services. For anything specific to your college, please use the support request form below and the student support office will follow up with an official answer.',
    topics: ['general help'],
  };
}

export interface CareerInput {
  degree: string;
  interests: string;
  skills: string;
}

export interface CareerSuggestion {
  title: string;
  match: string;
  why: string;
}

export interface CareerPlan {
  suggestions: CareerSuggestion[];
  skills: string[];
  interviewTips: string[];
}

export function getCareerDemoPlan(input: CareerInput): CareerPlan {
  const combined = `${input.degree} ${input.interests} ${input.skills}`.toLowerCase();

  const all: Record<string, CareerSuggestion & { keywords: string[] }> = {
    swe: {
      title: 'Software Engineer',
      match: 'Strong match',
      why: 'Your programming skills and technical degree align directly with building and maintaining software products.',
      keywords: ['computer', 'software', 'code', 'programming', 'developer'],
    },
    web: {
      title: 'Web / Full-Stack Developer',
      match: 'Strong match',
      why: 'An interest in building things users can see and touch maps well to front-end and full-stack roles.',
      keywords: ['web', 'frontend', 'front-end', 'design', 'ui'],
    },
    data: {
      title: 'Data Analyst / Data Scientist',
      match: 'Good match',
      why: 'Combining math or statistics interests with programming points toward working with data and analytics.',
      keywords: ['data', 'statistics', 'math', 'analytics', 'machine learning', 'ai'],
    },
    security: {
      title: 'Cybersecurity Analyst',
      match: 'Good match',
      why: 'An interest in how systems work \u2014 and how they break \u2014 is the foundation of a security career.',
      keywords: ['security', 'network', 'hacking', 'cyber'],
    },
    pm: {
      title: 'Technical Product Manager',
      match: 'Worth exploring',
      why: 'Strong communication plus a technical background fits roles that bridge engineering and business.',
      keywords: ['management', 'leadership', 'business', 'communication', 'teamwork'],
    },
    support: {
      title: 'IT Support / DevOps Engineer',
      match: 'Worth exploring',
      why: 'Enjoying troubleshooting and infrastructure leads well into keeping systems running reliably.',
      keywords: ['troubleshoot', 'infrastructure', 'cloud', 'devops', 'linux'],
    },
  };

  const scored = Object.values(all)
    .map((c) => ({
      title: c.title,
      match: c.match,
      why: c.why,
      score: c.keywords.reduce((n, k) => n + (combined.includes(k) ? 1 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score);

  const suggestions = scored.slice(0, 3);

  const skills = [
    'Strengthen one programming language deeply (e.g. Python or JavaScript) beyond coursework',
    'Build 2\u20133 portfolio projects on GitHub that solve real problems',
    'Learn Git and collaboration workflows \u2014 every team uses them',
    (combined.includes('data') || combined.includes('math')
      ? 'Practice SQL and a data tool like Excel or Pandas weekly'
      : 'Practice explaining technical topics simply \u2014 it doubles your interview performance'),
  ];

  const interviewTips = [
    'Use the STAR method (Situation, Task, Action, Result) to structure answers about projects and teamwork',
    'Prepare a 60-second introduction: degree, one standout project, and the role you want',
    'Be ready to walk through one project end-to-end, including problems you hit and how you fixed them',
    'Ask the interviewer two thoughtful questions about the team\u2019s work \u2014 it shows genuine interest',
  ];

  return { suggestions, skills, interviewTips };
}
