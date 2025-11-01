// src/api/bookingAPI.js
export function fetchAvailableTimes(date) {
  // simple deterministic set of times depending on day
  const baseTimes = [
    "17:00", "17:30", "18:00", "18:30",
    "19:00", "19:30", "20:00", "20:30",
  ];

  // make times vary by date so tests can exercise different availability
  const day = new Date(date).getDate() || 1;
  // take a rotating slice
  const offset = day % baseTimes.length;
  const times = baseTimes
    .map((t, i) => baseTimes[(i + offset) % baseTimes.length])
    .slice(0, 6); // expose 6 times
  return Promise.resolve(times);
}

export function submitBooking(booking) {
  // simulate success/failure
  // reject if guests > 8 to show error edge case
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (booking.guests > 8) {
        reject({ message: "We cannot seat parties larger than 8." });
      } else {
        resolve({ status: "ok", id: Math.floor(Math.random() * 100000) });
      }
    }, 400);
  });
}
