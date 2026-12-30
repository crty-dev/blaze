![Blaze: Fast. Sharp. Rust.](blaze-logo/github_banner.png)

# Blaze

Rust ile kolay, net ve akıcı grafik kütüphanesi. Altta [wgpu](https://wgpu.rs) üzerinden DirectX 12, Vulkan ve Metal kullanmayı hedefler.

> **Durum:** İlk pencere ve WGSL üçgen örneği hazır.

## Hedef

Birkaç satır kodla, ayar yapmadan net görüntü. İlk çalışan masaüstü örneği:

```rust
fn main() -> Result<(), Box<dyn std::error::Error>> {
    blaze::run_triangle()
}
```

Örneği çalıştırmak için:

```bash
cargo run --example triangle
```

## Sürümler

Tek kod, dört kalite ayarı:

| Sürüm | Kodda | Hedef |
|---|---|---|
| Blaze+ | `Quality::Plus` | Gerçekçi ışık, yumuşak gölge, HDR |
| Blaze | `Quality::Standard` | Kalite ve hız dengesi |
| Blaze Lite | `Quality::Lite` | Basit ışık ve gölge |
| Blaze Ultra Lite | `Quality::UltraLite` | Sadece temel çizim |

## Kurulum

1. [Rust'ı kur](https://rustup.rs).
2. Projeyi indir ve test et:

```bash
git clone https://github.com/crty-dev/blaze.git
cd blaze
cargo test
```

## Yol haritası

- [x] Proje iskeleti ve `Quality` ayarı
- [x] Pencere ve ilk üçgen
- [ ] Kamera, 3B model, doku
- [ ] MSAA ve anizotropik filtreleme
- [ ] PBR ışık, gölge, HDR
- [ ] Kare süresi ölçümü

## Geliştirme

```bash
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
```

Yapay zeka araçları için kurallar [AGENTS.md](AGENTS.md) dosyasında. Ayrıntılar: [PRD](PRD.md), [Mimari](ARCHITECTURE.md), [Yapılacaklar](TODO.md), [Kararlar](DECISIONS.md).
