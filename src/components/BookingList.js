
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BookingList({ bookings, onDelete }) {
  return (
    <View>
      <Text style={styles.title}>Мои бронирования</Text>

      {bookings.length === 0 && (
        <Text style={styles.empty}>У вас пока нет бронирований</Text>
      )}

      {bookings.map((booking) => (
        <View key={booking.id} style={styles.card}>
          <Text>Начало: {booking.startDate}</Text>

          <Text>Конец: {booking.endDate}</Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => onDelete(booking.id)}
          >
            <Text style={styles.deleteText}>Отменить бронь</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 20,
  },

  empty: {
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  deleteButton: {
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },

  deleteText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
});
