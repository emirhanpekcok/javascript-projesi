import { useState, useEffect, useCallback } from "react";
import type { Kullanici, YeniKullanici } from "~/tipler/kullanici";
import { depo } from "~/yardimci/depo";
import { apidenKullanicilariCek } from "~/yardimci/api";

export function useKullanicilar() {
  const [kullanicilar, setKullanicilar] = useState<Kullanici[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  // Sayfa açılınca önce localStorage'a bak, yoksa API'den çek
  useEffect(() => {
    const basla = async () => {
      setYukleniyor(true);
      try {
        if (depo.doluMu()) {
          setKullanicilar(depo.kullanicilariGetir());
        } else {
          const apiVerisi = await apidenKullanicilariCek();
          depo.kullanicilariKaydet(apiVerisi);
          setKullanicilar(apiVerisi);
        }
      } catch {
        setHata("Kullanıcılar yüklenirken bir sorun çıktı.");
      } finally {
        setYukleniyor(false);
      }
    };
    basla();
  }, []);

  // Listeye yeni kullanıcı ekle
  const kullaniciEkle = useCallback((yeni: YeniKullanici) => {
    const kullanici: Kullanici = {
      ...yeni,
      id: Date.now(), // geçici bir id
    };
    setKullanicilar((onceki) => {
      const guncel = [kullanici, ...onceki];
      depo.kullanicilariKaydet(guncel);
      return guncel;
    });
  }, []);

  // Mevcut bir kullanıcıyı güncelle
  const kullaniciGuncelle = useCallback((id: number, degisiklikler: Partial<Kullanici>) => {
    setKullanicilar((onceki) => {
      const guncel = onceki.map((k) =>
        k.id === id ? { ...k, ...degisiklikler } : k
      );
      depo.kullanicilariKaydet(guncel);
      return guncel;
    });
  }, []);

  // Kullanıcıyı listeden kaldır
  const kullaniciSil = useCallback((id: number) => {
    setKullanicilar((onceki) => {
      const guncel = onceki.filter((k) => k.id !== id);
      depo.kullanicilariKaydet(guncel);
      return guncel;
    });
  }, []);

  // Her şeyi sıfırla, API'den taze veri çek
  const sifirla = useCallback(async () => {
    setYukleniyor(true);
    try {
      const apiVerisi = await apidenKullanicilariCek();
      depo.kullanicilariKaydet(apiVerisi);
      setKullanicilar(apiVerisi);
      setHata(null);
    } catch {
      setHata("Yeniden yükleme başarısız oldu.");
    } finally {
      setYukleniyor(false);
    }
  }, []);

  return {
    kullanicilar,
    yukleniyor,
    hata,
    kullaniciEkle,
    kullaniciGuncelle,
    kullaniciSil,
    sifirla,
  };
}
