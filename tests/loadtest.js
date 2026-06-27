import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 50, // 50 virtual users
  duration: '10s', // hit the server for 10 seconds
};

// Values that match the seed data
const LOCATION_ID = __ENV.LOCATION_ID || "location-id-here";
const PRODUCT_ID = __ENV.PRODUCT_ID || "product-id-here";

export default function () {
  const url = 'http://localhost:3000/api/sales';
  const payload = JSON.stringify({
    locationId: LOCATION_ID,
    items: [
      {
        productId: PRODUCT_ID,
        quantity: 1, // Buying 1 headphone
        sellingPrice: 150.0
      }
    ]
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  // We check if the sale was successful or if it legitimately failed due to stock out
  // Both are acceptable outcomes. What is NOT acceptable is a 500 error due to unhandled deadlock.
  check(res, {
    'is status 201 or 400 (stock out)': (r) => r.status === 201 || r.status === 400,
    'no 500 errors': (r) => r.status !== 500
  });

  sleep(0.1);
}
