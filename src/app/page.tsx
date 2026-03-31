import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import HeroEntrance from "@/components/HeroEntrance";
import WaitlistForm from "@/components/WaitlistForm";

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollReveal />
      <HeroEntrance />

      {/* HERO */}
      <section id="hero">
        <div className="hero-photo" style={{ backgroundImage: "url('/hub-1.jpg')" }} />
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-orb" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Dibangun di Atas Solana</div>
            <h1 className="hero-title">
              Rumah Permanen<br />
              bagi <span className="grad-text">Inovator Digital</span><br />
              di Bali.
            </h1>
            <p className="hero-sub">
              <strong>Coworking · Coliving · Kafe · Event · Token HUB</strong> — semua dalam satu atap di Canggu. Komunitasnya sudah ada. Kini ada rumahnya.
            </p>
            <div className="hero-btns">
              <a href="#waitlist" className="btn-primary">Daftar Sekarang →</a>
              <a href="#token" className="btn-ghost">Lihat Sistem Token</a>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          Gulir
        </div>
      </section>

      {/* SPACE GALLERY */}
      <section id="space" className="section">
        <div className="container">
          <div className="reveal">
            <div className="label">Ruang Kami</div>
            <h2 className="section-title">Dirancang untuk inovator,<br />dibangun di <span className="grad-text">jantung Bali.</span></h2>
          </div>
          <div className="hub-gallery reveal reveal-delay-1">
            <div className="hub-gallery-main">
              <img src="/hub-1.jpg" alt="SuperHub Interior" />
              <div className="hub-gallery-overlay">
                <span className="hub-gallery-caption">Canggu, Bali — tempat ide bertemu kolaborasi</span>
              </div>
            </div>
            <div className="hub-gallery-side">
              <div className="hub-gallery-side-img">
                <img src="/hub-2.jpg" alt="SuperHub Space" />
              </div>
              <div className="hub-stat-card">
                <div className="hub-stat-num grad-text">1 Atap</div>
                <div className="hub-stat-label">Semua dalam satu alamat</div>
                <div className="hub-stat-items">
                  <span>30 Kamar Kapsul</span>
                  <span>Coworking 80 Kursi</span>
                  <span>Event Space 150 pax</span>
                  <span>Kafe · Gym · Laundry</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="section">
        <div className="container">
          <div className="reveal">
            <div className="label">Tantangan</div>
            <h2 className="section-title">Ekosistem digital Bali terus tumbuh.<br />Infrastrukturnya belum mengikuti.</h2>
          </div>
          <div className="stat-grid">
            <div className="stat-card reveal reveal-delay-1">
              <div className="stat-num grad-text">Ribuan</div>
              <div className="stat-label">Inovator, pendiri startup, dan investor teknologi tiba di Bali setiap tahun untuk hackathon, konferensi, dan pertemuan komunitas.</div>
            </div>
            <div className="stat-card reveal reveal-delay-2">
              <div className="stat-num" style={{ color: "var(--gold)" }}>Nol</div>
              <div className="stat-label">Infrastruktur permanen yang mendukung mereka. Tidak ada pusat komunitas. Tidak ada basis yang bisa ditinggali.</div>
            </div>
            <div className="stat-card reveal reveal-delay-3">
              <div className="stat-num" style={{ color: "rgba(255,112,64,0.75)" }}>∞</div>
              <div className="stat-label">Nilai yang hilang setiap bulan saat para pendiri datang, terhubung sebentar, lalu pergi — tanpa jangkar permanen.</div>
            </div>
          </div>
          <p className="problem-quote reveal">
            <span>&quot;Komunitasnya sudah terbentuk.</span><br />Pusatnya belum ada.&quot;
          </p>
        </div>
      </section>

      {/* FACILITIES */}
      <section id="facilities" className="section">
        <div className="container">
          <div className="fac-header">
            <div className="reveal">
              <div className="label">Fasilitas</div>
              <h2 className="section-title">Semua yang dibutuhkan<br />inovator. Satu alamat.</h2>
            </div>
            <p className="section-sub reveal" style={{ textAlign: "right", maxWidth: "320px" }}>
              Canggu, Bali — dibangun khusus untuk komunitas digital. Bukan sekadar coworking dengan tambahan. Ini infrastruktur komunitas.
            </p>
          </div>
          <div className="fac-photo-grid">
            {[
              { img: "/coworking.jpg", alt: "Coworking Space", tag: "Coworking", name: "Ruang Kerja Profesional", desc: "Meja dedicated, pod privat, dan ruang rapat — konektivitas kelas enterprise.", span: true },
              { img: "/capsule.jpg", alt: "Capsule Coliving", tag: "Coliving", name: "30 Kamar Kapsul", desc: "20 standar, 10 premium. Tersedia harian dan bulanan.", span: false },
              { img: "/fnb-1.jpg", alt: "Kafe SuperHub", tag: "F&B", name: "Kafe & Restoran", desc: "Pusat sosial hub. Buka 07.00–22.00. Berbagai metode pembayaran.", span: false },
              { img: "/events.jpg", alt: "Event Space", tag: "Event", name: "Ruang Event", desc: "Venue untuk hackathon, konferensi, pertemuan investor, dan acara privat.", span: true },
              { img: "/gym.jpg", alt: "Gym & Fitness", tag: "Fitness", name: "Gym & Wellness", desc: "Fasilitas fitness lengkap dalam satu gedung. Bangun karir dan tubuhmu di sini.", span: false },
              { img: "/laundry.jpg", alt: "Laundry", tag: "Layanan", name: "Laundry On-Demand", desc: "Layanan laundry harian. Semua kebutuhan hidup dalam satu atap.", span: false },
              { img: "/fnb-2.jpg", alt: "Dining Area", tag: "Dining", name: "Area Makan & Santai", desc: "Nikmati suasana tropis Bali sambil bekerja atau bersantai bersama komunitas.", span: false },
            ].map((f, i) => (
              <div key={f.tag} className={`fac-photo-card reveal reveal-delay-${(i % 3) + 1}${f.span ? " span-2" : ""}`}>
                <img src={f.img} alt={f.alt} loading="lazy" />
                <div className="fac-photo-info">
                  <div className="fac-photo-tag">{f.tag}</div>
                  <div className="fac-photo-name">{f.name}</div>
                  <div className="fac-photo-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOKEN */}
      <section id="token" className="section">
        <div className="container">
          <div className="token-layout">
            <div>
              <div className="reveal">
                <div className="label">Token HUB</div>
                <h2 className="section-title">Miliki bagiannya.<br />Terima bagi hasil tiap bulan.</h2>
                <p className="section-sub">80% pendapatan bersih hub mengalir langsung ke pemegang token melalui kontrak pintar — otomatis, transparan, dan tercatat di blockchain.</p>
              </div>
              <ul className="token-util-list">
                {[
                  { icon: "💸", title: "Bagi Hasil", desc: "80% laba bersih didistribusikan bulanan via kontrak pintar Solana. Tanpa perantara.", delay: "reveal-delay-1" },
                  { icon: "🏆", title: "Tingkat Keanggotaan", desc: "Builder → Founder → Partner → Genesis. Semakin banyak token, semakin besar akses.", delay: "reveal-delay-2" },
                  { icon: "🎯", title: "Diskon & Pemesanan Prioritas", desc: "Coworking, coliving, kafe, dan ruang event diutamakan untuk pemegang token.", delay: "reveal-delay-3" },
                  { icon: "🗳", title: "Hak Suara Komunitas", desc: "Pemegang tier Genesis memilih keputusan hub. Diatur oleh kode, bukan individu.", delay: "" },
                ].map((u) => (
                  <li key={u.title} className={`reveal ${u.delay}`}>
                    <span className="util-icon">{u.icon}</span>
                    <div>
                      <div className="util-title">{u.title}</div>
                      <div className="util-desc">{u.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "36px" }} className="reveal">
                <a href="#waitlist" className="btn-primary">Dapatkan Akses Awal →</a>
              </div>
            </div>
            <div className="reveal reveal-delay-2">
              <div className="token-card">
                <div className="token-symbol">$HUB</div>
                <div className="token-name">Token SuperHub · SPL · Solana</div>
                <div className="token-stats">
                  <div className="tstat">
                    <div className="tstat-val grad-text">100 Juta</div>
                    <div className="tstat-key">Total Pasokan</div>
                  </div>
                  <div className="tstat">
                    <div className="tstat-val" style={{ color: "var(--gold)" }}>Tetap</div>
                    <div className="tstat-key">Suplai Tidak Bertambah</div>
                  </div>
                  <div className="tstat">
                    <div className="tstat-val" style={{ color: "var(--teal)" }}>~11,2%</div>
                    <div className="tstat-key">Target Imbal Hasil Thn 3</div>
                  </div>
                  <div className="tstat">
                    <div className="tstat-val">$42 Juta</div>
                    <div className="tstat-key">Estimasi Valuasi</div>
                  </div>
                </div>
                <div className="token-chain">
                  <span className="chain-label">◎ Solana Mainnet · Standar Token SPL</span>
                  <span style={{ color: "var(--teal)", fontSize: "0.8rem" }}>⬡ Didukung Aset Nyata</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section id="tiers" className="section">
        <div className="container">
          <div className="tier-header">
            <div className="reveal">
              <div className="label">Keanggotaan</div>
              <h2 className="section-title">Tier Anda. Akses Anda.</h2>
              <p className="section-sub">Pegang Token HUB untuk membuka akses yang semakin dalam ke hub dan hasil pendapatannya.</p>
            </div>
          </div>
          <div className="tiers-grid">
            <div className="tier-card tier-1 reveal reveal-delay-1">
              <div className="tier-name">Builder</div>
              <div className="tier-amount">1.000 $HUB</div>
              <div className="tier-divider" />
              <ul className="tier-perks">
                <li>Akses coworking</li>
                <li>Event komunitas</li>
                <li>Diskon fasilitas dasar</li>
                <li>Partisipasi bagi hasil</li>
              </ul>
            </div>
            <div className="tier-card tier-2 reveal reveal-delay-2">
              <div className="tier-name">Founder</div>
              <div className="tier-amount">5.000 $HUB</div>
              <div className="tier-divider" />
              <ul className="tier-perks">
                <li>Semua benefit Builder</li>
                <li>Akses meja prioritas</li>
                <li>Jaringan mentorship</li>
                <li>Diskon F&amp;B</li>
              </ul>
            </div>
            <div className="tier-card tier-3 featured reveal reveal-delay-3">
              <div className="tier-badge">Direkomendasikan</div>
              <div className="tier-name">Partner</div>
              <div className="tier-amount">25.000 $HUB</div>
              <div className="tier-divider" />
              <ul className="tier-perks">
                <li>Semua benefit Founder</li>
                <li>Akses kantor privat</li>
                <li>Akses jaringan investor</li>
                <li>Bagi hasil premium</li>
              </ul>
            </div>
            <div className="tier-card tier-4 reveal" style={{ transitionDelay: "0.4s" }}>
              <div className="tier-name">Genesis</div>
              <div className="tier-amount">100.000 $HUB</div>
              <div className="tier-divider" />
              <ul className="tier-perks">
                <li>Semua benefit Partner</li>
                <li>Hak suara tata kelola</li>
                <li>Hak penamaan ruangan</li>
                <li>Keanggotaan seumur hidup</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ONCHAIN */}
      <section id="onchain" className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "64px" }} className="reveal">
            <div className="label">Mengapa Berbasis Blockchain</div>
            <h2 className="section-title" style={{ textAlign: "center" }}>&quot;Kepercayaan tidak diminta.<br />Ia dapat dibuktikan.&quot;</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>Penggalangan dana konvensional membawa risiko yang membuatnya tidak ideal. Sistem berbasis blockchain adalah satu-satunya model yang melindungi investor secara struktural.</p>
          </div>
          <div className="onchain-grid">
            {[
              { num: "01", title: "Transparan", desc: "Seluruh aliran modal tercatat di blockchain. Dapat diaudit secara publik oleh investor kapan saja — tanpa perantara, tanpa kepercayaan buta.", delay: "reveal-delay-1" },
              { num: "02", title: "Otomatis", desc: "Kontrak pintar mengeksekusi distribusi bagi hasil bulanan tanpa campur tangan manusia. Tidak ada pendiri yang dapat menunda atau mengalihkan pembayaran.", delay: "reveal-delay-2" },
              { num: "03", title: "Likuid", desc: "Pasar sekunder diatur oleh kode, bukan oleh individu. Tidak dapat ditutup sembarangan. Investor memiliki opsi keluar yang nyata.", delay: "reveal-delay-3" },
            ].map((c) => (
              <div key={c.num} className={`onchain-card reveal ${c.delay}`}>
                <div className="onchain-num">{c.num}</div>
                <div className="onchain-title">{c.title}</div>
                <div className="onchain-desc">{c.desc}</div>
              </div>
            ))}
          </div>
          <div className="solana-lockup reveal">
            <div className="solana-dot">◎</div>
            <div className="solana-text">Dibangun di Atas <span>Solana</span> — Finalitas Sub-detik · Biaya Rendah · Ekosistem SEA yang Kuat</div>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="section">
        <div className="container">
          <div className="roadmap-header reveal">
            <div className="label">Peta Jalan</div>
            <h2 className="section-title">Dari Canggu ke seluruh dunia.</h2>
            <p className="section-sub">Satu hub membuktikan modelnya. Merek ini kemudian berkembang secara global.</p>
          </div>
          <div className="roadmap-track">
            {[
              { phase: "Kini", year: "Fase 1 — Kini", title: "Hub MVP Aktif", active: true, items: ["Properti ditandatangani, Canggu", "30 kamar beroperasi", "Token HUB diluncurkan", "BEP pada Bulan 7–9"], delay: "reveal-delay-1" },
              { phase: "Skala", year: "Fase 2 — Skala", title: "Properti Permanen", active: false, items: ["Penjualan token publik", "Target penggalangan $10 Juta", "500+ pemegang token", "Distribusi bagi hasil perdana"], delay: "reveal-delay-2" },
              { phase: "Ekspansi", year: "Fase 3 — Ekspansi", title: "Franchise Pertama", active: false, items: ["Ubud atau Chiang Mai", "Panduan franchise aktif", "Tata kelola komunitas aktif", "2 hub beroperasi"], delay: "reveal-delay-3" },
              { phase: "Jaringan", year: "Fase 4 — Jaringan", title: "Jaringan $1 Miliar", active: false, items: ["5+ hub secara global", "Lisbon, Dubai, Singapura", "Tata kelola komunitas penuh", "Target: 26–41% Imbal Hasil"], delay: "" },
            ].map((p) => (
              <div key={p.phase} className={`roadmap-phase reveal ${p.delay}`}>
                <div className={`phase-dot${p.active ? " active" : ""}`}>{p.phase}</div>
                <div className="phase-year">{p.year}</div>
                <div className="phase-title">{p.title}</div>
                <ul className="phase-items">
                  {p.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" className="section">
        <div className="container">
          <div className="partners-center reveal">
            <div className="label">Ekosistem</div>
            <h2 className="section-title">Didukung oleh ekosistem.</h2>
            <p className="section-sub">Selaras dengan para builder, dana investasi, dan yayasan yang membentuk ekosistem digital di Asia Tenggara.</p>
          </div>
          <div className="partners-row">
            {["Solana Foundation", "Superteam Indonesia", "Tokenize Indonesia Accelerator"].map((name, i) => (
              <div key={name} className={`partner-pill reveal reveal-delay-${i + 1}`}>
                <div className="partner-dot" />
                {name}
              </div>
            ))}
          </div>
          <p className="angels-note reveal">+ Investor awal dari komunitas teknologi Bali · Terkonfirmasi: $5K–$30K berkomitmen</p>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className="section">
        <div className="container">
          <div className="waitlist-inner">
            <div className="reveal">
              <div className="label">Akses Awal</div>
              <h2 className="section-title">Jadilah bagian dari hub<br />sebelum dibuka.</h2>
              <p className="section-sub">Daftar untuk akses awal, informasi putaran investasi, dan alokasi prioritas Token HUB.</p>
            </div>
            <WaitlistForm />
            <p className="fine-print reveal reveal-delay-2">Tanpa spam. Pendukung awal mendapat akses prioritas ke putaran investasi.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="nav-logo"><span>Super</span>Hub</div>
              <p>Hub komunitas digital terpadu pertama di Bali. Canggu, Indonesia.</p>
            </div>
            <div className="footer-links">
              <a href="#problem">Tentang</a>
              <a href="#token">Sistem Token</a>
              <a href="#roadmap">Peta Jalan</a>
              <a href="#waitlist">Kontak</a>
            </div>
            <div className="footer-social">
              <a href="#" className="social-btn" title="Twitter/X">𝕏</a>
              <a href="#" className="social-btn" title="Telegram">✈</a>
              <a href="#" className="social-btn" title="Discord">⌘</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2025 SuperHub · Canggu, Bali, Indonesia · Dokumentasi v0.2 · Rahasia</p>
            <div className="built-badge">◎ Dibangun di Atas Solana</div>
          </div>
        </div>
      </footer>
    </>
  );
}
