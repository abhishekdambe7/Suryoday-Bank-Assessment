export const subjects = [
  { key: 'physics', label: 'Physics' },
  { key: 'chemistry', label: 'Chemistry' },
  { key: 'mathematics', label: 'Mathematics' },
  { key: 'biology', label: 'Biology' },
  { key: 'accountancy', label: 'Accountancy' },
  { key: 'businessStudies', label: 'Business Studies' },
  { key: 'economics', label: 'Economics' },
  { key: 'history', label: 'History' },
  { key: 'geography', label: 'Geography' },
  { key: 'politicalScience', label: 'Political Science' },
  { key: 'psychology', label: 'Psychology' },
  { key: 'sociology', label: 'Sociology' },
  { key: 'english', label: 'English' },
];

export const courseGroups = [
  {
    label: 'Engineering',
    courses: [
      'Computer Science Engineering',
      'Mechanical Engineering',
      'Electrical Engineering',
      'Civil Engineering',
      'Electronics and Communication Engineering',
    ],
  },
  {
    label: 'Medicine',
    courses: ['MBBS', 'BDS', 'BAMS', 'BHMS', 'BPT'],
  },
  {
    label: 'Commerce',
    courses: ['B.Com', 'BBA', 'BBM', 'CA'],
  },
  {
    label: 'Humanities',
    courses: [
      'BA in History',
      'BA in Psychology',
      'BA in Sociology',
      'BA in Political Science',
      'BA in English',
    ],
  },
];

export const engineeringCutoffs = {
  'Computer Science Engineering': 75,
  'Mechanical Engineering': 70,
  'Electrical Engineering': 70,
  'Civil Engineering': 65,
  'Electronics and Communication Engineering': 70,
};

export const medicineCutoffs = {
  MBBS: 85,
  BDS: 80,
  BAMS: 75,
  BHMS: 75,
  BPT: 70,
};

export const courseRequiredSubjects = {
  'Computer Science Engineering': ['physics', 'chemistry', 'mathematics'],
  'Mechanical Engineering': ['physics', 'chemistry', 'mathematics'],
  'Electrical Engineering': ['physics', 'chemistry', 'mathematics'],
  'Civil Engineering': ['physics', 'chemistry', 'mathematics'],
  'Electronics and Communication Engineering': ['physics', 'chemistry', 'mathematics'],
  MBBS: ['physics', 'chemistry', 'biology'],
  BDS: ['physics', 'chemistry', 'biology'],
  BAMS: ['physics', 'chemistry', 'biology'],
  BHMS: ['physics', 'chemistry', 'biology'],
  BPT: ['physics', 'chemistry', 'biology'],
  'B.Com': ['accountancy', 'businessStudies', 'economics'],
  BBA: ['accountancy', 'businessStudies', 'economics'],
  BBM: ['accountancy', 'businessStudies', 'economics'],
  CA: ['accountancy', 'businessStudies', 'economics'],
  'BA in History': ['history', 'politicalScience', 'geography'],
  'BA in Psychology': ['psychology', 'sociology', 'english'],
  'BA in Sociology': ['sociology', 'politicalScience', 'history'],
  'BA in Political Science': ['politicalScience', 'history', 'geography'],
  'BA in English': ['english', 'history', 'politicalScience'],
};

export function isKnownCourse(courseName) {
  return courseGroups.some((group) => group.courses.includes(courseName));
}
