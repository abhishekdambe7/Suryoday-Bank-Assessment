import { buildEligibilityPayload, validateStudentForm } from './validators';

function validForm(overrides = {}) {
  return {
    studentName: 'John Doe',
    age: '18',
    gender: 'Male',
    jeeQualified: 'yes',
    neetQualified: 'no',
    desiredCourse: 'Computer Science Engineering',
    marks: {
      physics: '75',
      chemistry: '80',
      mathematics: '85',
      biology: '',
      accountancy: '',
      businessStudies: '',
      economics: '',
      history: '',
      psychology: '',
      sociology: '',
      politicalScience: '',
      english: '',
      geography: '',
    },
    ...overrides,
  };
}

test('age rejects values outside 17 to 25', () => {
  expect(validateStudentForm(validForm({ age: '16' })).age).toBeTruthy();
  expect(validateStudentForm(validForm({ age: '26' })).age).toBeTruthy();
  expect(validateStudentForm(validForm({ age: '17' })).age).toBeUndefined();
  expect(validateStudentForm(validForm({ age: '25' })).age).toBeUndefined();
});

test('marks reject negative values and values above 100', () => {
  const negative = validForm();
  negative.marks.physics = '-1';
  expect(validateStudentForm(negative).marks.physics).toBeTruthy();

  const tooHigh = validForm();
  tooHigh.marks.physics = '101';
  expect(validateStudentForm(tooHigh).marks.physics).toBeTruthy();

  const lowerBoundary = validForm();
  lowerBoundary.marks.physics = '0';
  expect(validateStudentForm(lowerBoundary).marks).toBeUndefined();

  const upperBoundary = validForm();
  upperBoundary.marks.physics = '100';
  expect(validateStudentForm(upperBoundary).marks).toBeUndefined();
});

test('name rejects digits, punctuation, and consecutive spaces', () => {
  expect(validateStudentForm(validForm({ studentName: 'John3 Doe' })).studentName).toBeTruthy();
  expect(validateStudentForm(validForm({ studentName: 'John- Doe' })).studentName).toBeTruthy();
  expect(validateStudentForm(validForm({ studentName: 'John  Doe' })).studentName).toBeTruthy();
  expect(validateStudentForm(validForm({ studentName: 'John Doe' })).studentName).toBeUndefined();
});

test('gender and qualification values are restricted to their allowed choices', () => {
  expect(validateStudentForm(validForm({ gender: '' })).gender).toBeTruthy();
  expect(validateStudentForm(validForm({ gender: 'Invalid' })).gender).toBeTruthy();
  expect(validateStudentForm(validForm({ gender: 'Other' })).gender).toBeUndefined();
  expect(validateStudentForm(validForm({ jeeQualified: 'maybe' })).jeeQualified).toBeTruthy();
  expect(validateStudentForm(validForm({ desiredCourse: 'MBBS', neetQualified: 'maybe' })).neetQualified).toBeTruthy();
});

test('qualification validation only requires exams relevant to the selected course', () => {
  const engineeringErrors = validateStudentForm(validForm({ jeeQualified: '', neetQualified: '' }));
  expect(engineeringErrors.jeeQualified).toBeTruthy();
  expect(engineeringErrors.neetQualified).toBeUndefined();

  const medicineErrors = validateStudentForm(validForm({
    desiredCourse: 'MBBS',
    jeeQualified: '',
    neetQualified: '',
    marks: {
      physics: '85',
      chemistry: '85',
      mathematics: '',
      biology: '85',
    },
  }));
  expect(medicineErrors.jeeQualified).toBeUndefined();
  expect(medicineErrors.neetQualified).toBeTruthy();

  const commerceErrors = validateStudentForm(validForm({
    desiredCourse: 'B.Com',
    jeeQualified: '',
    neetQualified: '',
    marks: {
      accountancy: '80',
      businessStudies: '80',
      economics: '80',
    },
  }));
  expect(commerceErrors.jeeQualified).toBeUndefined();
  expect(commerceErrors.neetQualified).toBeUndefined();
});

test('optional subjects and exams can remain empty', () => {
  const errors = validateStudentForm(validForm({
    neetQualified: '',
    marks: {
      physics: '75',
      chemistry: '80',
      mathematics: '85',
      biology: '',
      accountancy: '',
      businessStudies: '',
      economics: '',
      history: '',
      psychology: '',
      sociology: '',
      politicalScience: '',
      english: '',
      geography: '',
    },
  }));

  expect(errors.marks).toBeUndefined();
  expect(errors.neetQualified).toBeUndefined();
});

test('eligibility payload keeps its existing shape with cleared irrelevant values', () => {
  const payload = buildEligibilityPayload(validForm({
    desiredCourse: 'B.Com',
    jeeQualified: '',
    neetQualified: '',
    marks: {
      accountancy: '80',
      businessStudies: '81',
      economics: '82',
    },
  }));

  expect(payload).toMatchObject({
    desiredCourse: 'B.Com',
    jeeQualified: false,
    neetQualified: false,
    accountancy: 80,
    businessStudies: 81,
    economics: 82,
    physics: null,
    mathematics: null,
  });
});

test('only predefined courses are accepted and required marks cannot be omitted', () => {
  expect(validateStudentForm(validForm({ desiredCourse: 'Engineering' })).desiredCourse).toBeTruthy();

  const missingRequired = validForm();
  missingRequired.marks.mathematics = '';
  expect(validateStudentForm(missingRequired).marks.mathematics).toMatch(/required/i);

  const noMarksObject = validForm({ marks: undefined });
  expect(validateStudentForm(noMarksObject).marks.physics).toMatch(/required/i);
});

test('optional marks are also range-checked when supplied', () => {
  const form = validForm();
  form.marks.biology = '101';
  expect(validateStudentForm(form).marks.biology).toMatch(/between 0 and 100/i);
});
