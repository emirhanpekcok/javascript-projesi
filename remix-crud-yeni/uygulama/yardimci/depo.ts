import type { Kullanici } from "~/tipler/kullanici";

// localStorage'da hangi anahtarı kullandığımızı bir yerde sabit tutuyoruz
const ANAHTAR = "kullanici_listesi";

export const depo = {
  // Kayıtlı kullanıcıları getir
  kullanicilariGetir(): Kullanici[] {
    if (typeof window === "undefined") return [];
    try {
      const veri = localStorage.getItem(ANAHTAR);
      return veri ? JSON.parse(veri) : [];
    } catch {
      return [];
    }
  },

  // Güncel listeyi kaydet
  kullanicilariKaydet(kullanicilar: Kullanici[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(ANAHTAR, JSON.stringify(kullanicilar));
  },

  // Daha önce veri kaydedilmiş mi?
  doluMu(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(ANAHTAR) !== null;
  },
};
