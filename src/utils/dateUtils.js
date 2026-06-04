export const getDatesBetween = (startDate, endDate) => {
  const dates = {};

  let current = new Date(startDate);

  const end = new Date(endDate);

  while (current <= end) {
    const dateString = current.toISOString().split("T")[0];

    dates[dateString] = {
      selected: true,
      color: "#3B82F6",
      textColor: "#fff",
    };

    current.setDate(current.getDate() + 1);
  }

  return dates;
};
