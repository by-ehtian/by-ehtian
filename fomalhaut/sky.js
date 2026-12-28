// Where Fomalhaut is, seen from Çanakkale.

const LAT = 40.155;
const LON = 26.41;
const RAD = Math.PI / 180;
const DAY = 86400000;
const J2000 = Date.UTC(2000, 0, 1, 12);
// Refraction lifts a star on the horizon by about this much.
const HORIZON = -0.567;

// Greenwich mean sidereal time in degrees.
export function siderealTime(time) {
  const days = (time - J2000) / DAY;
  return (((280.46061837 + 360.98564736629 * days) % 360) + 360) % 360;
}

// Height above the horizon in degrees.
export function altitude(time, ra, dec, lat, lon) {
  const hour = (siderealTime(time) + lon - ra) * RAD;
  return Math.asin(
    Math.sin(lat * RAD) * Math.sin(dec * RAD) + Math.cos(lat * RAD) * Math.cos(dec * RAD) * Math.cos(hour),
  ) / RAD;
}

export function fomalhaut(time) {
  // J2000 position, moved to the date by precession.
  const years = (time - J2000) / DAY / 365.25;
  return altitude(time, 344.4127 + 0.01366 * years, -29.6222 + 0.00536 * years, LAT, LON);
}

export function sky(time) {
  const height = fomalhaut(time);
  const up = height > HORIZON;
  // It rises and sets once a day, so the next change is always within 24 hours.
  // Whole minutes, so the printed time stays the same all day.
  let next = Math.ceil(time / 60000) * 60000;
  while (fomalhaut(next) > HORIZON === up) next += 60000;
  // The highest it gets from here is about 20 degrees.
  const light = !up ? 0 : height < 7 ? 1 : height < 14 ? 2 : 3;
  return { height, up, next, light };
}

export function sentence({ up, next }) {
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(next);
  return up
    ? `Fomalhaut is above the horizon in Çanakkale, sets at ${clock}.`
    : `Fomalhaut is below the horizon in Çanakkale, rises at ${clock}.`;
}
