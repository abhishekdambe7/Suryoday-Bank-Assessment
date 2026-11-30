import { render, screen } from '@testing-library/react';
import EligibilityStatistics from './EligibilityStatistics';

test('summarizes eligibility status and course submissions', () => {
  render(
    <EligibilityStatistics
      records={[
        { eligible: true, desiredCourse: 'Computer Science Engineering' },
        { status: 'Not Eligible', desiredCourse: 'MBBS' },
        { eligibilityStatus: 'Eligible', courseApplied: 'Computer Science Engineering' },
      ]}
    />
  );

  expect(screen.getByRole('heading', { name: 'Eligibility statistics' })).toBeInTheDocument();
  expect(screen.getByLabelText('Total submissions: 3')).toBeInTheDocument();
  expect(screen.getByLabelText('Eligible: 2')).toBeInTheDocument();
  expect(screen.getByLabelText('Not eligible: 1')).toBeInTheDocument();
  expect(screen.getByLabelText('Eligibility rate: 67%')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Eligibility breakdown' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Course applications' })).toBeInTheDocument();
});

test('shows an unavailable status message when submissions have no eligibility result', () => {
  render(<EligibilityStatistics records={[{ desiredCourse: 'B.Com' }]} />);

  expect(screen.getByText('Eligibility results are not available.')).toBeInTheDocument();
  expect(screen.getByLabelText('Eligibility rate: —')).toBeInTheDocument();
});
