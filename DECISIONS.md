# Kararlar
1. Vulkan/DirectX yerine doğrudan wgpu: Rust ile yazılmış, tek kodla birden fazla altyapı.
2. Dört ayrı proje yerine tek kod + Quality: hatalar tek yerde düzeltilir.
3. İsim Blaze: crates.io ve GitHub'da uygunluğu henüz kontrol edilmedi.
4. İlk çizim için onaylanan doğrudan bağımlılıklar: `wgpu 31.0.1`, `winit 0.30.13` ve `pollster 1.0.3`. crates.io erişilemediği için `cargo add --offline` ile yerel indeksteki en güncel uyumlu sürümler seçildi; kesin sürümler `Cargo.lock` içinde.
5. İlk masaüstü örneği `blaze::run_triangle()` ile çalışır. Pencere olayları `window.rs`, GPU çizimi `renderer.rs`, shader `shaders/triangle.wgsl` içindedir. Daha genel sahne API'si ve kalite ayarlarının çizime etkisi sonraki aşamaya bırakıldı.
