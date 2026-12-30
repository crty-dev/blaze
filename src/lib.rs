//! Blaze: kolay, net ve akıcı grafik kütüphanesi.

mod renderer;
mod window;

/// Bir pencere açar ve ekrana üçgen çizer. Pencere kapatıldığında döner.
///
/// Masaüstünde ana iş parçacığından çağrılmalıdır.
/// GPU veya pencere oluşturulamazsa hata döner.
pub fn run_triangle() -> Result<(), Box<dyn std::error::Error>> {
    window::run()
}

/// Kalite ayarı.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub enum Quality {
    UltraLite,
    Lite,
    #[default]
    Standard,
    Plus,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn varsayilan_standard() {
        assert_eq!(Quality::default(), Quality::Standard);
    }
}
