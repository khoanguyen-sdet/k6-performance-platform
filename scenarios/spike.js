import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 10 },
    { duration: '10s', target: 100 }, // Sudden spike
    { duration: '1m', target: 100 },
    { duration: '20s', target: 10 },  // Recovery check
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'https://test-api.k6.io';

export default function () {
  const res = http.get(`${BASE_URL}/public/crocodiles/`);
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(0.5);
}
