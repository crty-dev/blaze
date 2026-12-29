# Blaze: yapay zeka kuralları (ana dosya)

Blaze, Rust ile yazılan, kullanımı kolay bir grafik kütüphanesidir. Altta wgpu (DirectX 12, Vulkan, Metal) kullanır.

## Önce oku
PRD.md, ARCHITECTURE.md, TODO.md, DECISIONS.md

## Komutlar
- Derle: `cargo build`
- Test: `cargo test`
- Kontrol: `cargo fmt --check` ve `cargo clippy --all-targets -- -D warnings`

## Kurallar
- Kod tamamen Rust. Shader'lar WGSL (wgpu'nun shader dili).
- wgpu ve winit API'lerini ezberden yazma. Cargo.lock'taki sürümün belgelerine bak.
- `unsafe` yalnızca C arayüzü dosyasında (`src/ffi.rs`) kullanılabilir. Başka yerde gerekirse önce sor.
- C, C++ ve C# desteği `src/ffi.rs` içindeki C arayüzü üzerinden verilir.
- Kütüphane kodunda `unwrap()` yok, hata `Result` ile döner.
- Yeni bağımlılık eklemeden önce sor ve DECISIONS.md'ye yaz.
- Her iş sonunda TODO.md'yi güncelle.
- Ölçmeden "daha hızlı" deme.