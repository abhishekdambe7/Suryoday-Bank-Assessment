import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import StudentForm from './StudentForm';
import studentReducer from '../redux/slices/studentSlice';
import historyReducer from '../redux/slices/historySlice';

function renderStudentForm() {
  const store = configureStore({
    reducer: {
      student: studentReducer,
      history: historyReducer,
    },
  });

  const view = render(
    <Provider store={store}>
      <MemoryRouter>
        <StudentForm />
      </MemoryRouter>
    </Provider>
  );

  return { ...view, store };
}

test('all mapped subjects and both exam selections are always visible', () => {
  renderStudentForm();

  expect(screen.getByLabelText('Course')).toBeInTheDocument();
  expect(screen.getByLabelText('Student Name')).toBeInTheDocument();
  expect(screen.getByLabelText('Age')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Academic Details' })).toBeInTheDocument();
  expect(screen.getByText(/only subjects required by your selected course are mandatory/i)).toBeInTheDocument();
  [
    'Physics',
    'Chemistry',
    'Mathematics',
    'Biology',
    'Accountancy',
    'Business Studies',
    'Economics',
    'History',
    'Geography',
    'Political Science',
    'Psychology',
    'Sociology',
    'English',
  ].forEach((subject) => {
    expect(screen.getByLabelText(subject)).toBeInTheDocument();
  });
  expect(screen.getByText('JEE Qualified')).toBeInTheDocument();
  expect(screen.getByText('NEET Qualified')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Check Eligibility' })).toBeInTheDocument();
});

test('form validation errors are linked to their inputs for assistive technology', () => {
  renderStudentForm();

  fireEvent.click(screen.getByRole('button', { name: 'Check Eligibility' }));

  const nameInput = screen.getByLabelText('Student Name');
  expect(nameInput).toHaveAttribute('aria-describedby', 'studentName-error');
  expect(document.getElementById('studentName-error')).toHaveTextContent(
    'Student name is required.'
  );
});

test.each([
  'Computer Science Engineering',
  'MBBS',
  'B.Com',
  'BA in Psychology',
])('%s keeps all subject and exam fields visible', (course) => {
  renderStudentForm();
  fireEvent.change(screen.getByLabelText('Course'), { target: { value: course } });

  const allSubjects = [
    'Physics',
    'Chemistry',
    'Mathematics',
    'Biology',
    'Accountancy',
    'Business Studies',
    'Economics',
    'History',
    'Geography',
    'Political Science',
    'Psychology',
    'Sociology',
    'English',
  ];
  allSubjects.forEach((subject) => {
    expect(screen.getByLabelText(subject)).toBeInTheDocument();
  });
  expect(screen.getByText('JEE Qualified')).toBeInTheDocument();
  expect(screen.getByText('NEET Qualified')).toBeInTheDocument();
  expect(screen.getByLabelText('Student Name')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Check Eligibility' })).toBeInTheDocument();
});

test.each([
  ['Computer Science Engineering', ['physics', 'chemistry', 'mathematics'], ['jeeQualified']],
  ['MBBS', ['physics', 'chemistry', 'biology'], ['neetQualified']],
  ['B.Com', ['accountancy', 'businessStudies', 'economics'], []],
  ['BA in Psychology', ['psychology', 'sociology', 'english'], []],
])('%s marks only its required subject and exam labels', (course, requiredSubjects, requiredExams) => {
  const { container } = renderStudentForm();
  fireEvent.change(screen.getByLabelText('Course'), { target: { value: course } });

  [
    'physics',
    'chemistry',
    'mathematics',
    'biology',
    'accountancy',
    'businessStudies',
    'economics',
    'history',
    'geography',
    'politicalScience',
    'psychology',
    'sociology',
    'english',
  ].forEach((subject) => {
    const input = container.querySelector(`input[name="${subject}"]`);
    const label = container.querySelector(`label[for="${subject}"]`);
    const required = requiredSubjects.includes(subject);
    expect(input.required).toBe(required);
    expect(label.classList.contains('required-label')).toBe(required);
  });

  ['jeeQualified', 'neetQualified'].forEach((exam) => {
    const input = container.querySelector(`input[name="${exam}"]`);
    const legend = input.closest('fieldset').querySelector('legend');
    const required = requiredExams.includes(exam);
    expect(input.required).toBe(required);
    expect(legend.classList.contains('required-label')).toBe(required);
  });
});

test('changing course preserves all entered marks and exam values', () => {
  const { container, store } = renderStudentForm();
  const courseSelect = screen.getByLabelText('Course');
  fireEvent.change(courseSelect, { target: { value: 'Computer Science Engineering' } });
  fireEvent.change(screen.getByLabelText('Physics'), { target: { value: '80' } });
  fireEvent.change(screen.getByLabelText('Mathematics'), { target: { value: '90' } });
  fireEvent.click(container.querySelector('input[name="jeeQualified"][value="yes"]'));
  fireEvent.click(container.querySelector('input[name="neetQualified"][value="no"]'));

  fireEvent.change(courseSelect, { target: { value: 'MBBS' } });

  expect(screen.getByLabelText('Physics')).toHaveValue(80);
  expect(screen.getByLabelText('Mathematics')).toHaveValue(90);
  expect(screen.getByLabelText('Biology')).toBeInTheDocument();
  expect(screen.getByText('JEE Qualified')).toBeInTheDocument();
  expect(screen.getByText('NEET Qualified')).toBeInTheDocument();
  expect(store.getState().student.form.marks.mathematics).toBe('90');
  expect(store.getState().student.form.jeeQualified).toBe('yes');
  expect(store.getState().student.form.neetQualified).toBe('no');
});

test('marks name, age, course, and gender as required', () => {
  const { container } = renderStudentForm();

  ['studentName', 'age'].forEach((name) => {
    const input = container.querySelector(`input[name="${name}"]`);
    const label = container.querySelector(`label[for="${name}"]`);
    expect(input.required).toBe(true);
    expect(label.classList.contains('required-label')).toBe(true);
  });

  const courseSelect = container.querySelector('select[name="desiredCourse"]');
  const courseLabel = container.querySelector('label[for="desiredCourse"]');
  expect(courseSelect.required).toBe(true);
  expect(courseLabel.classList.contains('required-label')).toBe(true);

  const genderInput = container.querySelector('input[name="gender"]');
  const genderLegend = genderInput.closest('fieldset').querySelector('legend');
  expect(genderInput.required).toBe(true);
  expect(genderLegend.classList.contains('required-label')).toBe(true);
});
