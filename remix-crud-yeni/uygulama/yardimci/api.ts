import type { Kullanici } from "~/tipler/kullanici";

// JSONPlaceholder'dan örnek kullanıcıları çekiyoruz
// Gerçek bir projede burası kendi backend'inize bağlanırdı
export async function apidenKullanicilariCek(): Promise<Kullanici[]> {
  const cevap = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!cevap.ok) {
    throw new Error("Sunucudan veri alınamadı, lütfen tekrar deneyin.");
  }

  const veri = await cevap.json();

  // API'den gelen alanları kendi tipimize dönüştürüyoruz
  return veri.map((k: any) => ({
    id: k.id,
    ad: k.name,
    kullaniciAdi: k.username,
    eposta: k.email,
    telefon: k.phone,
    sirket: k.company ? { adi: k.company.name } : undefined,
  }));
}
