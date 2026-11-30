import { checkEligibility } from '../api/eligibilityService';
import { getSubmissionHistory } from '../api/studentService';

const student = {
  studentName: 'John Doe',
  age: 18,
  gender: 'Male',
  jeeQualified: true,
  neetQualified: false,
  desiredCourse: 'Computer Science Engineering',
  physics: 90,
  chemistry: 90,
  mathematics: 90,
  biology: null,
  accountancy: null,
  businessStudies: null,
  economics: null,
  history: null,
  geography: null,
  politicalScience: null,
  psychology: null,
  sociology: null,
  english: null,
};

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('mock eligibility API returns results and saves each submission', async () => {
  const eligible = await checkEligibility(student);
  const ineligible = await checkEligibility({
    ...student,
    physics: 60,
    chemistry: 60,
    mathematics: 60,
  });
  const history = await getSubmissionHistory();

  expect(eligible).toMatchObject({
    eligible: true,
    course: 'Computer Science Engineering',
    reason: expect.stringMatching(/meets all eligibility criteria/i),
  });
  expect(ineligible.eligible).toBe(false);
  expect(ineligible.reason).toMatch(/75%/);
  expect(history).toHaveLength(2);
  expect(history[0]).toMatchObject({
    studentName: 'John Doe',
    desiredCourse: 'Computer Science Engineering',
    jeeQualified: true,
    physics: 60,
    eligible: false,
  });
});

test('mock API calls complete without artificial delays', async () => {
  const setTimeout = jest.spyOn(window, 'setTimeout');

  await checkEligibility(student);
  const history = await getSubmissionHistory();

  expect(history).toHaveLength(1);
  expect(setTimeout).not.toHaveBeenCalled();
});
