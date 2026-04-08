function padValue(value) {
  return value.toString().padStart(2, '0');
}

export function getFormattedDate(date) {
  const day = padValue(date.getDate());
  const month = padValue(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

export function getDateMinusDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}
