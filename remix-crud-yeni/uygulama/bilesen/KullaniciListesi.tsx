import type { Kullanici } from "~/tipler/kullanici";
import KullaniciKarti from "./KullaniciKarti";

interface Props {
  kullanicilar: Kullanici[];
  onGuncelle: (id: number, degisiklikler: Partial<Kullanici>) => void;
  onSil: (id: number) => void;
}

export default function KullaniciListesi({ kullanicilar, onGuncelle, onSil }: Props) {
  // Liste boşsa kullanıcıya yol göster
  if (kullanicilar.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>Henüz kimse yok</h3>
        <p>Yukarıdaki formu doldurarak ilk kullanıcıyı ekleyebilirsin.</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      <div className="list-header">
        <h2 className="list-title">
          <span className="list-icon">👤</span> Kullanıcılar
          <span className="user-count">{kullanicilar.length}</span>
        </h2>
      </div>
      <div className="cards-grid">
        {kullanicilar.map((k) => (
          <KullaniciKarti
            key={k.id}
            kullanici={k}
            onGuncelle={onGuncelle}
            onSil={onSil}
          />
        ))}
      </div>
    </div>
  );
}
