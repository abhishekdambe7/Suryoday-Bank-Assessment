import axiosInstance from './axiosInstance';
import { clearAccessToken, setAccessToken } from '../auth/tokenService';

let originalAdapter;

beforeEach(() => {
  originalAdapter = axiosInstance.defaults.adapter;
  clearAccessToken();
});

afterEach(() => {
  axiosInstance.defaults.adapter = originalAdapter;
  clearAccessToken();
});

test('Axios instance applies auth headers and returns data through interceptors', async () => {
  let authorization;
  axiosInstance.defaults.adapter = async (config) => {
    authorization = config.headers.get('Authorization');
    return {
      data: { eligible: true },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    };
  };
  setAccessToken('test-access-token');

  await expect(axiosInstance.get('/test')).resolves.toEqual({ eligible: true });
  expect(authorization).toBe('Bearer test-access-token');
});

test('Axios instance sends requests without an Authorization header when token is absent', async () => {
  let authorization;
  axiosInstance.defaults.adapter = async (config) => {
    authorization = config.headers.get('Authorization');
    return {
      data: [],
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    };
  };

  await expect(axiosInstance.get('/test')).resolves.toEqual([]);
  expect(authorization).toBeUndefined();
});
