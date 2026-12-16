export const convertTime = (ms: number | null) => {
  const safeMs = typeof ms === 'number' && Number.isFinite(ms) && ms > 0 ? ms : 0;

  const seconds = Math.floor((safeMs / 1000) % 60);
  const minutes = Math.floor((safeMs / (1000 * 60)) % 60);
  const hours = Math.floor((safeMs / (1000 * 60 * 60)) % 24);
  const days = Math.floor(safeMs / (1000 * 60 * 60 * 24));

  return {
    seconds,
    minutes,
    hours,
    days,
  };
};
