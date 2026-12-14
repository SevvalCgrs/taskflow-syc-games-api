# PROJE TANITIM DOKÜMANI
**Proje Adı:** TaskFlow — SYC Games Görev ve Proje Yönetim Sistemi API  
**Geliştirici:** Şevval Yusra Çağraş
**Teknoloji Yığını:** Node.js, Express.js, REST API  

---

## 1. Projenin Amacı
Bu projenin temel amacı, modern backend geliştirme prensiplerini kullanarak gerçek hayat senaryosuna uygun, ölçeklenebilir ve modüler bir **RESTful API** mimarisi tasarlamaktır. Proje kapsamında Express.js yönlendirme (routing) yapıları, özel ara katman (middleware) geliştirme, HTTP durum kodları yönetimi ve kalıcı JSON veri işlemleri uygulamalı olarak hayata geçirilmiştir.

## 2. Proje Senaryosu
**SYC Games**, yeni bir aksiyon-macera oyunu geliştiren bağımsız bir oyun yazılım stüdyosudur. Stüdyo bünyesinde oyun mekanikleri, bölüm tasarımı, ses/müzik, arayüz sanat tasarımı ve kalite güvence (QA) alanlarında çalışan 6 kişilik bir geliştirme ekibi bulunmaktadır.

Oyun geliştirme sürecinde görevlerin dağınık ilerlemesini önlemek amacıyla geliştirilen **TaskFlow API**; yeni görevlerin oluşturulmasını, bu görevlerin stüdyoda kayıtlı bir veya birden fazla geliştiriciye atanmasını, görev durumlarının (`pending`, `in-progress`, `completed`) ve öncelik seviyelerinin (`low`, `medium`, `high`) takip edilmesini sağlamaktadır.

## 3. Sistem Mimarisi ve Teknik Özellikler
- **Modüler Mimari:** Kod okunabilirliğini ve bakım kolaylığını sağlamak amacıyla sunucu yapılandırması (`index.js`), yönlendirmeler (`routes/`), ara katmanlar (`middlewares/`) ve veri kaynakları (`data/`) birbirinden ayrılmıştır.
- **Özel Logger Middleware:** Sisteme gelen her HTTP isteği, zaman damgası (`ISO 8601`), HTTP metodu ve hedef URL bilgisiyle kayıt altına alınmaktadır.
- **Veri Bütünlüğü ve Ekip Kontrolü:** Yeni bir görev oluşturulurken veya güncellenirken yalnızca `developers.js` kaynağında tanımlı aktif stüdyo çalışanlarına atama yapılmasına izin verilerek hatalı veri girişi engellenmiştir.
- **Kalıcı Veri Depolama:** Tüm CRUD işlemleri Node.js dosya sistemi (`fs`) üzerinden `tasks.json` dosyasına anlık olarak işlenmektedir.
- **Gelişmiş Sorgulama ve Raporlama:** Temel CRUD operasyonlarına ek olarak çoklu kriterli filtreleme, anahtar kelime bazlı arama ve stüdyo genel ilerleme durumunu özetleyen raporlama servisi sisteme entegre edilmiştir.
