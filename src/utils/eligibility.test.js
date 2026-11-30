import { allCourses, evaluateCourse, evaluateEligibility } from './eligibility';
import { courseRequiredSubjects, isKnownCourse } from './courseData';

const engineeringStudent = {
  physics: 80,
  chemistry: 80,
  mathematics: 80,
  biology: 40,
  accountancy: 50,
  businessStudies: 50,
  economics: 50,
  history: 50,
  psychology: 50,
  sociology: 50,
  politicalScience: 50,
  english: 50,
  geography: 50,
  jeeQualified: true,
  neetQualified: false,
  desiredCourse: 'Computer Science Engineering',
};

test('eligible engineering student meets cutoff and JEE requirement', () => {
  expect(evaluateCourse(engineeringStudent, 'Computer Science Engineering').eligible).toBe(true);
});

test('engineering student is rejected without JEE', () => {
  const result = evaluateCourse({ ...engineeringStudent, jeeQualified: false }, 'Computer Science Engineering');
  expect(result.eligible).toBe(false);
  expect(result.reason).toMatch(/JEE/);
});

test('engineering student is rejected below cutoff', () => {
  const result = evaluateCourse({ ...engineeringStudent, physics: 60, chemistry: 60, mathematics: 60 }, 'Computer Science Engineering');
  expect(result.eligible).toBe(false);
  expect(result.reason).toMatch(/75%/);
});

test('eligible medical student requires NEET and 85 percent', () => {
  const student = { ...engineeringStudent, physics: 90, chemistry: 90, biology: 90, neetQualified: true, desiredCourse: 'MBBS' };
  expect(evaluateCourse(student, 'MBBS').eligible).toBe(true);
});

test('commerce has subject requirements without a numerical cutoff', () => {
  const student = { ...engineeringStudent, accountancy: 40, businessStudies: 40, economics: 40, desiredCourse: 'B.Com' };
  expect(evaluateCourse(student, 'B.Com').eligible).toBe(true);
});

test('humanities has required subjects and no invented cutoff', () => {
  const student = { ...engineeringStudent, history: 40, politicalScience: 40, geography: 40, desiredCourse: 'BA in History' };
  expect(evaluateCourse(student, 'BA in History').eligible).toBe(true);
});

test('missing required marks are distinguished clearly', () => {
  const student = { ...engineeringStudent, mathematics: null };
  expect(evaluateCourse(student, 'Computer Science Engineering').reason).toMatch(/Missing required subject marks/);
});

test('ineligible result recommends only qualifying courses', () => {
  const student = { ...engineeringStudent, jeeQualified: false, accountancy: 50, businessStudies: 50, economics: 50 };
  const result = evaluateEligibility(student);
  expect(result.eligible).toBe(false);
  expect(result.recommendedCourses.length).toBeLessThanOrEqual(3);
  expect(result.recommendedCourses).not.toContain('Computer Science Engineering');
});

test.each([
  ['Computer Science Engineering', 75, 'jeeQualified'],
  ['Mechanical Engineering', 70, 'jeeQualified'],
  ['Electrical Engineering', 70, 'jeeQualified'],
  ['Civil Engineering', 65, 'jeeQualified'],
  ['Electronics and Communication Engineering', 70, 'jeeQualified'],
  ['MBBS', 85, 'neetQualified'],
  ['BDS', 80, 'neetQualified'],
  ['BAMS', 75, 'neetQualified'],
  ['BHMS', 75, 'neetQualified'],
  ['BPT', 70, 'neetQualified'],
])('%s accepts exactly its required average cutoff', (course, cutoff, examKey) => {
  const student = {
    ...engineeringStudent,
    desiredCourse: course,
    jeeQualified: examKey === 'jeeQualified',
    neetQualified: examKey === 'neetQualified',
    physics: cutoff,
    chemistry: cutoff,
    mathematics: cutoff,
    biology: cutoff,
  };
  expect(evaluateCourse(student, course).eligible).toBe(true);
});

test('Commerce and Humanities do not require JEE or NEET or invent a cutoff', () => {
  const student = {
    ...engineeringStudent,
    jeeQualified: false,
    neetQualified: false,
    accountancy: 0,
    businessStudies: 0,
    economics: 0,
  };
  expect(evaluateCourse(student, 'B.Com').eligible).toBe(true);
});

test('all 19 predefined courses have required-subject rules', () => {
  expect(allCourses).toHaveLength(19);
  allCourses.forEach((course) => {
    expect(isKnownCourse(course)).toBe(true);
    expect(courseRequiredSubjects[course]).toHaveLength(3);
  });
  expect(courseRequiredSubjects['BA in Psychology']).toEqual(['psychology', 'sociology', 'english']);
  expect(courseRequiredSubjects['BA in Sociology']).toEqual(['sociology', 'politicalScience', 'history']);
  expect(courseRequiredSubjects['BA in Political Science']).toEqual(['politicalScience', 'history', 'geography']);
  expect(courseRequiredSubjects['BA in English']).toEqual(['english', 'history', 'politicalScience']);
});

test('medicine requires NEET qualification', () => {
  const student = {
    ...engineeringStudent,
    desiredCourse: 'BDS',
    physics: 90,
    chemistry: 90,
    biology: 90,
    neetQualified: false,
  };
  const result = evaluateCourse(student, 'BDS');
  expect(result.eligible).toBe(false);
  expect(result.reason).toMatch(/NEET/);
});

test('recommendations are qualifying, exclude selected course, and are limited to three', () => {
  const student = {
    ...engineeringStudent,
    physics: 80,
    chemistry: 80,
    mathematics: 80,
    jeeQualified: false,
    desiredCourse: 'Computer Science Engineering',
  };
  const result = evaluateEligibility(student);
  expect(result.recommendedCourses).toHaveLength(3);
  expect(result.recommendedCourses).not.toContain(student.desiredCourse);
  result.recommendedCourses.forEach((course) => {
    expect(evaluateCourse(student, course).eligible).toBe(true);
  });
});

test('invalid numeric types and whitespace marks are rejected by eligibility logic', () => {
  const result = evaluateCourse(
    { ...engineeringStudent, physics: true },
    'Computer Science Engineering'
  );
  expect(result.eligible).toBe(false);
  expect(result.reason).toMatch(/Invalid marks/);

  const missing = evaluateCourse(
    { ...engineeringStudent, physics: ' ' },
    'Computer Science Engineering'
  );
  expect(missing.eligible).toBe(false);
  expect(missing.reason).toMatch(/Missing required/);
});

test('out-of-range marks are invalid and missing marks take precedence', () => {
  const invalid = evaluateCourse(
    { ...engineeringStudent, physics: 101 },
    'Computer Science Engineering'
  );
  expect(invalid.reason).toBe(
    'Invalid marks for: physics. Marks must be between 0 and 100.'
  );

  const missing = evaluateCourse(
    { ...engineeringStudent, physics: 101, mathematics: '' },
    'Computer Science Engineering'
  );
  expect(missing.reason).toBe('Missing required subject marks: mathematics.');
});

test('no course is recommended when the student has no eligible alternatives', () => {
  const student = {
    ...engineeringStudent,
    desiredCourse: 'Computer Science Engineering',
    jeeQualified: false,
    accountancy: null,
    businessStudies: null,
    economics: null,
    history: null,
    psychology: null,
    sociology: null,
    politicalScience: null,
    english: null,
    geography: null,
  };
  expect(evaluateEligibility(student).recommendedCourses).toEqual([]);
});
