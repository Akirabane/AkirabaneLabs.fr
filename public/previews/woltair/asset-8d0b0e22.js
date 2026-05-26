/* =========================================================
   APP — composition + Tweaks
   ========================================================= */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#c25530",
  "showLoader": true
}/*EDITMODE-END*/;

function hexToSoft(hex, a) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-soft", hexToSoft(t.accent, 0.18));
  }, [t.accent]);

  // Lenis smooth scroll — initialized once
  React.useEffect(() => {
    if (typeof Lenis === "undefined") return;
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
    });
    let id;
    function raf(time) {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    }
    id = requestAnimationFrame(raf);

    // anchor links → animated scroll
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (href === "#" || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -40, duration: 1.2 });
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      {t.showLoader && <Loader />}
      <Nav />

      <main>
        <Hero />
        <Showreel />
        <Services />
        <Experience />
        <CtaBand
          text={<>Un projet en tête ? <strong>Parlons-en avant que les dates ne se remplissent.</strong></>}
          cta="Parler du projet"
        />
        <BTS />
        <Clients />
        <About />
        <Social />
        <Pricing />
        <Contact />
        <FinalCTA />
      </main>

      <Footer />

      <TweaksPanel title="Direction artistique">
        <TweakSection label="Accent">
          <TweakColor
            label="Couleur d'accent"
            value={t.accent}
            options={["#c25530", "#7d5a3a", "#3f5b48", "#3a4a6b"]}
            onChange={(v) => setTweak("accent", v)}
          />
        </TweakSection>

        <TweakSection label="Ambiance">
          <TweakToggle
            label="Ouverture (loader)"
            value={t.showLoader}
            onChange={(v) => setTweak("showLoader", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
