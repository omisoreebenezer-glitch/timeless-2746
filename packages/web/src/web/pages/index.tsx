import { useEffect, useRef, useState } from "react";

// Icons (inline SVG to avoid import issues)
const CameraIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const VideoIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7"/>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
  </svg>
);

const MicIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.4 2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

// Reveal hook
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

// Sticky header hook
function useStickyHeader() {
  useEffect(() => {
    const header = document.getElementById("main-header");
    const handleScroll = () => {
      if (window.scrollY > 60) {
        header?.classList.add("header-scrolled");
      } else {
        header?.classList.remove("header-scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}

const WHATSAPP_NUMBER = "2348139098017";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Timeless%20Creative%20Hub%2C%20I%20want%20to%20book%20a%20session.`;

const services = [
  {
    icon: <CameraIcon />,
    title: "Photography Studio",
    desc: "Fully equipped studio with professional lighting, backdrops, and top-tier camera gear. Perfect for portraits, fashion, brand shoots, and product photography.",
    features: ["Professional lighting rigs", "Multiple backdrop options", "High-res camera equipment", "On-site editing station"],
    img: "/s1.webp",
  },
  {
    icon: <VideoIcon />,
    title: "Content Creation",
    desc: "A curated space designed for creators. Shoot reels, YouTube content, brand videos, and social media visuals in a premium, aesthetically designed environment.",
    features: ["Aesthetic set designs", "Ring lights & key lights", "Teleprompter available", "Private jet & luxury sets"],
    img: "/s2.webp",
  },
  {
    icon: <MicIcon />,
    title: "Podcast Studio",
    desc: "Soundproofed, broadcast-ready podcast studio with professional mics, mixers, and acoustic treatment — everything you need for a world-class audio experience.",
    features: ["Broadcast-grade microphones", "Acoustic treatment", "Multi-guest setup (4 seats)", "Live streaming ready"],
    img: "/s3.webp",
  },
];

const testimonials = [
  {
    name: "Funmilayo Adebayo",
    role: "Fashion Blogger",
    text: "Timeless Creative Hub completely transformed my content game. The studio setup, the lighting, the vibes — everything was perfect. My best shoot ever!",
    rating: 5,
  },
  {
    name: "Chukwuemeka Obi",
    role: "Podcast Host",
    text: "I've recorded at several studios in Osogbo — nothing comes close to Timeless. The sound quality is exceptional and the team made the whole process effortless.",
    rating: 5,
  },
  {
    name: "Amara Nwosu",
    role: "Brand Photographer",
    text: "As a professional photographer, I'm very particular about studio quality. Timeless checks every box. My clients always love the results we get here.",
    rating: 5,
  },
  {
    name: "Tunde Oshodi",
    role: "Content Creator",
    text: "The private jet set and luxury backgrounds set my content apart from everyone else. Booked 3 times already. Worth every naira!",
    rating: 5,
  },
  {
    name: "Ngozi Williams",
    role: "Entrepreneur",
    text: "I needed brand photos for my business launch and Timeless delivered beyond expectations. Professional, warm, and incredibly skilled.",
    rating: 5,
  },
];

const portfolioItems = [
  { img: "/s1.webp", label: "Portrait Photography", category: "portraits" },
  { img: "/s2.webp", label: "Content Creation", category: "content" },
  { img: "/s3.webp", label: "Podcast Studio", category: "podcast" },
  { img: "/s4.webp", label: "Fashion Shoot", category: "fashion" },
  { img: "/s5.webp", label: "Studio Session", category: "portraits" },
  { img: "/s1.webp", label: "Brand Photography", category: "content" },
];

const categories = ["All", "Portraits", "Fashion", "Podcast", "Content"];

function Hero3DScript() {
  useEffect(() => {
    if ((window as any).__hero3dLoaded) { initHero3D(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = () => { (window as any).__hero3dLoaded = true; initHero3D(); };
    document.head.appendChild(s);
    return () => {};
  }, []);
  return null;
}

function initHero3D() {
  const THREE = (window as any).THREE;
  const canvas = document.getElementById('h3c') as HTMLCanvasElement;
  if (!canvas || (canvas as any).__h3init) return;
  (canvas as any).__h3init = true;
  const W = canvas.parentElement!.clientWidth, H = window.innerHeight;
  canvas.style.height = H + 'px';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(W, H); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040403);
  scene.fog = new THREE.FogExp2(0x040403, 0.022);
  const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 150);
  camera.position.set(0, 1.5, 16); camera.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0x111111, 2));
  const key = new THREE.DirectionalLight(0xf5d020, 4); key.position.set(6, 10, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x2244aa, 2); rim.position.set(-8, 2, -6); scene.add(rim);
  const fill = new THREE.PointLight(0xf5d020, 3, 25); fill.position.set(-3, 6, 2); scene.add(fill);
  const arcMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, side: THREE.DoubleSide });
  const arcGold = new THREE.MeshBasicMaterial({ color: 0xf5d020, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
  function makeArc(r: number, tube: number, thetaStart: number, thetaLen: number, mat: any) {
    const g = new THREE.TorusGeometry(r, tube, 8, 120, thetaLen);
    const m = new THREE.Mesh(g, mat); m.rotation.z = thetaStart; return m;
  }
  const arcGroup = new THREE.Group();
  arcGroup.add(makeArc(6, 0.025, Math.PI * 0.5, Math.PI * 1.1, arcMat));
  arcGroup.add(makeArc(7.5, 0.018, Math.PI * 1.2, Math.PI * 0.9, arcMat));
  arcGroup.add(makeArc(9, 0.012, Math.PI * 0.1, Math.PI * 1.4, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.04 })));
  arcGroup.add(makeArc(4.5, 0.035, -Math.PI * 0.3, Math.PI * 0.7, arcGold));
  arcGroup.rotation.x = 0.3; scene.add(arcGroup);
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, metalness: 0.98, roughness: 0.05 });
  const lensRingMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.9, roughness: 0.2 });
  const lensGlassMat = new THREE.MeshStandardMaterial({ color: 0x0a0a12, metalness: 0.3, roughness: 0.0, transparent: true, opacity: 0.85 });
  const lensGroup = new THREE.Group();
  lensGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 2.8, 64), lensMat));
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6 - i * 0.06, 0.04, 16, 64), lensRingMat);
    ring.rotation.x = Math.PI / 2; ring.position.y = -1.4 + i * 0.7; lensGroup.add(ring);
  }
  const glass = new THREE.Mesh(new THREE.CircleGeometry(1.55, 64), lensGlassMat);
  glass.position.y = 1.4; glass.rotation.x = -Math.PI / 2; lensGroup.add(glass);
  const innerGlass = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.MeshStandardMaterial({ color: 0x0a0a1a, metalness: 0.1, roughness: 0, transparent: true, opacity: 0.9 }));
  innerGlass.position.y = 1.42; innerGlass.rotation.x = -Math.PI / 2; lensGroup.add(innerGlass);
  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.06, 16, 64), new THREE.MeshStandardMaterial({ color: 0xf5d020, metalness: 0.95, roughness: 0.05 }));
  goldRing.rotation.x = Math.PI / 2; goldRing.position.y = 1.4; lensGroup.add(goldRing);
  lensGroup.rotation.z = 0.15; lensGroup.position.set(2.5, -0.5, 0); scene.add(lensGroup);
  const pCount = 1800, pGeo = new THREE.BufferGeometry(), pp = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const r = 6 + Math.random() * 18, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
    pp[i * 3] = r * Math.sin(p) * Math.cos(t); pp[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); pp[i * 3 + 2] = r * Math.cos(p);
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xf5d020, size: 0.05, transparent: true, opacity: 0.4, sizeAttenuation: true })));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.2, sizeAttenuation: true })));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x060605, metalness: 0.7, roughness: 0.3 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -6; scene.add(floor);
  const grid = new THREE.GridHelper(60, 40, 0xf5d02011, 0x111111);
  grid.position.y = -5.98; (grid.material as any).transparent = true; (grid.material as any).opacity = 0.25; scene.add(grid);
  let mx = 0, my = 0, tx = 0, ty = 0;
  const ring = document.getElementById('h3cursor-ring') as HTMLElement;
  const wrap = canvas.parentElement!;
  wrap.addEventListener('mousemove', (e: MouseEvent) => {
    const r = wrap.getBoundingClientRect();
    mx = ((e.clientX - r.left) / W - 0.5) * 2; my = ((e.clientY - r.top) / H - 0.5) * 2;
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; ring.style.opacity = '1';
  });
  wrap.addEventListener('mouseleave', () => { ring.style.opacity = '0'; });
  let burst: any[] = [];
  canvas.addEventListener('click', (e: MouseEvent) => {
    const rb = wrap.getBoundingClientRect();
    const x = ((e.clientX - rb.left) / W - 0.5) * 20, y = -((e.clientY - rb.top) / H - 0.5) * 10;
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), new THREE.MeshBasicMaterial({ color: 0xf5d020, transparent: true, opacity: 1 }));
      m.position.set(x * .5, y * .5, 0);
      const v = new THREE.Vector3((Math.random() - .5) * .4, (Math.random() - .5) * .4, (Math.random() - .5) * .3);
      scene.add(m); burst.push({ mesh: m, vel: v, life: 1 });
    }
  });
  let t = 0;
  let animId: number;
  function loop() {
    animId = requestAnimationFrame(loop); t += 0.007;
    tx += (mx - tx) * .05; ty += (my - ty) * .05;
    lensGroup.rotation.y = t * .18 + tx * .3; lensGroup.rotation.x = Math.sin(t * .3) * .08 + ty * .2;
    lensGroup.position.y = -0.5 + Math.sin(t * .4) * .15;
    arcGroup.rotation.y = t * .04 + tx * .15; arcGroup.rotation.z = t * .02;
    camera.position.x += (tx * 3 - camera.position.x) * .04;
    camera.position.y += (-ty * 2 + 1.5 - camera.position.y) * .04;
    camera.lookAt(0, 0, 0);
    fill.position.x = Math.sin(t * .6) * 4; fill.position.z = Math.cos(t * .6) * 3;
    burst = burst.filter((p: any) => {
      p.life -= 0.035; p.mesh.position.add(p.vel); p.vel.y -= 0.012;
      p.mesh.material.opacity = p.life;
      if (p.life <= 0) { scene.remove(p.mesh); return false; } return true;
    });
    renderer.render(scene, camera);
  }
  loop();
  (canvas as any).__h3cleanup = () => { cancelAnimationFrame(animId); renderer.dispose(); };
}

export default function HomePage() {
  useReveal();
  useStickyHeader();

  const [logoSplash, setLogoSplash] = useState(true);
  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashVisible(false), 2000);
    const removeTimer = setTimeout(() => setLogoSplash(false), 2800);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", service: "", date: "", phone: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredPortfolio = portfolioItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory.toLowerCase()
  );

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Timeless Creative Hub! I'd like to book a session.%0A%0AName: ${encodeURIComponent(formData.name)}%0AService: ${encodeURIComponent(formData.service)}%0APreferred Date: ${encodeURIComponent(formData.date)}%0APhone: ${encodeURIComponent(formData.phone)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setFormSubmitted(true);
  };

  return (
    <div style={{ background: "var(--black)", minHeight: "100vh" }}>

      {/* ─── LOGO SPLASH ─── */}
      {logoSplash && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: splashVisible ? 1 : 0,
          transition: "opacity 0.8s ease",
          pointerEvents: splashVisible ? "all" : "none",
        }}>
          <img
            src="/logo.webp"
            alt="Timeless Creative Hub"
            style={{ width: "clamp(280px, 50vw, 600px)", height: "auto" }}
          />
        </div>
      )}

      {/* ─── STICKY HEADER ─── */}
      <header
        id="main-header"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 40px",
          height: "76px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.3s ease",
          background: "transparent",
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
          <img src="/logo.webp" alt="Timeless Creative Hub" style={{ height: "40px", width: "auto" }} />
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", gap: "36px", alignItems: "center" }}
          className="hidden md:flex">
          {["Services", "Portfolio", "About", "Testimonials", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: "rgba(250,250,250,0.75)",
                textDecoration: "none",
                fontSize: "0.82rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.75)")}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#booking" className="btn-primary hidden md:inline-flex" style={{ padding: "11px 24px", fontSize: "0.78rem" }}>
          Book a Session
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{ display: "block", width: "24px", height: "2px", background: menuOpen ? "var(--gold)" : "var(--white)", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <span style={{ display: "block", width: "24px", height: "2px", background: menuOpen ? "var(--gold)" : "var(--white)", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: "24px", height: "2px", background: menuOpen ? "var(--gold)" : "var(--white)", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </div>
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "rgba(10,10,10,0.98)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "32px",
          padding: "80px 40px",
        }}>
          {["Services", "Portfolio", "About", "Testimonials", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "var(--white)",
                textDecoration: "none",
                fontSize: "1.8rem",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--white)")}
            >
              {item}
            </a>
          ))}
          <a href="#booking" onClick={() => setMenuOpen(false)} className="btn-primary" style={{ marginTop: "16px" }}>
            Book a Session
          </a>
        </div>
      )}

      {/* ─── HERO SECTION (3D) ─── */}
      <section id="home" style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
        <style>{`
          #hero3d-wrap *{margin:0;padding:0;box-sizing:border-box}
          #hero3d-wrap{width:100%;height:100vh;position:relative;background:#000;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif}
          #h3c{display:block;width:100%;height:100vh}
          #h3ui{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}
          #h3nav{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:24px 40px;z-index:20;animation:h3fadeD .8s ease .1s both}
          #h3logo-wrap{display:flex;flex-direction:column;align-items:flex-start;line-height:1}
          #h3nav-r{display:flex;gap:28px}
          #h3nav-r span{font-size:10px;letter-spacing:.28em;color:rgba(255,255,255,.38);text-transform:uppercase;cursor:pointer;transition:color .25s;pointer-events:all}
          #h3nav-r span:hover{color:#fff}
          #h3center{position:absolute;top:50%;left:50%;transform:translate(-50%,-52%);text-align:center;z-index:10}
          #h3badge{font-size:9px;letter-spacing:.5em;color:rgba(255,255,255,.4);text-transform:uppercase;border:1px solid rgba(255,255,255,.15);padding:6px 16px;display:inline-block;margin-bottom:22px;animation:h3fadeU 1s ease .4s both}
          #h3title{font-size:clamp(52px,9vw,96px);font-weight:900;color:#fff;line-height:.92;letter-spacing:-.02em;text-transform:uppercase;animation:h3fadeU 1s ease .6s both}
          #h3title .line2{display:block;font-weight:300;font-style:italic;color:rgba(255,255,255,.6)}
          #h3dot-accent{display:inline-block;width:clamp(14px,2.5vw,22px);height:clamp(14px,2.5vw,22px);background:#f5d020;border-radius:50%;vertical-align:middle;margin-left:6px;animation:h3fadeU 1s ease .7s both}
          #h3sub{font-size:11px;letter-spacing:.35em;color:rgba(255,255,255,.3);text-transform:uppercase;margin-top:20px;animation:h3fadeU 1s ease .9s both}
          #h3cta{margin-top:32px;display:flex;gap:12px;justify-content:center;animation:h3fadeU 1s ease 1.1s both;pointer-events:all}
          .h3btn{padding:13px 32px;font-size:10px;letter-spacing:.28em;text-transform:uppercase;cursor:pointer;border:none;font-weight:700;transition:all .25s}
          .h3bp{background:#f5d020;color:#000}.h3bp:hover{background:#fff;transform:translateY(-2px)}
          .h3bs{background:transparent;color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.18)}.h3bs:hover{border-color:rgba(255,255,255,.6);color:#fff;transform:translateY(-2px)}
          #h3bottom{position:absolute;bottom:28px;left:0;right:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 40px;animation:h3fadeU .8s ease 1.4s both}
          #h3services{display:flex;gap:32px}
          .h3srv{text-align:center}
          .h3srv-num{font-size:clamp(18px,3vw,28px);font-weight:300;color:#fff;font-family:Georgia,serif}
          .h3srv-lbl{font-size:9px;letter-spacing:.3em;color:rgba(255,255,255,.28);text-transform:uppercase;margin-top:3px}
          #h3scroll-ind{display:flex;flex-direction:column;align-items:center;gap:6px}
          .h3s-bar{width:1px;height:36px;background:rgba(255,255,255,.18);position:relative;overflow:hidden}
          .h3s-bar::after{content:'';position:absolute;top:-100%;left:0;width:1px;height:100%;background:rgba(255,255,255,.7);animation:h3scrollAnim 2s ease infinite}
          .h3s-txt{font-size:9px;letter-spacing:.3em;color:rgba(255,255,255,.2);text-transform:uppercase}
          #h3cursor-ring{position:absolute;width:40px;height:40px;border:1px solid rgba(245,208,32,.6);border-radius:50%;pointer-events:none;transform:translate(-50%,-50%);transition:width .3s,height .3s,opacity .3s;z-index:30;opacity:0}
          @keyframes h3fadeU{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
          @keyframes h3fadeD{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}
          @keyframes h3pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.3);opacity:.7}}
          @keyframes h3scrollAnim{0%{top:-100%}100%{top:200%}}
        `}</style>
        <div id="hero3d-wrap">
          <canvas id="h3c"></canvas>
          <div id="h3ui">
            <div id="h3cursor-ring"></div>
            <div id="h3nav">
              <div id="h3logo-wrap" style={{ display: "none" }}>
                <img src="/logo.webp" style={{ height: "52px", width: "auto", display: "block" }} alt="Timeless Logo" />
              </div>
              <div id="h3nav-r"></div>
            </div>
            <div id="h3center">
              <div id="h3badge">Creative Photo &amp; Video Space</div>
              <div id="h3title">AESTHETICS<span className="line2">Meet Taste<span id="h3dot-accent"></span></span></div>
              <div id="h3sub">Where vision becomes visual — Osogbo, NG</div>
              <div id="h3cta">
                <button className="h3btn h3bp" onClick={() => document.getElementById('booking')?.scrollIntoView({behavior:'smooth'})}>Book a Shoot</button>
                <button className="h3btn h3bs" onClick={() => document.getElementById('portfolio')?.scrollIntoView({behavior:'smooth'})}>View Portfolio</button>
              </div>
            </div>
            <div id="h3bottom">
              <div id="h3services">
                <div className="h3srv"><div className="h3srv-num">120+</div><div className="h3srv-lbl">Projects</div></div>
                <div className="h3srv"><div className="h3srv-num">4K</div><div className="h3srv-lbl">Video</div></div>
                <div className="h3srv"><div className="h3srv-num">2</div><div className="h3srv-lbl">Studios</div></div>
              </div>
              <div id="h3scroll-ind"><div className="h3s-bar"></div><div className="h3s-txt">Scroll</div></div>
            </div>
          </div>
        </div>
        <Hero3DScript />
      </section>

      {/* ─── LOGO REVEAL VIDEO SECTION ─── */}
      <section style={{ background: "var(--charcoal)", padding: "60px 0" }}>
        <video
          src="/logo-reveal.mp4?v=3"
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            border: "none",
          }}
        />
      </section>

      {/* ─── SERVICES SECTION ─── */}
      <section id="services" style={{ padding: "120px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "72px" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "16px" }}>What We Offer</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1 }}>
            Studios Built for <span className="text-gold">Creators</span>
          </h2>
          <p style={{ color: "rgba(250,250,250,0.6)", fontSize: "1.05rem", marginTop: "16px", maxWidth: "520px", margin: "16px auto 0" }}>
            Three distinct spaces, one powerful creative ecosystem.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2px" }}>
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} card-hover`}
              style={{
                background: "var(--charcoal)",
                border: "1px solid rgba(255,255,255,0.06)",
                overflow: "hidden",
              }}
            >
              {/* Image */}
              <div className="portfolio-item" style={{ height: "260px" }}>
                <img src={service.img} alt={service.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div className="portfolio-overlay">
                  <span style={{ color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>View Gallery</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "32px" }}>
                <div style={{ color: "var(--gold)", marginBottom: "16px" }}>{service.icon}</div>
                <h3 className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "12px" }}>
                  {service.title}
                </h3>
                <p style={{ color: "rgba(250,250,250,0.65)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "24px" }}>
                  {service.desc}
                </p>

                {/* Features */}
                <ul style={{ listStyle: "none", marginBottom: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {service.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.85rem", color: "rgba(250,250,250,0.7)" }}>
                      <span style={{ color: "var(--gold)" }}><CheckIcon /></span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#booking" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PORTFOLIO / GALLERY ─── */}
      <section id="portfolio" style={{ background: "var(--charcoal)", padding: "120px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "56px" }}>
            <p className="section-label" style={{ justifyContent: "center", marginBottom: "16px" }}>Our Work</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Every Frame Tells a <span className="text-gold">Story</span>
            </h2>
          </div>

          {/* Category Filter */}
          <div className="reveal" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "12px", marginBottom: "48px" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: activeCategory === cat ? "var(--gold)" : "transparent",
                  color: activeCategory === cat ? "var(--black)" : "rgba(250,250,250,0.6)",
                  border: activeCategory === cat ? "1px solid var(--gold)" : "1px solid rgba(255,255,255,0.15)",
                  padding: "8px 20px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "4px",
          }}>
            {filteredPortfolio.map((item, i) => (
              <div
                key={`${item.img}-${i}`}
                className="portfolio-item"
                style={{ height: "300px" }}
              >
                <img src={item.img} alt={item.label} />
                <div className="portfolio-overlay">
                  <div>
                    <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "4px" }}>
                      {item.category}
                    </div>
                    <div style={{ fontSize: "1rem", fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
                      {item.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Book Your Session <ArrowRightIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION ─── */}
      <section id="about" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "80px", alignItems: "center" }}>
          {/* Images */}
          <div className="reveal" style={{ position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
              <img src="/s5.webp" alt="Studio" style={{ width: "100%", height: "320px", objectFit: "cover", gridColumn: "1 / -1" }} />
              <img src="/s3.webp" alt="Podcast" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <img src="/s4.webp" alt="Content" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            </div>
            {/* Gold accent badge */}
            <div style={{
              position: "absolute",
              bottom: "-24px",
              right: "-24px",
              background: "var(--gold)",
              color: "var(--black)",
              padding: "24px 28px",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            }}>
              <div style={{ fontSize: "2.2rem", lineHeight: 1 }}>5.0</div>
              <div style={{ fontSize: "0.7rem", fontFamily: "'Inter', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>Google Rating</div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal reveal-delay-2">
            <p className="section-label" style={{ marginBottom: "20px" }}>About Us</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: "24px" }}>
              Where Osogbo <span className="text-gold">Comes to Create</span>
            </h2>
            <p style={{ color: "rgba(250,250,250,0.7)", fontSize: "1rem", lineHeight: 1.9, marginBottom: "20px" }}>
              Timeless Creative Hub is Osogbo's premier destination for creators, brands, and storytellers who refuse to settle for ordinary. We've built a space where professional quality meets creative freedom.
            </p>
            <p style={{ color: "rgba(250,250,250,0.7)", fontSize: "1rem", lineHeight: 1.9, marginBottom: "36px" }}>
              From our cutting-edge photography studio to our broadcast-ready podcast suite, every inch of Timeless is designed to elevate your content to the highest standard.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "40px" }}>
              {[
                { label: "Photography Studio", detail: "Professional grade" },
                { label: "Podcast Studio", detail: "Broadcast ready" },
                { label: "Content Creation", detail: "Fully equipped" },
                { label: "Private Jet Set", detail: "Luxury experience" },
              ].map((item) => (
                <div key={item.label} style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "16px" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.label}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--gold)" }}>{item.detail}</div>
                </div>
              ))}
            </div>

            <a href="#booking" className="btn-primary">
              Book a Studio Tour <ArrowRightIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section id="testimonials" style={{ background: "var(--charcoal)", padding: "120px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "72px" }}>
            <p className="section-label" style={{ justifyContent: "center", marginBottom: "16px" }}>Client Reviews</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1 }}>
              What Our Clients <span className="text-gold">Say</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`reveal reveal-delay-${(i % 4) + 1} card-hover`}
                style={{
                  background: "var(--gray)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  padding: "32px",
                  position: "relative",
                }}
              >
                {/* Quote mark */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  right: "24px",
                  fontSize: "4rem",
                  color: "var(--gold)",
                  opacity: 0.15,
                  fontFamily: "'Playfair Display', serif",
                  lineHeight: 1,
                }}>
                  "
                </div>

                {/* Stars */}
                <div style={{ display: "flex", gap: "4px", marginBottom: "16px", color: "var(--gold)" }}>
                  {[...Array(t.rating)].map((_, j) => <StarIcon key={j} />)}
                </div>

                <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(250,250,250,0.8)", marginBottom: "24px", fontStyle: "italic" }}>
                  "{t.text}"
                </p>

                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px" }}>
                  <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{t.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--gold)" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOOKING SECTION ─── */}
      <section id="booking" style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "80px", alignItems: "start" }}>
          {/* Left */}
          <div className="reveal">
            <p className="section-label" style={{ marginBottom: "20px" }}>Get Started</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "20px" }}>
              Book Your <span className="text-gold">Session</span> Today
            </h2>
            <p style={{ color: "rgba(250,250,250,0.65)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "40px" }}>
              Fill the form and we'll reach out within 2 hours. Or chat with us directly on WhatsApp for instant confirmation.
            </p>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ marginBottom: "40px", display: "inline-flex" }}
            >
              <WhatsAppIcon /> Book via WhatsApp (Instant)
            </a>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "40px" }}>
              <div style={{ fontSize: "0.8rem", color: "rgba(250,250,250,0.5)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>Studio Hours</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { day: "Monday – Friday", time: "9:00 AM – 8:00 PM" },
                  { day: "Saturday", time: "8:00 AM – 8:00 PM" },
                  { day: "Sunday", time: "10:00 AM – 6:00 PM" },
                ].map((h) => (
                  <div key={h.day} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ color: "rgba(250,250,250,0.7)" }}>{h.day}</span>
                    <span style={{ color: "var(--gold)", fontWeight: 500 }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-2" style={{ background: "var(--charcoal)", border: "1px solid rgba(255,255,255,0.06)", padding: "48px" }}>
            {formSubmitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color: "var(--black)" }}>
                  <CheckIcon />
                </div>
                <h3 className="font-display" style={{ fontSize: "1.5rem", marginBottom: "12px" }}>Redirecting to WhatsApp</h3>
                <p style={{ color: "rgba(250,250,250,0.65)" }}>Complete your booking on WhatsApp for instant confirmation.</p>
                <button onClick={() => setFormSubmitted(false)} className="btn-outline" style={{ marginTop: "24px" }}>
                  Book Another Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <h3 className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "32px" }}>
                  Reserve Your Studio
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,250,250,0.6)", marginBottom: "8px" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Your full name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,250,250,0.6)", marginBottom: "8px" }}>
                      Service *
                    </label>
                    <select
                      className="form-input"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      style={{ cursor: "pointer" }}
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="Photography Studio">Photography Studio</option>
                      <option value="Content Creation">Content Creation</option>
                      <option value="Podcast Studio">Podcast Studio</option>
                      <option value="Private Jet Set">Private Jet Set</option>
                      <option value="Full Day Studio">Full Day Studio</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,250,250,0.6)", marginBottom: "8px" }}>
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      className="form-input"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      style={{ colorScheme: "dark" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,250,250,0.6)", marginBottom: "8px" }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+234 xxx xxx xxxx"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "8px", padding: "16px" }}>
                    Book via WhatsApp <WhatsAppIcon />
                  </button>
                </div>

                <p style={{ fontSize: "0.78rem", color: "rgba(250,250,250,0.35)", textAlign: "center", marginTop: "16px" }}>
                  You'll be redirected to WhatsApp to confirm your booking
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─── LOCATION ─── */}
      <section id="contact" style={{ background: "var(--charcoal)", padding: "120px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
            <p className="section-label" style={{ justifyContent: "center", marginBottom: "16px" }}>Find Us</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Visit Our <span className="text-gold">Studio</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "48px", alignItems: "start" }}>
            {/* Map */}
            <div className="reveal" style={{ position: "relative" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.534!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjguMCJOIDPCsDIyJzQ1LjEiRQ!5e0!3m2!1sen!2sng!4v1620000000000!5m2!1sen!2sng"
                width="100%"
                height="400"
                style={{ border: "1px solid var(--border)", filter: "grayscale(1) invert(1) contrast(0.8)", display: "block" }}
                allowFullScreen
                loading="lazy"
                title="Timeless Creative Hub Location"
              />
              <a
                href="https://maps.app.goo.gl/timelesscreativehub"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ position: "absolute", bottom: "24px", left: "24px" }}
              >
                <MapPinIcon /> Get Directions
              </a>
            </div>

            {/* Contact Info */}
            <div className="reveal reveal-delay-2">
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {[
                  {
                    icon: <MapPinIcon />,
                    label: "Address",
                    value: "3 Omokehinde St, Olaiya, Osogbo 230284, Osun",
                    detail: "Local Government Area, Osogbo",
                  },
                  {
                    icon: <PhoneIcon />,
                    label: "Phone",
                    value: "0813 909 8017",
                    detail: "Available Mon–Sun 9am–8pm",
                  },
                  {
                    icon: <InstagramIcon />,
                    label: "Instagram",
                    value: "@timeless_creative_hub",
                    detail: "30+ followers & growing",
                  },
                ].map((info) => (
                  <div key={info.label} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                    <div style={{ color: "var(--gold)", flexShrink: 0, marginTop: "2px" }}>{info.icon}</div>
                    <div>
                      <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(250,250,250,0.4)", marginBottom: "4px" }}>
                        {info.label}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: "1rem", marginBottom: "4px" }}>{info.value}</div>
                      <div style={{ fontSize: "0.85rem", color: "rgba(250,250,250,0.5)" }}>{info.detail}</div>
                    </div>
                  </div>
                ))}

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: "center" }}>
                    <WhatsAppIcon /> WhatsApp Us Now
                  </a>
                  <a href="https://instagram.com/timeless_creative_hub" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ justifyContent: "center" }}>
                    <InstagramIcon /> Follow on Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "var(--black)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "80px 40px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {/* Top */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", paddingBottom: "60px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {/* Brand */}
            <div>
              <img src="/logo.webp" alt="Timeless Creative Hub" style={{ height: "44px", marginBottom: "20px" }} />
              <p style={{ color: "rgba(250,250,250,0.55)", fontSize: "0.9rem", lineHeight: 1.8, maxWidth: "240px" }}>
                Where Osogbo comes to create. No.1 content house for creators & storytellers.
              </p>
              <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  style={{ color: "rgba(250,250,250,0.4)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#25D366")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.4)")}
                >
                  <WhatsAppIcon />
                </a>
                <a href="https://instagram.com/timeless_creative_hub" target="_blank" rel="noopener noreferrer"
                  style={{ color: "rgba(250,250,250,0.4)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.4)")}
                >
                  <InstagramIcon />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>
                Quick Links
              </div>
              {["Home", "Services", "Portfolio", "About", "Testimonials", "Booking"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{ display: "block", color: "rgba(250,250,250,0.55)", textDecoration: "none", fontSize: "0.9rem", marginBottom: "10px", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.55)")}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Services */}
            <div>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>
                Services
              </div>
              {["Photography Studio", "Content Creation", "Podcast Studio", "Private Jet Set", "Full Day Rental"].map((s) => (
                <a
                  key={s}
                  href="#services"
                  style={{ display: "block", color: "rgba(250,250,250,0.55)", textDecoration: "none", fontSize: "0.9rem", marginBottom: "10px", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.55)")}
                >
                  {s}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>
                Contact
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", color: "rgba(250,250,250,0.55)", fontSize: "0.9rem" }}>
                  <PhoneIcon /> 0813 909 8017
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", color: "rgba(250,250,250,0.55)", fontSize: "0.9rem" }}>
                  <MapPinIcon /> 3 Omokehinde St, Olaiya, Osogbo
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "rgba(250,250,250,0.55)", fontSize: "0.9rem" }}>
                  <div style={{ flexShrink: 0, marginTop: "2px" }}><InstagramIcon /></div>
                  @timeless_creative_hub
                </div>
              </div>
              <a href="#booking" className="btn-primary" style={{ marginTop: "28px", width: "100%", justifyContent: "center" }}>
                Book Now
              </a>
            </div>
          </div>

          {/* Bottom */}
          <div style={{ paddingTop: "28px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
            <div style={{ fontSize: "0.82rem", color: "rgba(250,250,250,0.3)" }}>
              © 2025 Timeless Creative Hub. All rights reserved.
            </div>
            <div style={{ fontSize: "0.82rem", color: "rgba(250,250,250,0.3)" }}>
              Designed for creators in Osogbo
            </div>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING WHATSAPP ─── */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Chat on WhatsApp"
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          textDecoration: "none",
        }}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
