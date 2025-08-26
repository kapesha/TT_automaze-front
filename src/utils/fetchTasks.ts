import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

console.log(BASE_URL);

if (!BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_URL is not defined in .env');
}

const apiClient = axios.create({
  baseURL: `${BASE_URL}/tasks`,
  timeout: 5000,
});

export default apiClient;
