// Bir kullanıcının nasıl görünmesi gerektiğini burada tanımlıyoruz
export interface Kullanici {
  id: number;
  ad: string;
  kullaniciAdi: string;
  eposta: string;
  telefon?: string;
  sirket?: {
    adi: string;
  };
}

// Yeni kullanıcı eklerken doldurulan form alanları
export interface YeniKullanici {
  ad: string;
  kullaniciAdi: string;
  eposta: string;
  telefon?: string;
}
