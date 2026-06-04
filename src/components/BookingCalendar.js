
import { Calendar } from "react-native-calendars";

export default function BookingCalendar({ markedDates, onDayPress }) {
  return (
    <Calendar
      markingType="period"
      markedDates={markedDates}
      onDayPress={onDayPress}
      minDate={new Date().toISOString().split("T")[0]}
    />
  );
}
