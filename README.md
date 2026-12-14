# TaskFlow — SYC Games Görev ve Proje Yönetim Sistemi API

**TaskFlow**, bağımsız oyun geliştirme stüdyosu **SYC Games** bünyesindeki geliştirme ekibinin oyun yapım sürecindeki görevleri, sorumlulukları ve iş akışlarını yönetmesi için geliştirilmiş **Node.js & Express.js** tabanlı bir REST API servisidir.

## Özellikler

- **Tam Kapsamlı CRUD Operasyonları:** Görev ekleme, tüm görevleri listeleme, tek görev detayı görüntüleme, güncelleme (`PUT` / `PATCH`) ve silme.
- **Kalıcı JSON Veri Yönetimi:** Node.js yerleşik `fs` modülü ile veriler `data/tasks.json` dosyasında kalıcı olarak saklanır.
- **Stüdyo Ekibi Doğrulama (Developer Validation):** Görev atamaları yalnızca `data/developers.js` içinde kayıtlı olan aktif ekip üyelerine (tekli veya çoklu olarak) yapılabilir.
- **Özel Logger Middleware:** Gelen her HTTP isteğinin zaman damgasını, metodunu ve endpoint bilgisini kayıt altına alır.
- **Gelişmiş Filtreleme ve Arama:** Durum (`status`), öncelik (`priority`), geliştirici (`developer`) ve anahtar kelimeye (`keyword`) göre dinamik sorgulama.
- **Stüdyo Raporlama Servisi:** Toplam, tamamlanan, devam eden ve bekleyen görevlerin istatistiksel özetini sunar.

## Kullanılan Teknolojiler

- **Node.js**
- **Express.js**
- **File System (`fs`) & Path** (Kalıcı JSON veri depolama)
- **Nodemon** (Geliştirme ortamı otomatik yeniden başlatma)

## Proje Klasör Yapısı

```text
Backend/
├── data/
│   ├── developers.js     # SYC Games geliştirici ekibi verileri
│   └── tasks.json        # Kalıcı görev veritabanı (JSON)
├── middlewares/
│   └── logger.js         # İstek kayıt (Logger) ara katmanı
├── routes/
│   └── taskRoutes.js     # Görev CRUD, filtreleme ve raporlama rotaları
├── Screenshot/           # Postman test ekran görüntüleri
├── .gitignore            # GitHub hariç tutma kuralları
├── index.js              # Ana sunucu giriş dosyası
├── package.json          # Proje bağımlılıkları ve betikler
├── PROJE_TANITIM.md      # Proje tanıtım dokümanı
└── README.md             # Kurulum ve kullanım kılavuzu
```

## Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Repoyu klonlayın veya indirin:**
   ```bash
   git clone <repo-linkiniz>
   cd Backend
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Sunucuyu başlatın:**
   - Geliştirme modu (Nodemon ile):
     ```bash
     npm run dev
     ```
   - Standart başlatma:
     ```bash
     npm start
     ```

4. Sunucu varsayılan olarak **`http://localhost:3000`** adresinde çalışmaya başlayacaktır.

## API Uç Noktaları (Endpoints)

| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/` | API durum ve genel bilgi mesajı |
| `GET` | `/developers` | SYC Games geliştirici ekibini listeler |
| `GET` | `/tasks` | Tüm görevleri listeler (`?status=`, `?priority=`, `?developer=` filtreleme destekler) |
| `GET` | `/tasks/search?keyword=` | Başlık ve açıklamada kelime bazlı arama yapar |
| `GET` | `/tasks/reports/summary` | Stüdyo görev durum özet raporunu getirir |
| `GET` | `/tasks/:id` | Belirli bir ID'ye sahip görevin detayını getirir |
| `POST` | `/tasks` | Yeni görev oluşturur ve geliştirici(ler)e atar |
| `PUT` / `PATCH` | `/tasks/:id` | Mevcut görevin bilgilerini günceller |
| `DELETE` | `/tasks/:id` | Görevi sistemden kalıcı olarak siler |

### Örnek Yeni Görev İsteği (`POST /tasks`)

```json
{
  "title": "Çok Oyunculu (Multiplayer) Lobi Sistemi",
  "description": "Oyuncuların arkadaşlarını odaya davet edip eşleşebileceği sunucu altyapısı.",
  "status": "pending",
  "priority": "high",
  "developer": ["Musa Kolcuk", "Şevval Yusra Çağraş"]
}
```

## Postman Test Ekran Görüntüleri

### 1. Yeni Görev Ekleme (`POST /tasks`)
![Görev Ekleme](./Screenshots/Veri_Ekleme.png)

### 2. Tüm Görevleri Listeleme (`GET /tasks`)
![Görev Listeleme](./Screenshots/Veri_Görüntüleme.png)

### 3. Görev Detayı Görüntüleme (`GET /tasks/:id`)
![Görev Detayı](./Screenshots/Görev_Detay.png)

### 4. Görev Güncelleme (`PUT / PATCH /tasks/:id`)
![Görev Güncelleme](./Screenshots/Güncelleme.png)

### 5. Görev Silme (`DELETE /tasks/:id`)
![Görev Silme](./Screenshots/Silme.png)
