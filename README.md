# 🚀 Запуск BookingApp

## Запуск сервера (Backend)

Перейдите в папку backend:

```bash
cd backend
```

Активируйте виртуальное окружение:

### Windows

```bash
venv\Scripts\activate
```

Запустите сервер:

```bash
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

После запуска сервер будет доступен по адресу:

```text
http://ВАШ_IP:8000
```

Проверить работу сервера можно через:

```text
http://ВАШ_IP:8000/docs
```

---

## Настройка IP адреса

Узнайте IP адрес компьютера:

```bash
ipconfig
```

Найдите строку:

```text
IPv4 Address . . . . . . . . . . : X.X.X.X
```

Откройте файл:

```text
src/api/bookingApi.js
```

Укажите свой IP адрес:

```javascript
const API_URL = "ВАШ_IP:8000";
```

---

## Запуск приложения (Frontend)

Откройте терминал в корне проекта:

```bash
npm install
```

Запустите приложение:

```bash
npx expo start
```

При необходимости очистить кеш:

```bash
npx expo start --clear
```

---

## Запуск на телефоне

1. Установите приложение **Expo Go**.
2. Подключите телефон и компьютер к одной Wi-Fi сети.
3. Запустите Frontend командой:

```bash
npx expo start
```

4. Отсканируйте QR-код через Expo Go.
5. Дождитесь загрузки приложения.

---

## Полный порядок запуска

### Терминал №1

```bash
cd backend

venv\Scripts\activate

python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Терминал №2

```bash
npm install

npx expo start
```

После запуска откройте приложение через Expo Go и начните работу.
