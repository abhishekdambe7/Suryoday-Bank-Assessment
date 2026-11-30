import axiosInstance from './axiosInstance';
import { API_ENDPOINTS, USE_MOCK_API } from './endpoints';
import { checkEligibilityMock } from '../mocks/studentMockApi';

export function checkEligibility(student) {
  if (USE_MOCK_API) {
    return checkEligibilityMock(student);
  }

  return axiosInstance.post(API_ENDPOINTS.checkEligibility, student);
}