import "../styles/globals.css";
import { CartProvider } from "../context/CartContext";
import { SettingsProvider } from "../context/SettingsContext";

export default function App({ Component, pageProps }) {
  return (
    <SettingsProvider>
      <CartProvider>
        <Component {...pageProps} />
      </CartProvider>
    </SettingsProvider>
  );
}
