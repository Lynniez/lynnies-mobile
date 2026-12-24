export const colors = {
  purple: "#6a53b8", dark: "#3b2e78", pink: "#f27bb0", soft: "#fcd5e6",
  lilac: "#cdbdf5", paper: "#fff6fb", white: "#ffffff", ink: "#2a2150", muted: "#6d6490", danger: "#c0306a",
};

// 2000 -> "2 000 DA"
export const formatPrice = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DA`;
