const IST = 5.5 * 60 * 60 * 1000;

/**
  * The New Year being celebrated, in Indian time: all January it is the current
  * year, otherwise the next one. So the theme can be switched on again any year.
  */
export const newYear = (now = Date.now()) => {
  const date = new Date(now + IST);
  const year = date.getUTCFullYear() + (date.getUTCMonth() === 0 ? 0 : 1);
  return { year, startsAt: Date.UTC(year, 0, 1) - IST };
};
