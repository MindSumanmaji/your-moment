export const getNewYearContext = (date = new Date()) => {
  const currentYear = date.getFullYear();
  const isDecember = date.getMonth() === 11;
  const welcomeYear = isDecember ? currentYear + 1 : currentYear;

  return {
    currentYear,
    welcomeYear,
    previousYear: welcomeYear - 1,
  };
};
