const NAV = [
  { label: "Trang chủ", href: "/" },
  { label: "Bộ sưu tập", href: "#collection" },
  { label: "Jade", href: "#jade" },
  { label: "Câu chuyện", href: "#story" },
  { label: "Thông tin", href: "#policy" },
  { label: "Liên hệ", href: "#footer" },
];

export function Footer() {
  return (
    <footer id="footer" className="bg-[oklch(0.245_0.035_40)] text-[oklch(0.95_0.01_75)] mt-24">
      <div className="container-brand py-16">
        <div className="text-center mb-12">
          <img
            src="/jade/logo.jpg"
            alt="Solgemmie Jewelry logo"
            width={64}
            height={64}
            className="mx-auto mb-4 h-16 w-16 rounded-full object-cover ring-1 ring-white/20"
          />
          <div className="font-serif text-3xl md:text-4xl italic">Solgemmie</div>
          <div className="tracking-brand text-xs mt-2 text-[oklch(0.74_0.07_75)]">
            JEWELRY · SAIGON
          </div>
          <div className="mt-4 mx-auto h-px w-16 bg-[oklch(0.74_0.07_75)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
          {/* Menu */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-[oklch(0.74_0.07_75)]">Điều hướng</h4>
            <ul className="space-y-2">
              {NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/75 hover:text-[oklch(0.74_0.07_75)] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & contact */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-[oklch(0.74_0.07_75)]">Kết nối</h4>
            <ul className="space-y-2 text-white/75">
              <li>TikTok: Solgemmie Jewelry</li>
              <li>Facebook: /Solgemmie Jewelry</li>
              <li>Zalo: 089.6162.868</li>
              <li className="break-all">IG: @iambngoc._</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="text-[10px] px-2 py-1 border border-white/20 rounded-sm text-white/70">
                Đã thông báo Bộ Công Thương
              </span>
              <span className="text-[10px] px-2 py-1 border border-white/20 rounded-sm text-white/70">
                DMCA Protected
              </span>
            </div>
          </div>

          {/* Tagline */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-[oklch(0.74_0.07_75)]">Solgemmie</h4>
            <p className="text-white/75 leading-relaxed italic font-serif text-base">
              Jewelry Store in Saigon
              <br />
              Design &amp; Made to Order
              <br />
              Since 2012
            </p>
          </div>

          {/* Stores */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-[oklch(0.74_0.07_75)]">Cửa hàng</h4>
            <p className="tracking-brand text-xs text-white/60 mb-1">HỒ CHÍ MINH</p>
            <p className="text-white/80">Phú Nhuận</p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-center text-xs text-white/50">
          © Bản quyền thuộc về Solgemmie Jewelry | Cung cấp bởi Solgemmie Jewelry
        </div>
      </div>
    </footer>
  );
}
