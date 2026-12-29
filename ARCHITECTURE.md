# Mimari

Kullanıcı kodu -> Blaze -> wgpu -> DirectX 12 / Vulkan / Metal -> ekran kartı

## Teknolojiler
Rust, wgpu (çizim), winit (pencere), pollster (async bekleme), WGSL (shader)

## Planlanan dosyalar
- src/lib.rs: dışa açık API ve Quality
- src/window.rs: pencere ve olay döngüsü
- src/renderer.rs: wgpu kurulumu ve çizim
- src/shaders/: WGSL dosyaları
- examples/triangle.rs: ilk örnek

Veritabanı yok.
