import { createFileRoute } from "@tanstack/react-router";
import { Sprout, QrCode, Languages, LineChart, ShieldCheck, Truck, Store, Users, ArrowRight, Leaf, BarChart3, MessagesSquare, Github, Twitter, Linkedin } from "lucide-react";
import { InteractiveDemo } from "@/components/demo/InteractiveDemo";
import heroFarm from "@/assets/hero-farm.jpg";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velan Valam — Prosperity for Farming" },
      { name: "description", content: "Velan Valam is an end-to-end agricultural supply chain & decision intelligence system. QR tracking, blockchain trust, and multilingual market insights for village markets." },
      { property: "og:title", content: "Velan Valam — Prosperity for Farming" },
      { property: "og:description", content: "Smart, multilingual marketplace and supply-chain platform for farmers, vendors and logistics in village markets." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <DemoSection />
      <Features />
      <HowItWorks />
      <ValueProp />
      <Multilingual />
      <CTA />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">Velan Valam</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex text-sm">
          <a href="#demo" className="hover:text-primary">Demo</a>
          <a href="#features" className="hover:text-primary">Features</a>
          <a href="#how" className="hover:text-primary">How it works</a>
          <a href="#value" className="hover:text-primary">For you</a>
        </nav>
        <a href="#cta" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft hover:opacity-95">Join waitlist</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={heroFarm} alt="Lush green terraced farm at sunrise" width={1536} height={1024} className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/80 to-background" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <h1 className="text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Prosperity for <span className="text-primary">farming.</span>
            </h1>
            <p className="mt-5 max-w-xl text-balance text-lg text-muted-foreground">
              An end-to-end supply chain & decision intelligence system for village markets — track produce from farmer to vendor, settle faster, and unlock multilingual market insights.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#demo" className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 font-semibold text-secondary-foreground shadow-cta transition hover:-translate-y-px">
                Start demo <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 font-semibold hover:border-primary">
                View features
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-foreground">
              <span>🌾</span>
              <span>From Tamil Nadu</span>
              <span className="opacity-40">→</span>
              <span>India</span>
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 rounded-[3rem] bg-gradient-hero opacity-20 blur-3xl" />
            <div className="relative animate-float-slow">
              <FloatingPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold text-foreground">{value}</div>
      <div className="text-xs uppercase tracking-wider">{label}</div>
    </div>
  );
}

function FloatingPreview() {
  return (
    <div className="mx-auto w-[300px] rounded-[2.5rem] bg-foreground/90 p-3 shadow-glow">
      <div className="rounded-4xl bg-background p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">வரவேற்கிறோம்,</p>
            <p className="font-bold">Namoj</p>
          </div>
          <div className="h-9 w-9 rounded-full border bg-card" />
        </div>
        <div className="mt-4 rounded-2xl bg-primary p-4 text-primary-foreground">
          <p className="text-xs opacity-90">மொத்தம்</p>
          <p className="text-3xl font-extrabold">₹0</p>
        </div>
        <div className="mt-3 rounded-2xl bg-secondary p-4 text-center font-semibold text-secondary-foreground shadow-cta">
          QR ஸ்கேன்
        </div>
        <p className="mt-4 text-sm font-bold">சந்தை போக்கு</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[["🍅","Tomato","₹18"],["🧅","Onion","₹22"],["🍌","Banana","₹35"]].map(([e,n,p]) => (
            <div key={n} className="rounded-xl border bg-card p-2">
              <div className="text-lg">{e}</div>
              <div className="text-[11px] font-semibold">{n}</div>
              <div className="text-xs font-bold text-primary">{p}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DemoSection() {
  return (
    <section id="demo" className="border-y bg-linear-to-b from-background to-muted/40 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold text-primary">Interactive demo</span>
          <h2 className="mt-2 text-balance font-display text-4xl font-extrabold md:text-5xl">Try the app, right here.</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Pick a language, role, and step through onboarding to dashboard and QR — exactly like the mobile app.</p>
        </div>
        <InteractiveDemo />
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: QrCode, title: "QR-based tracking", desc: "Every batch gets a unique scannable QR that bridges physical produce to its digital record — origin, weight, price and chain of custody, verifiable in one scan." },
    { icon: LineChart, title: "Real-time prices", desc: "Live mandi rates and historical trends for every crop in every village, aggregated from on-ground transactions so farmers and vendors negotiate with full price clarity." },
    { icon: Languages, title: "Multilingual UX", desc: "Native support for Tamil, English, Kannada, Malayalam, Telugu and Hindi — the entire interface, prompts and receipts switch instantly with one tap." },
    { icon: ShieldCheck, title: "Blockchain trust", desc: "Powered by Hyperledger Fabric — every batch, transaction and ownership transfer is recorded on a permissioned ledger for end-to-end supply chain traceability and transparency." },
    { icon: BarChart3, title: "Farmer-first insights", desc: "AI-driven crop decision support — our models analyze demand, weather and pricing trends to recommend what to grow, when to harvest and where to sell for the best returns." },
    { icon: MessagesSquare, title: "Voice-first help", desc: "Audio prompts, voice commands and assistive flows in every supported language — designed so low-literacy users can transact and get insights without typing a word." },
  ];
  return (
    <section id="features" className="py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-display text-4xl font-extrabold md:text-5xl">Built for the village market.</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Every feature is designed with the realities of weekly markets, repeat participants and informal pricing.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-3xl border bg-gradient-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    { icon: Sprout, title: "Farmer creates batch", desc: "Tag produce, weight and price. A QR is generated on the spot." },
    { icon: Store, title: "Vendor scans QR", desc: "Buyer scans, verifies origin, and confirms purchase instantly." },
    { icon: ShieldCheck, title: "Transaction recorded", desc: "Hashed onto a blockchain ledger — transparent and tamper-proof." },
    { icon: BarChart3, title: "Farmer gets insights", desc: "Pricing trends, demand signals, and crop recommendations." },
  ];

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <section id="how" className="border-y bg-linear-to-b from-muted/30 to-background py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: Title & Info */}
        <div className="lg:w-1/3 text-center lg:text-left">
          <h2 className="font-display text-4xl font-extrabold md:text-6xl tracking-tight">How it <span className="text-primary">works</span></h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A seamless, transparent flow from farm to market. Our dynamic tracking ensures trust at every step of the supply chain.
          </p>
          <div className="mt-8 flex gap-3 justify-center lg:justify-start">
            {steps.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setActiveStep(i)}
                className={`h-2 rounded-full transition-all duration-300 ${activeStep === i ? 'w-8 bg-primary' : 'w-2 bg-primary/20 hover:bg-primary/40'}`}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Dynamic Cards Stack */}
        <div className="lg:w-2/3 relative w-full max-w-xl mx-auto">
          {/* Subtle Track line behind */}
          <div className="absolute left-8 top-10 bottom-10 w-px bg-border/50 -z-10 hidden md:block" />

          <div className="space-y-6">
            {steps.map((s, i) => {
              const active = activeStep === i;
              const past = i < activeStep;
              return (
                <div 
                  key={s.title}
                  onClick={() => setActiveStep(i)}
                  className={`relative cursor-pointer transition-all duration-500 ease-out ${active ? "opacity-100 scale-100 translate-x-0" : past ? "opacity-60 scale-[0.98] translate-x-2" : "opacity-40 scale-[0.95] translate-x-4 hover:opacity-70"}`}
                >
                  <div className={`relative rounded-3xl border bg-card p-6 md:p-8 shadow-soft transition-colors ${active ? "border-primary shadow-glow" : "border-border hover:border-primary/30"}`}>
                    
                    {/* Floating Pill */}
                    <div className={`absolute -top-3.5 left-6 px-4 py-1 rounded-full text-xs font-bold shadow-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      Step {i + 1}
                    </div>

                    <s.icon className={`h-8 w-8 mb-4 transition-colors ${active ? "text-primary" : "text-muted-foreground"}`} />
                    <h3 className={`text-xl font-bold transition-colors ${active ? "text-foreground" : "text-muted-foreground"}`}>{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

function ValueProp() {
  return (
    <section id="value" className="py-20">
      <div className="mx-auto max-w-7xl px-5 grid gap-6 lg:grid-cols-2">
        <ValueCard
          accent="primary"
          icon={Sprout}
          title="For farmers"
          points={["Better prices through transparency", "Crop-decision intelligence", "Faster, recorded settlements", "Voice & multilingual support"]}
        />
        <ValueCard
          accent="secondary"
          icon={Store}
          title="For vendors"
          points={["Faster QR-based transactions", "Verified origin & quality", "Auto record-keeping", "Daily price intelligence"]}
        />
      </div>
    </section>
  );
}

function ValueCard({ accent, icon: Icon, title, points }: { accent: "primary"|"secondary"; icon: typeof Sprout; title: string; points: string[] }) {
  const isPri = accent === "primary";
  return (
    <div className={`rounded-3xl p-8 shadow-soft ${isPri ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
      <Icon className="h-10 w-10" />
      <h3 className="mt-4 font-display text-3xl font-extrabold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {points.map(p => (
          <li key={p} className="flex items-start gap-2">
            <span className={`mt-1 h-2 w-2 rounded-full ${isPri ? "bg-primary-foreground" : "bg-secondary-foreground"}`} />
            <span className="font-medium">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Multilingual() {
  const samples = [
    { lang: "Tamil", text: "இந்த வாரம் தக்காளி விலை அதிகரிக்கும்" },
    { lang: "English", text: "Tomato prices increasing this week" },
    { lang: "Kannada", text: "ಈ ವಾರ ಟೊಮ್ಯಾಟೊ ಬೆಲೆ ಹೆಚ್ಚಾಗಲಿದೆ" },
    { lang: "Hindi", text: "इस हफ्ते टमाटर के दाम बढ़ेंगे" },
  ];
  return (
    <section className="border-y bg-linear-to-br from-primary/10 via-background to-secondary/10 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Languages className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">Speaks every farmer’s language.</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">The same insight, in the language they think in.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {samples.map(s => (
            <div key={s.lang} className="rounded-3xl border bg-card p-6 shadow-soft">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">{s.lang}</div>
              <p className="mt-2 text-2xl font-bold leading-snug">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="cta" className="py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="overflow-hidden rounded-[2.5rem] bg-gradient-hero p-10 text-center text-primary-foreground shadow-glow md:p-16">
          <h2 className="font-display text-4xl font-extrabold md:text-5xl">Join the future of farming.</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">Get early access to Velan Valam in your district. No spam — just real progress updates.</p>
          <p className="mx-auto mt-2 max-w-xl text-sm opacity-90">
            Or contact us directly: <a href="tel:+916381141795" className="font-semibold underline underline-offset-4">+91 63811 41795</a>
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}
            className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
              placeholder="you@village.in"
              className="flex-1 rounded-full bg-background/95 px-5 py-3.5 text-foreground outline-none ring-2 ring-transparent focus:ring-secondary"
            />
            <button className="rounded-full bg-secondary px-6 py-3.5 font-semibold text-secondary-foreground shadow-cta hover:-translate-y-px transition">
              {sent ? "You’re in ✓" : "Join waitlist"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sprout className="h-4 w-4" />
            </span>
            <span className="font-display font-extrabold">Velan Valam</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Prosperity for farming — built for village markets across India.</p>
        </div>
        <FooterCol title="Product" links={["Demo","Features","How it works","Roadmap"]} />
        <FooterCol title="Company" links={["About","Pilot programs","Partners","Contact"]} />
        <div>
          <div className="font-semibold">Follow</div>
          <div className="mt-3 flex gap-3">
            {[Twitter, Linkedin, Github].map((I, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full border bg-card hover:border-primary hover:text-primary">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Velan Valam. All rights reserved.</div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="font-semibold">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {links.map(l => <li key={l}><a href="#" className="hover:text-primary">{l}</a></li>)}
      </ul>
    </div>
  );
}
