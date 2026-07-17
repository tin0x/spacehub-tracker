export const formatDate = (dateStr?: string, isTime?: boolean) => {
  if (!dateStr) return 'N/A';

  const date = new Date(dateStr);

  if (Number.isNaN(date.getTime())) {
    return 'N/A';
  }

  return Intl.DateTimeFormat(
    'en-US',
    isTime
      ? {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }
      : {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        },
  ).format(date);
};
