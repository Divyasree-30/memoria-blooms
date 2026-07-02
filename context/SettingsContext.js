import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext(null);

const DEFAULTS = {
  phone: "+91 90000 00000",
  instagram: "memoriablooms",
  email: "hello@memoriablooms.com",
  address: "Madurai, Tamil Nadu, India",
  qrCodeImage: "",
  heroHeadline: "Forever Blooms, Lasting Memories",
  heroSubtext:
    "Handcrafted artificial flower bouquets that never wilt — made to keep your favourite moments blooming forever.",
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setSettings({ ...DEFAULTS, ...data });
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  return <SettingsContext.Provider value={{ settings, loaded }}>{children}</SettingsContext.Provider>;
}

export function useSiteSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSiteSettings must be used within a SettingsProvider");
  return ctx;
}
