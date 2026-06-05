import { useState } from "react";

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { register } from "../api/bookingApi";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const [name, setName] = useState("");

  const [surname, setSurname] = useState("");

  const [patronymic, setPatronymic] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!email || !name || !surname || !password) {
      Alert.alert("Ошибка", "Заполните поля");

      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Ошибка", "Пароли не совпадают");

      return;
    }

    try {
      const result = await register({
        email,
        name,
        surname,
        patronymic,
        password,
      });

      if (!result.success) {
        Alert.alert("Ошибка", result.message);

        return;
      }

      Alert.alert("Успешно", "Аккаунт создан");

      navigation.replace("Login");
    } catch (error) {
      console.log(error?.response?.data);

      Alert.alert(
        "Ошибка",
        JSON.stringify(error?.response?.data || error.message),
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Регистрация</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Имя"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Фамилия"
          value={surname}
          onChangeText={setSurname}
        />

        <TextInput
          style={styles.input}
          placeholder="Отчество"
          value={patronymic}
          onChangeText={setPatronymic}
        />

        <TextInput
          style={styles.input}
          placeholder="Пароль"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TextInput
          style={styles.input}
          placeholder="Повторите пароль"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Создать аккаунт</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginLink}
          onPress={() => navigation.replace("Login")}
        >
          <Text style={styles.loginText}>Уже есть аккаунт? Войти</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },

  loginLink: {
    marginTop: 20,
  },

  loginText: {
    textAlign: "center",
    color: "#3B82F6",
    fontWeight: "600",
  },
});
