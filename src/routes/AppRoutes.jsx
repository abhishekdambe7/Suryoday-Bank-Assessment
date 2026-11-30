import { Route, Routes } from 'react-router-dom';
import StudentForm from '../pages/StudentForm';
import ResultPage from '../pages/ResultPage';
import SubmissionHistory from '../pages/SubmissionHistory';
import NotFound from '../pages/NotFound';

function AppRoutes({ theme }) {
  return (
    <Routes>
      <Route path="/" element={<StudentForm />} />
      <Route path="/result" element={<ResultPage />} />
      <Route path="/history" element={<SubmissionHistory theme={theme} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
