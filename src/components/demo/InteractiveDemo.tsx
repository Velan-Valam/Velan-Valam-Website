import { useMemo, useState } from "react";
import { LANGUAGES, PRICES, T, type LangCode } from "./demoData";
import { PhoneFrame } from "../PhoneFrame";
import {
  Languages, Mail, Lock, Sprout, Store, Truck, Check, QrCode, LogOut,
  TrendingUp, TrendingDown, Minus, ScanLine, Lightbulb, ChevronRight, Share2, Home, ArrowLeft
} from "lucide-react";

type Step = "lang" | "login" | "role" | "onboard" | "dashboard" | "qr";
type Role = "farmer" | "vendor" | "logistics";

export function InteractiveDemo() {
  const [lang, setLang] = useState<LangCode>("en");
  const [step, setStep] = useState<Step>("lang");
  const [role, setRole] = useState<Role>("farmer");
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  const [name, setName] = useState("Namoj");
  const t = T[lang];

  const goto = (s: Step) => setStep(s);

  const stepIndex = ["lang", "login", "role", "onboard", "dashboard", "qr"].indexOf(step);

  return (
    <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-10 items-center">
      {/* Left: step list */}
      <div className="hidden lg:block">
        <p className="text-sm font-medium text-primary mb-3">Live demo</p>
        <h3 className="text-3xl font-bold mb-6">Walk through the real onboarding flow</h3>
        <ol className="space-y-3">
          {[
            ["Language", "lang"],
            ["Login", "login"],
            ["Role", "role"],
            ["Onboarding", "onboard"],
            ["Dashboard", "dashboard"],
            ["QR share", "qr"],
          ].map(([label, key], i) => {
            const active = step === key;
            const done = ["lang","login","role","onboard","dashboard","qr"].indexOf(key as Step) < stepIndex;
            return (
              <li key={key as string}>
                <button
                  onClick={() => goto(key as Step)}
                  className={`w-full flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                    active ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    active ? "bg-primary text-primary-foreground" : done ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}>{done ? <Check className="h-4 w-4" /> : i + 1}</span>
                  <span className="font-medium">{label}</span>
                  {active && <ChevronRight className="ml-auto h-4 w-4 text-primary" />}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Phone */}
      <PhoneFrame>
        <div key={step} className="h-full animate-fade-up">
          {step === "lang" && <LangScreen lang={lang} setLang={setLang} onNext={() => goto("login")} />}
          {step === "login" && <LoginScreen t={t} tab={authTab} setTab={setAuthTab} onNext={() => goto("role")} />}
          {step === "role" && <RoleScreen t={t} role={role} setRole={setRole} onNext={() => goto("onboard")} />}
          {step === "onboard" && <OnboardScreen t={t} role={role} name={name} setName={setName} onNext={() => goto("dashboard")} />}
          {step === "dashboard" && <DashboardScreen t={t} role={role} name={name} onScan={() => goto("qr")} onLogout={() => goto("lang")} />}
          {step === "qr" && <QrScreen t={t} onBack={() => goto("dashboard")} />}
        </div>
      </PhoneFrame>

      {/* Right: controls */}
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">Try the controls →</p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.slice(0, 4).map(l => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                lang === l.code ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
              }`}
            >{l.native}</button>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground mb-2">Quick navigate</p>
          <div className="flex flex-wrap gap-2">
            {(["lang","login","role","onboard","dashboard","qr"] as Step[]).map(s => (
              <button
                key={s}
                onClick={() => goto(s)}
                className={`rounded-lg px-2.5 py-1 text-xs ${step === s ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-accent"}`}
              >{s}</button>
            ))}
          </div>
        </div>
        {step !== "lang" && (
          <button onClick={() => goto("lang")} className="self-start text-sm text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" /> Restart demo
          </button>
        )}
      </div>
    </div>
  );
}

function LogoBadge() {
  return (
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft">
      <Sprout className="h-8 w-8" />
    </div>
  );
}

function LangScreen({ lang, setLang, onNext }: { lang: LangCode; setLang: (l: LangCode) => void; onNext: () => void }) {
  return (
    <div className="flex h-full flex-col p-5">
      <div className="mb-2"><Languages className="h-7 w-7 text-primary" /></div>
      <h2 className="text-2xl font-bold mb-4">{T[lang].selectLanguage}</h2>
      <div className="flex-1 space-y-2.5 overflow-auto pr-1">
        {LANGUAGES.map(l => {
          const active = lang === l.code;
          return (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                active ? "border-primary bg-primary text-primary-foreground shadow-soft" : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <div>
                <div className="text-lg font-bold">{l.native}</div>
                <div className={`text-xs ${active ? "opacity-90" : "text-muted-foreground"}`}>{l.english}</div>
              </div>
              {active && <Check className="h-5 w-5" />}
            </button>
          );
        })}
      </div>
      <button onClick={onNext} className="mt-4 w-full rounded-2xl bg-primary py-3.5 font-semibold text-primary-foreground shadow-soft transition hover:opacity-95">
        {T[lang].continue}
      </button>
    </div>
  );
}

function LoginScreen({ t, tab, setTab, onNext }: { t: Record<string,string>; tab: "login"|"signup"; setTab: (s:"login"|"signup")=>void; onNext: () => void }) {
  return (
    <div className="flex h-full flex-col p-5">
      <div className="mt-4 text-center">
        <LogoBadge />
        <h1 className="mt-3 text-2xl font-extrabold text-primary">Velan Valam</h1>
        <p className="text-sm text-muted-foreground">{t.tagline}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 rounded-2xl bg-muted p-1">
        {(["login","signup"] as const).map(k => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-xl py-2.5 text-sm font-semibold transition ${tab===k ? "bg-card text-primary shadow-soft" : "text-muted-foreground"}`}>
            {k === "login" ? t.login : t.signup}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2 rounded-2xl border bg-card px-3 py-3">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{t.email}</span>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border bg-card px-3 py-3">
          <Lock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{t.password}</span>
        </div>
      </div>
      <button onClick={onNext} className="mt-4 rounded-2xl bg-primary py-3.5 font-semibold text-primary-foreground shadow-soft">{t.login}</button>
      <div className="my-3 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />{t.or}<div className="h-px flex-1 bg-border" />
      </div>
      <button onClick={onNext} className="rounded-2xl border bg-card py-3 text-sm font-semibold flex items-center justify-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">G</span>
        {t.google}
      </button>
    </div>
  );
}

function RoleScreen({ t, role, setRole, onNext }: { t: Record<string,string>; role: Role; setRole: (r: Role)=>void; onNext: () => void }) {
  const roles: { key: Role; icon: typeof Sprout; label: string; desc: string }[] = [
    { key: "farmer", icon: Sprout, label: t.farmer, desc: t.farmerDesc },
    { key: "vendor", icon: Store, label: t.vendor, desc: t.vendorDesc },
    { key: "logistics", icon: Truck, label: t.logistics, desc: t.logisticsDesc },
  ];
  return (
    <div className="flex h-full flex-col p-5">
      <h2 className="text-2xl font-bold">{t.chooseRole}</h2>
      <div className="mt-5 flex-1 space-y-3">
        {roles.map(({ key, icon: Icon, label, desc }) => {
          const active = role === key;
          return (
            <button key={key} onClick={() => setRole(key)} className={`w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition ${active ? "border-primary bg-primary text-primary-foreground shadow-soft" : "border-border bg-card hover:border-primary/40"}`}>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${active ? "bg-primary-foreground/15" : "bg-primary/10 text-primary"}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold">{label}</div>
                <div className={`text-xs ${active ? "opacity-90" : "text-muted-foreground"}`}>{desc}</div>
              </div>
              {active && <Check className="ml-auto h-5 w-5" />}
            </button>
          );
        })}
      </div>
      <button onClick={onNext} className="mt-4 rounded-2xl bg-primary py-3.5 font-semibold text-primary-foreground shadow-soft">{t.continue}</button>
    </div>
  );
}

function OnboardScreen({ t, role, name, setName, onNext }: { t: Record<string,string>; role: Role; name: string; setName: (n:string)=>void; onNext: () => void }) {
  const fields = role === "farmer"
    ? [t.name, t.farmName, t.landSize, t.crops]
    : role === "vendor"
    ? [t.name, t.stallName, t.markets]
    : [t.name, t.markets];
  return (
    <div className="flex h-full flex-col p-5">
      <h2 className="text-2xl font-bold">{t.tellAbout}</h2>
      <p className="text-sm text-muted-foreground">{role === "farmer" ? t.farmer : role === "vendor" ? t.vendor : t.logistics}</p>
      <div className="mt-4 flex-1 space-y-3">
        {fields.map((f, i) => (
          <div key={f} className="rounded-2xl border bg-card px-4 py-3">
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{f}</div>
            {i === 0 ? (
              <input value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full bg-transparent text-sm font-semibold outline-none" />
            ) : (
              <div className="mt-1 h-4 w-2/3 rounded bg-muted" />
            )}
          </div>
        ))}
      </div>
      <button onClick={onNext} className="mt-4 rounded-2xl bg-primary py-3.5 font-semibold text-primary-foreground shadow-soft">{t.finish}</button>
    </div>
  );
}

function DashboardScreen({ t, role, name, onScan, onLogout }: { t: Record<string,string>; role: Role; name: string; onScan: () => void; onLogout: () => void }) {
  return (
    <div className="flex h-full flex-col p-5 overflow-auto">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">{t.welcome}</p>
          <h2 className="text-xl font-bold">{name}</h2>
        </div>
        <button onClick={onLogout} className="flex h-9 w-9 items-center justify-center rounded-full border bg-card">
          <LogOut className="h-4 w-4" />
        </button>
      </div>

      {role === "vendor" ? (
        <>
          <div className="mt-4 rounded-2xl bg-primary p-5 text-primary-foreground shadow-soft">
            <p className="text-xs opacity-90">Total</p>
            <p className="mt-1 text-3xl font-extrabold">₹0</p>
          </div>
          <button onClick={onScan} className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-secondary py-4 font-semibold text-secondary-foreground shadow-cta">
            <ScanLine className="h-5 w-5" /> {t.scanQr}
          </button>
        </>
      ) : (
        <>
          <p className="mt-5 text-sm font-bold">{t.todayPrices}</p>
          <div className="mt-2 flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
            {PRICES.map(p => {
              const TI = p.trend === "up" ? TrendingUp : p.trend === "down" ? TrendingDown : Minus;
              const color = p.trend === "up" ? "text-primary" : p.trend === "down" ? "text-destructive" : "text-muted-foreground";
              return (
                <div key={p.name} className="min-w-[110px] rounded-2xl border bg-card p-3 shadow-soft">
                  <div className="text-2xl">{p.emoji}</div>
                  <div className="mt-1 text-sm font-semibold">{p.name}</div>
                  <div className={`mt-1 flex items-center gap-1 text-sm font-bold ${color}`}>
                    <TI className="h-3.5 w-3.5" /> ₹{p.price}
                  </div>
                  <div className={`text-[10px] font-semibold ${color}`}>{p.change}</div>
                </div>
              );
            })}
          </div>
          <button onClick={onScan} className="mt-3 rounded-2xl bg-secondary py-4 font-semibold text-secondary-foreground shadow-cta">
            {t.createBatch}
          </button>
        </>
      )}

      <div className="mt-5 flex items-center gap-2 text-sm font-bold">
        <Lightbulb className="h-4 w-4 text-secondary" /> {t.insights}
      </div>
      <div className="mt-2 space-y-2">
        {[t.insight1, t.insight2].map(i => (
          <div key={i} className="rounded-2xl border bg-card p-3 text-sm">{i}</div>
        ))}
      </div>
    </div>
  );
}

function QrScreen({ t, onBack }: { t: Record<string,string>; onBack: () => void }) {
  // procedural QR-like grid
  const cells = useMemo(() => Array.from({ length: 21 * 21 }, (_, i) => {
    const x = i % 21, y = Math.floor(i / 21);
    const corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    if (corner) {
      const lx = x % 7, ly = y % 7;
      const inOuter = lx === 0 || lx === 6 || ly === 0 || ly === 6;
      const inCenter = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      return inOuter || inCenter;
    }
    return ((x * 31 + y * 17 + 7) % 3) === 0;
  }), []);

  return (
    <div className="flex h-full flex-col p-5">
      <h2 className="text-2xl font-bold">{t.qrShare}</h2>
      <div className="mt-4 rounded-3xl border-4 border-primary bg-card p-4 shadow-soft">
        <div className="grid grid-cols-21 gap-px" style={{ gridTemplateColumns: "repeat(21, minmax(0, 1fr))" }}>
          {cells.map((on, i) => (
            <div key={i} className={`aspect-square ${on ? "bg-foreground" : "bg-card"}`} />
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-2xl border bg-card p-4">
        <div className="font-bold">{t.coconut} • 5kg</div>
        <div className="text-xs text-muted-foreground">₹35/kg</div>
        <div className="mt-1 font-mono text-[11px] text-muted-foreground">ID: batch_3a2fe459e40c</div>
      </div>
      <div className="mt-auto space-y-2 pt-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-3 font-semibold text-primary-foreground shadow-soft">
          <Share2 className="h-4 w-4" /> {t.shareQr}
        </button>
        <button onClick={onBack} className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-primary py-3 font-semibold text-primary">
          <Home className="h-4 w-4" /> {t.done}
        </button>
      </div>
    </div>
  );
}
