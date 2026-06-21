import { useState } from "react";
import type { Kullanici } from "~/tipler/kullanici";

interface Props {
  kullanici: Kullanici;
  onGuncelle: (id: number, degisiklikler: Partial<Kullanici>) => void;
  onSil: (id: number) => void;
}

export default function KullaniciKarti({ kullanici, onGuncelle, onSil }: Props) {
  const [duzenlemeModu, setDuzenlemeModu] = useState(false);
  const [form, setForm] = useState({
    ad: kullanici.ad,
    eposta: kullanici.eposta,
    telefon: kullanici.telefon || "",
  });

  const kaydet = () => {
    if (!form.ad.trim() || !form.eposta.trim()) return;
    onGuncelle(kullanici.id, form);
    setDuzenlemeModu(false);
  };

  const iptalEt = () => {
    // Değişiklikleri geri al
    setForm({
      ad: kullanici.ad,
      eposta: kullanici.eposta,
      telefon: kullanici.telefon || "",
    });
    setDuzenlemeModu(false);
  };

  // İsmin baş harflerini al (avatar için)
  const basHarfler = (ad: string) =>
    ad
      .split(" ")
      .map((kelime) => kelime[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className={`user-card ${duzenlemeModu ? "user-card--editing" : ""}`}>
      <div className="card-header">
        <div className="avatar">{basHarfler(kullanici.ad)}</div>
        <div className="card-actions">
          {!duzenlemeModu ? (
            <>
              <button
                className="btn-icon btn-edit"
                onClick={() => setDuzenlemeModu(true)}
                title="Düzenle"
              >
                ✏️
              </button>
              <button
                className="btn-icon btn-delete"
                onClick={() => onSil(kullanici.id)}
                title="Sil"
              >
                🗑️
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-save" onClick={kaydet}>
                Kaydet
              </button>
              <button className="btn btn-cancel" onClick={iptalEt}>
                İptal
              </button>
            </>
          )}
        </div>
      </div>

      {!duzenlemeModu ? (
        // Normal görünüm
        <div className="card-body">
          <h3 className="user-name">{kullanici.ad}</h3>
          <p className="user-username">@{kullanici.kullaniciAdi}</p>
          <div className="user-details">
            <span className="detail-item">
              <span className="detail-icon">✉️</span> {kullanici.eposta}
            </span>
            {kullanici.telefon && (
              <span className="detail-item">
                <span className="detail-icon">📞</span> {kullanici.telefon}
              </span>
            )}
            {kullanici.sirket && (
              <span className="detail-item">
                <span className="detail-icon">🏢</span> {kullanici.sirket.adi}
              </span>
            )}
          </div>
        </div>
      ) : (
        // Düzenleme görünümü
        <div className="card-body edit-mode">
          <div className="edit-group">
            <label>Ad Soyad</label>
            <input
              type="text"
              value={form.ad}
              onChange={(e) => setForm((p) => ({ ...p, ad: e.target.value }))}
            />
          </div>
          <div className="edit-group">
            <label>E-posta</label>
            <input
              type="email"
              value={form.eposta}
              onChange={(e) => setForm((p) => ({ ...p, eposta: e.target.value }))}
            />
          </div>
          <div className="edit-group">
            <label>Telefon</label>
            <input
              type="text"
              value={form.telefon}
              onChange={(e) => setForm((p) => ({ ...p, telefon: e.target.value }))}
            />
          </div>
        </div>
      )}
    </div>
  );
}
