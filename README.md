# Lynnies BookShop: Mobile App

**Student name:** DJEBOURI Lynda

## Application description
Mobile version of the Lynnies BookShop e-commerce application (Labs 2 to 4), built with React Native and Expo. It reuses the same Node.js / Express backend and the same MongoDB database: no new backend or database was created. Users log in or register, browse the books loaded from the API, open a book's details and manage a shopping cart.

## Technologies used
- React Native and Expo (Expo Go)
- JavaScript (ES6+)
- React Navigation (native stack)
- React Context for the login and cart state
- AsyncStorage for local persistence on the device
- Fetch API for HTTP requests
- Node.js / npm
- Git and GitHub

## API used
The existing Lynnies BookShop REST API (Express, MongoDB, JWT authentication).

| Method | Endpoint | Used for |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/products` | Load the book list (public endpoint) |

The API address is detected automatically from the computer running Expo (port 5000). It can be set manually with the `EXPO_PUBLIC_API_URL` variable (see `.env.example`).

**Authentication:** after login or registration, the JWT and the user are saved on the device with AsyncStorage, so the session is restored when the app is reopened, and logging out deletes them. The request helper in `src/api.js` can send the token in the `Authorization: Bearer <token>` header. In this version, the endpoints used by the app are public, so no protected request is made, and the cart is stored on the device only.

## Main features
- Registration and login with JWT, with the session kept after closing the app
- Product list loaded from MongoDB, shown as a two-column grid
- Search, category filters and pull-to-refresh
- Product details screen: cover, author, category, price, stock and description
- Shopping cart: add, change quantities, remove, clear and total (saved on the device)
- Loading indicators and error handling: network errors, timeouts, API errors and a retry button
- Navigation between the Login, Products, Details and Cart screens
- Mobile-friendly interface in a purple and pink theme

## Project structure
```
App.js                      navigation and providers
src/api.js                  API address, fetch wrapper, error handling
src/AuthContext.js          login, register, logout, saved session
src/CartContext.js          cart state, saved on the device
src/theme.js                colors and price formatting
src/components/             Cover, Button
src/screens/                LoginScreen, ProductsScreen, DetailsScreen, CartScreen
```

## Running the application

**Requirements:** Node.js, the backend from the previous labs, and either an Android emulator or a smartphone with the Expo Go app. A free Expo account is needed to sign in to Expo Go and to the Expo CLI (`npx expo login`).

1. **Start the backend** (in its own folder): `npm install`, create `.env` from `.env.example`, `npm run seed` (first time only), then `npm run dev`. It must show "MongoDB connected" and "Server on port 5000".
2. **Install and start the mobile app:**
   ```bash
   npm install
   npx expo start
   ```
3. **Open the app:** scan the QR code with Expo Go. The phone and the computer must be on the same Wi-Fi network. On an Android emulator, press `a` in the terminal.
4. **If the books do not load:** allow Node.js through the Windows firewall (private networks), or create a `.env` file with `EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_IP:5000/api` and restart with `npx expo start -c`.
5. **Log in** with an account you registered, or with the admin account created by the backend seed (`admin@lynnies.com` / `admin123`).

## Tested on
Tested with Expo Go on: iPhone
