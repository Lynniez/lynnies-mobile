import Constants from "expo-constants";

// URL du backend. Sur téléphone, "localhost" ne marche pas : on utilise l'adresse IP de l'ordinateur
// qui sert l'application Expo (détectée automatiquement). Pour la forcer : EXPO_PUBLIC_API_URL dans le fichier .env
const host = Constants.expoConfig?.hostUri?.split(":")[0];
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL || (host ? `http://${host}:5000/api` : "http://10.0.2.2:5000/api");

async function request(path, { token, ...options } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(API_URL + path, { ...options, headers, signal: controller.signal });
  } catch (e) {
    throw new Error(
      e.name === "AbortError"
        ? "Le serveur met trop de temps à répondre."
        : "Serveur injoignable. Vérifiez le Wi-Fi et que le backend est lancé."
    );
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Erreur serveur");
    err.status = res.status;
    throw err;
  }
  return data;
}

export const getProducts = () => request("/products");
export const loginUser = (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) });
export const registerUser = (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) });

const COVERS = ["#6a53b8", "#e45f9f", "#4d3d9c", "#d95a9b", "#7f66d0", "#e8799f", "#b469d9", "#3f3280"];

// Produit MongoDB -> livre affiché dans l'application
export function toBook(p) {
  let h = 0;
  for (const ch of String(p._id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return {
    id: p._id, title: p.name, author: p.author || "", category: p.category || "general",
    price: p.price, blurb: p.description || "", stock: p.stock, color: COVERS[h % COVERS.length],
  };
}
