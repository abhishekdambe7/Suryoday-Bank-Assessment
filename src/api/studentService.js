import axiosInstance from './axiosInstance';
import { API_ENDPOINTS, USE_MOCK_API } from './endpoints';
import { getSubmissionHistoryMock } from '../mocks/studentMockApi';

export function getSubmissionHistory() {
  if (USE_MOCK_API) {
    return getSubmissionHistoryMock();
  }

  return axiosInstance.get(API_ENDPOINTS.studentHistory);
}
