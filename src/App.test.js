import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import StudentForm from './pages/StudentForm';
import studentReducer from './redux/slices/studentSlice';
import historyReducer from './redux/slices/historySlice';

afterEach(() => {
  window.localStorage.removeItem('courseEligibilitySubmissionHistory');
});

test('renders the portal title', () => {
  render(<App />);
  const title = screen.getByText(/course eligibility portal/i);
  expect(title).toBeInTheDocument();
});

test('theme toggle switches the app between light and dark modes', () => {
  const { container } = render(<App />);
  const layout = container.querySelector('[data-theme]');

  expect(layout).toHaveAttribute('data-theme', 'light');
  expect(layout).toHaveClass('bg-[#f4f6fb]');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(layout).toHaveAttribute('data-theme', 'dark');
  expect(layout).toHaveClass('bg-slate-950');

  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(layout).toHaveAttribute('data-theme', 'light');
  expect(layout).toHaveClass('bg-[#f4f6fb]');
});

test('opening registration resets stale form and result state', () => {
  const store = configureStore({
    reducer: {
      student: studentReducer,
      history: historyReducer,
    },
    preloadedState: {
      student: {
        form: {
          studentName: 'Old Name',
          age: '22',
          gender: 'Male',
          jeeQualified: 'yes',
          neetQualified: 'no',
          desiredCourse: 'MBBS',
          marks: {
            physics: '80',
            chemistry: '80',
            mathematics: '80',
            biology: '90',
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
        },
        submittedStudent: { studentName: 'Previously Submitted' },
        result: { eligible: true },
        loading: false,
        error: 'old error',
      },
      history: {
        records: [{ id: 1, studentName: 'Previously Submitted' }],
        loading: false,
        error: '',
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <StudentForm />
      </MemoryRouter>
    </Provider>
  );

  expect(screen.getByLabelText('Course')).toHaveValue('');
  expect(screen.getByLabelText(/student name/i)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Course'), {
    target: { value: 'Computer Science Engineering' },
  });

  expect(screen.getByLabelText(/student name/i)).toHaveValue('');
  expect(screen.getByLabelText(/age/i)).toHaveValue(null);
  expect(store.getState().student.form.studentName).toBe('');
  expect(store.getState().student.form.marks.physics).toBe('');
  expect(store.getState().student.submittedStudent).toBeNull();
  expect(store.getState().student.result).toBeNull();
  expect(store.getState().history.records).toHaveLength(1);
});

test('displays eligible alternative courses for an ineligible submission', async () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Course'), {
    target: { value: 'MBBS' },
  });
  fireEvent.change(screen.getByLabelText('Student Name'), {
    target: { value: 'Alex Doe' },
  });
  fireEvent.change(screen.getByLabelText('Age'), {
    target: { value: '18' },
  });
  fireEvent.click(screen.getByLabelText('Male'));
  fireEvent.click(document.querySelector('input[name="jeeQualified"][value="yes"]'));
  fireEvent.click(document.querySelector('input[name="neetQualified"][value="no"]'));

  ['Physics', 'Chemistry', 'Mathematics', 'Biology'].forEach((subject) => {
    fireEvent.change(screen.getByLabelText(subject), {
      target: { value: '90' },
    });
  });

  fireEvent.click(screen.getByRole('button', { name: 'Check Eligibility' }));

  expect(
    await screen.findByRole('heading', { name: 'Recommended Courses' })
  ).toBeInTheDocument();
  expect(screen.getByText('Computer Science Engineering')).toBeInTheDocument();
  expect(screen.getByText('Mechanical Engineering')).toBeInTheDocument();
  expect(screen.getByText('Electrical Engineering')).toBeInTheDocument();
});
