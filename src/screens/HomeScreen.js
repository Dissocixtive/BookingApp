import { useEffect, useState } from "react";

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import BookingCalendar from "../components/BookingCalendar";
import BookingList from "../components/BookingList";

import {
  bookRange,
  deleteBooking,
  getBookedDates,
  getMyBookings,
} from "../api/bookingApi";

import { getDatesBetween } from "../utils/dateUtils";

export default function HomeScreen({ route }) {
  const email = route?.params?.email || "test@mail.com";

  const [startDate, setStartDate] = useState(null);

  const [endDate, setEndDate] = useState(null);

  const [bookedDates, setBookedDates] = useState([]);

  const [myBookings, setMyBookings] = useState([]);

  const loadData = async () => {
    try {
      const dates = await getBookedDates();

      const bookings = await getMyBookings(email);

      setBookedDates(dates || []);
      setMyBookings(bookings || []);
    } catch {
      Alert.alert("Ошибка", "Не удалось загрузить данные");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const markedDates = {};

  bookedDates.forEach((date) => {
    markedDates[date] = {
      disabled: true,
      disableTouchEvent: true,
      marked: true,
      dotColor: "#EF4444",
    };
  });

  if (startDate && endDate) {
    Object.assign(markedDates, getDatesBetween(startDate, endDate));
  }

  const onDayPress = (day) => {
    const selected = day.dateString;

    if (!startDate || (startDate && endDate)) {
      setStartDate(selected);
      setEndDate(null);
      return;
    }

    if (selected < startDate) {
      setEndDate(startDate);
      setStartDate(selected);
    } else {
      setEndDate(selected);
    }
  };

  const resetSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  const handleBooking = async () => {
    if (!startDate || !endDate) {
      Alert.alert("Ошибка", "Выберите диапазон дат");

      return;
    }

    try {
      const result = await bookRange(email, startDate, endDate);

      if (!result.success) {
        Alert.alert("Ошибка", result.message);

        return;
      }

      Alert.alert("Успешно", result.message);

      resetSelection();

      await loadData();
    } catch {
      Alert.alert("Ошибка", "Ошибка сервера");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteBooking(id);

      Alert.alert("Успешно", "Бронь отменена");

      await loadData();
    } catch {
      Alert.alert("Ошибка", "Не удалось удалить бронь");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      >
        <Text style={styles.title}>Бронирование</Text>

        <BookingCalendar markedDates={markedDates} onDayPress={onDayPress} />

        {startDate && <Text style={styles.info}>Начало: {startDate}</Text>}

        {endDate && <Text style={styles.info}>Конец: {endDate}</Text>}

        {startDate && endDate && (
          <TouchableOpacity style={styles.bookButton} onPress={handleBooking}>
            <Text style={styles.buttonText}>Забронировать</Text>
          </TouchableOpacity>
        )}

        {(startDate || endDate) && (
          <TouchableOpacity style={styles.resetButton} onPress={resetSelection}>
            <Text style={styles.resetText}>Сбросить выбор</Text>
          </TouchableOpacity>
        )}

        <BookingList bookings={myBookings} onDelete={handleDelete} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
  },

  bookButton: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  resetButton: {
    backgroundColor: "#E5E7EB",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  resetText: {
    textAlign: "center",
    fontWeight: "700",
    color: "#111827",
  },
});
