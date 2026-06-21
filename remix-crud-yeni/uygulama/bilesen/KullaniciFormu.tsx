import { useState } from "react";
import type { YeniKullanici } from "~/tipler/kullanici";

interface Props {
  onEkle: (kullanici: YeniKullanici) => void;
}

export default function KullaniciFormu({ onEkle }: Props) {
  const [form, setForm] = useState<YeniKullanici>({
    ad: "",
    kullaniciAdi: "",
    eposta: "",
    telefon: "",
  });

  const [hatalar, setHatalar] = useState<Partial<YeniKullanici>>({});

  const dogrula = () => {
    const h: Partial<YeniKullanici> = {};
    if (!form.ad.trim()) h.ad = "Ad Soyad boş bırakılamaz";
    if (!form.kullaniciAdi.trim()) h.kullaniciAdi = "Kullanıcı adı boş bırakılamaz";
    if (!form.eposta.trim() || !form.eposta.includes("@"))
      h.eposta = "Geçerli bir e-posta adresi girin";
    return h;
  };

  const handleGonder = (e: React.FormEvent) => {
    e.preventDefault();
    const bulunanHatalar = dogrula();
    if (Object.keys(bulunanHatalar).length > 0) {
      setHatalar(bulunanHatalar);
      return;
    }
    onEkle(form);
    // Formu temizle
    setForm({ ad: "", kullaniciAdi: "", eposta: "", telefon: "" });
    setHatalar({});
  };

  const handleDegisim = (alan: keyof YeniKullanici, deger: string) => {
    setForm((prev) => ({ ...prev, [alan]: deger }));
    // Kullanıcı yazmaya başlayınca o alanın hatasını temizle
    if (hatalar[alan]) setHatalar((prev) => ({ ...prev, [alan]: undefined }));
  };

  return (
    <div className="user-form-card">
      <h2 className="form-title">
        <span className="form-icon">➕</span> Yeni Kullanıcı Ekle
      </h2>
      <form onSubmit={handleGonder} className="user-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ad">Ad Soyad *</label>
            <input
              id="ad"
              type="text"
              value={form.ad}
              onChange={(e) => handleDegisim("ad", e.target.value)}
              placeholder="Örn: Ahmet Yılmaz"
              className={hatalar.ad ? "input-error" : ""}
            />
            {hatalar.ad && <span className="error-text">{hatalar.ad}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="kullaniciAdi">Kullanıcı Adı *</label>
            <input
              id="kullaniciAdi"
              type="text"
              value={form.kullaniciAdi}
              onChange={(e) => handleDegisim("kullaniciAdi", e.target.value)}
              placeholder="Örn: ahmetyilmaz"
              className={hatalar.kullaniciAdi ? "input-error" : ""}
            />
            {hatalar.kullaniciAdi && (
              <span className="error-text">{hatalar.kullaniciAdi}</span>
            )}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="eposta">E-posta *</label>
            <input
              id="eposta"
              type="email"
              value={form.eposta}
              onChange={(e) => handleDegisim("eposta", e.target.value)}
              placeholder="ornek@eposta.com"
              className={hatalar.eposta ? "input-error" : ""}
            />
            {hatalar.eposta && <span className="error-text">{hatalar.eposta}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="telefon">Telefon</label>
            <input
              id="telefon"
              type="text"
              value={form.telefon}
              onChange={(e) => handleDegisim("telefon", e.target.value)}
              placeholder="05XX XXX XX XX"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Kullanıcı Ekle
        </button>
      </form>
    </div>
  );
}
