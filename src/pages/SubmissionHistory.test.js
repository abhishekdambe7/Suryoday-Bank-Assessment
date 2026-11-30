import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import SubmissionHistory from './SubmissionHistory';
import historyReducer from '../redux/slices/historySlice';

const historyKey = 'courseEligibilitySubmissionHistory';

afterEach(() => {
  window.localStorage.removeItem(historyKey);
});

test('status filter updates the history statistics and charts', async () => {
  window.localStorage.setItem(
    historyKey,
    JSON.stringify([
      {
        id: 1,
        studentName: 'Ava',
        desiredCourse: 'B.Com',
        eligible: true,
        timestamp: '2026-11-30T10:00:00.000Z',
      },
      {
        id: 2,
        studentName: 'Noah',
        desiredCourse: 'MBBS',
        eligible: false,
        timestamp: '2026-11-30T11:00:00.000Z',
      },
    ])
  );

  const store = configureStore({
    reducer: { history: historyReducer },
  });

  render(
    <Provider store={store}>
      <SubmissionHistory theme="light" />
    </Provider>
  );

  expect(await screen.findByLabelText('Total submissions: 2')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Filter by eligibility status'), {
    target: { value: 'eligible' },
  });

  expect(await screen.findByLabelText('Total submissions: 1')).toBeInTheDocument();
  expect(screen.getByLabelText('Eligible: 1')).toBeInTheDocument();
  expect(screen.getByLabelText('Not eligible: 0')).toBeInTheDocument();
  expect(screen.queryByText('MBBS')).not.toBeInTheDocument();
  expect(screen.queryByText('Noah')).not.toBeInTheDocument();
});
