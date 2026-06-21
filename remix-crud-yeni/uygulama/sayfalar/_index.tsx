import type { MetaFunction } from "@remix-run/node";
import { useKullanicilar } from "~/kanca/useKullanicilar";
import KullaniciFormu from "~/bilesen/KullaniciFormu";
import KullaniciListesi from "~/bilesen/KullaniciListesi";

export const meta: MetaFunction = () => [
  { title: "Kullanıcı Yönetimi" },
  { name: "description", content: "Remix ile yapılmış CRUD uygulaması" },
];

export default function AnaSayfa() {
  const {
    kullanicilar,
    yukleniyor,
    hata,
    kullaniciEkle,
    kullaniciGuncelle,
    kullaniciSil,
    sifirla,
  } = useKullanicilar();

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div>
          <h1>👥 Kullanıcı Yönetimi</h1>
          <p className="subtitle">Remix · TypeScript · LocalStorage · JSONPlaceholder API</p>
        </div>
        <button className="btn-reset" onClick={sifirla}>
          🔄 Sıfırla
        </button>
      </header>

      <main className="main-content">
        {yukleniyor ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Kullanıcılar yükleniyor…</p>
          </div>
        ) : hata ? (
          <div className="error-state">
            <div className="error-icon">⚠️</div>
            <p>{hata}</p>
            <button
              className="btn btn-primary"
              onClick={sifirla}
              style={{ marginTop: "1rem", width: "auto", padding: "0.6rem 1.5rem" }}
            >
              Tekrar Dene
            </button>
          </div>
        ) : (
          <>
            <KullaniciFormu onEkle={kullaniciEkle} />
            <KullaniciListesi
              kullanicilar={kullanicilar}
              onGuncelle={kullaniciGuncelle}
              onSil={kullaniciSil}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        Remix CRUD Uygulaması · TNC Web Geliştirme Eğitimi · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
