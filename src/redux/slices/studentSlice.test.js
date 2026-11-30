import reducer, {
  resetForm,
  updateField,
  updateMark,
  submitEligibility,
} from './studentSlice';
import { validateStudentForm } from '../../utils/validators';

test('form reducer stores field values while form validation checks them', () => {
  let state = reducer(undefined, updateField({ name: 'age', value: '17' }));
  expect(state.form.age).toBe('17');

  state = reducer(state, updateField({ name: 'studentName', value: 'John3 Doe' }));
  state = reducer(state, updateField({ name: 'gender', value: 'Unknown' }));
  state = reducer(state, updateField({ name: 'desiredCourse', value: 'Not a course' }));
  expect(state.form).toMatchObject({
    studentName: 'John3 Doe',
    age: '17',
    gender: 'Unknown',
    desiredCourse: 'Not a course',
  });
  expect(validateStudentForm(state.form)).toMatchObject({
    studentName: expect.any(String),
    gender: expect.any(String),
    desiredCourse: expect.any(String),
  });
});

test('marks are stored by the reducer and range-checked by form validation', () => {
  let state = reducer(undefined, updateMark({ name: 'physics', value: '101' }));

  expect(state.form.marks.physics).toBe('101');
  expect(validateStudentForm(state.form).marks.physics).toMatch(/between 0 and 100/i);

  state = reducer(state, updateMark({ name: 'physics', value: '80' }));
  expect(state.form.marks.physics).toBe('80');

  state = reducer(state, updateMark({ name: 'unknownSubject', value: '50' }));
  expect(state.form.marks.unknownSubject).toBeUndefined();
});

test('changing courses preserves entered marks and exam selections', () => {
  let state = reducer(undefined, updateField({ name: 'desiredCourse', value: 'Computer Science Engineering' }));
  state = reducer(state, updateMark({ name: 'physics', value: '80' }));
  state = reducer(state, updateMark({ name: 'chemistry', value: '81' }));
  state = reducer(state, updateMark({ name: 'mathematics', value: '82' }));
  state = reducer(state, updateMark({ name: 'biology', value: '83' }));
  state = reducer(state, updateMark({ name: 'history', value: '84' }));
  state = reducer(state, updateField({ name: 'jeeQualified', value: 'yes' }));

  state = reducer(state, updateField({ name: 'desiredCourse', value: 'MBBS' }));

  expect(state.form.marks).toMatchObject({
    physics: '80',
    chemistry: '81',
    mathematics: '82',
    biology: '83',
    history: '84',
  });
  expect(state.form.jeeQualified).toBe('yes');
  expect(state.form.neetQualified).toBe('');

  state = reducer(state, updateField({ name: 'neetQualified', value: 'yes' }));
  state = reducer(state, updateField({ name: 'desiredCourse', value: 'B.Com' }));

  expect(state.form.marks.physics).toBe('80');
  expect(state.form.marks.biology).toBe('83');
  expect(state.form.neetQualified).toBe('yes');
});

test('resetForm clears registration fields, prior result, and errors', () => {
  let state = reducer(undefined, updateField({ name: 'studentName', value: 'John Doe' }));
  state = reducer(state, updateField({ name: 'age', value: '18' }));
  state = reducer(state, updateField({ name: 'gender', value: 'Male' }));
  state = reducer(state, updateField({ name: 'desiredCourse', value: 'MBBS' }));
  state = reducer(state, updateMark({ name: 'biology', value: '90' }));
  state = {
    ...state,
    submittedStudent: { studentName: 'John Doe' },
    result: { eligible: true },
    error: 'previous error',
  };

  state = reducer(state, resetForm());

  expect(state.form).toEqual({
    studentName: '',
    age: '',
    gender: '',
    jeeQualified: '',
    neetQualified: '',
    desiredCourse: '',
    marks: {
      physics: '',
      chemistry: '',
      mathematics: '',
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
  });
  expect(state.error).toBe('');
  expect(state.submittedStudent).toBeNull();
  expect(state.result).toBeNull();
});

test('submission pending and fulfilled update loading and result state', () => {
  const pending = reducer(undefined, submitEligibility.pending('request-id', {}));
  expect(pending.loading).toBe(true);

  const fulfilled = reducer(pending, submitEligibility.fulfilled(
    { eligible: true },
    'request-id',
    {}
  ));
  expect(fulfilled.loading).toBe(false);
  expect(fulfilled.result.eligible).toBe(true);
});
