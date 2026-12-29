//! Blaze: kolay, net ve akıcı grafik kütüphanesi.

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
