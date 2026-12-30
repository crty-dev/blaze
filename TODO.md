# Durum
İlk masaüstü pencere ve üçgen örneği hazır: `cargo run --example triangle`.

- [x] Başlangıç iskeleti doğrulandı: `cargo build`, `cargo test`, `cargo fmt --check` ve `cargo clippy --all-targets -- -D warnings` başarılı.

## Sırada
- [x] `cargo add wgpu winit pollster` (çevrimdışı, sürümler `Cargo.lock` içinde)
- [x] Pencere aç
- [x] Üçgen çiz (examples/triangle.rs)
- [x] İlk örneği derle, biçim ve Clippy kontrollerini çalıştır, testleri geçir; Windows'ta pencerenin açılıp normal kapanmasını doğrula.
- [x] Windows'ta üçgenin görsel doğrulaması: koyu arka plan üzerinde turuncu üçgen (30.12.2026).
- [ ] Linux ve macOS üzerinde çalıştırma testi
- [ ] Kamera, 3B model, doku
- [ ] MSAA ve anizotropik filtreleme
- [ ] PBR ışık, gölge, HDR
- [ ] Kare süresi ölçümü
- [ ] Lite, Ultra Lite ve Blaze+ ayarları
