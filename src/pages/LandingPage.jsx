import { Link } from "react-router-dom";
import {
  ChefHat,
  QrCode,
  Search,
  CreditCard,
  Flame,
  Radio,
  Wallet,
  LayoutGrid,
  Users,
  Languages,
  ShieldCheck,
  UtensilsCrossed,
  HandPlatter,
  CookingPot,
  ArrowRight,
  Check,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../i18n/LanguageContext";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import { PrimaryButton, GhostButton } from "../components/common/Ui";
import { formatCurrency } from "../utils/format";

const NAV_LINKS = [
  { href: "#features", key: "navFeatures" },
  { href: "#how-it-works", key: "navHowItWorks" },
  { href: "#roles", key: "navRoles" },
];

const STEPS = [
  { icon: QrCode, titleKey: "howStep1Title", bodyKey: "howStep1Body" },
  { icon: Search, titleKey: "howStep2Title", bodyKey: "howStep2Body" },
  { icon: CreditCard, titleKey: "howStep3Title", bodyKey: "howStep3Body" },
  { icon: Flame, titleKey: "howStep4Title", bodyKey: "howStep4Body" },
];

const FEATURES = [
  { icon: Radio, titleKey: "feature1Title", bodyKey: "feature1Body" },
  { icon: Wallet, titleKey: "feature2Title", bodyKey: "feature2Body" },
  { icon: LayoutGrid, titleKey: "feature3Title", bodyKey: "feature3Body" },
  { icon: Users, titleKey: "feature4Title", bodyKey: "feature4Body" },
  { icon: QrCode, titleKey: "feature5Title", bodyKey: "feature5Body" },
  { icon: Languages, titleKey: "feature6Title", bodyKey: "feature6Body" },
];

const ROLES = [
  {
    role: "customer",
    icon: UtensilsCrossed,
    hintKey: "role.customerHint",
    to: "/menu/table/5",
  },
  { role: "admin", icon: ShieldCheck, hintKey: "role.adminHint", to: "/start" },
  {
    role: "waiter",
    icon: HandPlatter,
    hintKey: "role.waiterHint",
    to: "/start",
  },
  {
    role: "kitchen",
    icon: CookingPot,
    hintKey: "role.kitchenHint",
    to: "/start",
  },
];

const HERO_TICKET_ITEMS = [
  { name: "Kacchi Biryani", qty: 2, price: 420 },
  { name: "Chicken Seekh Kebab", qty: 1, price: 280 },
  { name: "Mango Lassi", qty: 2, price: 130 },
];

function Nav() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-mango-300">
            <ChefHat size={18} strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold text-ink">
            Mesho
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-ink"
            >
              {t(`landing.${link.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Link to="/start" className="hidden sm:block">
            <PrimaryButton className="px-4 py-2 text-sm">
              {t("landing.navDemo")} <ArrowRight size={14} />
            </PrimaryButton>
          </Link>
          <button
            className="text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="toggle menu"
          >
            {open ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-paper px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-600"
              >
                {t(`landing.${link.key}`)}
              </a>
            ))}
            <div className="flex items-center justify-between pt-1">
              <LanguageSwitcher />
              <Link to="/start">
                <PrimaryButton className="px-4 py-2 text-sm">
                  {t("landing.navDemo")}
                </PrimaryButton>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function HeroTicket() {
  const total = HERO_TICKET_ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className="relative mx-auto w-full max-w-sm rotate-2 transition-transform hover:rotate-0">
      <div className="ticket p-5 shadow-lift">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Table 5 · #1042
          </span>
          <span className="flex items-center gap-1 rounded-full bg-basil-500/10 px-2.5 py-1 text-[11px] font-semibold text-basil-600">
            <Check size={11} strokeWidth={3} /> Paid
          </span>
        </div>
        <ul className="ticket-perforation mt-3 space-y-2 pt-3">
          {HERO_TICKET_ITEMS.map((item) => (
            <li key={item.name} className="flex justify-between text-sm">
              <span className="text-ink">
                {item.qty} × {item.name}
              </span>
              <span className="font-mono text-slate-500">
                {formatCurrency(item.price * item.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="ticket-perforation mt-3 flex justify-between pt-3">
          <span className="text-sm font-semibold text-ink">Total</span>
          <span className="font-mono text-base font-semibold text-ink">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
      <div className="absolute -right-5 -top-5 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border border-ink/10 bg-paper shadow-soft">
        <QrCode size={30} className="text-ink" strokeWidth={1.75} />
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { t } = useTranslation();

  return (
    <div id="top" className="min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-mango-50 via-paper to-paper" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3.5 py-1.5 text-xs font-semibold text-mango-700">
              <QrCode size={13} strokeWidth={2.5} /> {t("landing.heroBadge")}
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {t("landing.heroTitle")}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t("landing.heroSubtitle")}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/start">
                <PrimaryButton className="w-full px-6 py-3.5 sm:w-auto">
                  {t("landing.heroCtaPrimary")} <ArrowRight size={16} />
                </PrimaryButton>
              </Link>
              <a href="#how-it-works" className="w-full sm:w-auto">
                <GhostButton className="w-full px-6 py-3.5 sm:w-auto">
                  {t("landing.heroCtaSecondary")}
                </GhostButton>
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {t("landing.heroNote")}
            </p>
          </div>
          <HeroTicket />
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-ink/10 bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {[
            ["trustOrders", "trustOrdersLabel"],
            ["trustLive", "trustLiveLabel"],
            ["trustRoles", "trustRolesLabel"],
            ["trustLang", "trustLangLabel"],
          ].map(([valueKey, labelKey]) => (
            <div key={valueKey}>
              <p className="font-display text-2xl font-semibold text-mango-300 sm:text-3xl">
                {t(`landing.${valueKey}`)}
              </p>
              <p className="mt-1 text-xs text-paper/70 sm:text-sm">
                {t(`landing.${labelKey}`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {t("landing.howTitle")}
          </h2>
          <p className="mt-3 text-slate-600">{t("landing.howSubtitle")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.titleKey}
              className="relative rounded-2xl border border-ink/10 bg-paper p-5 shadow-card"
            >
              <span className="absolute -top-3 left-5 flex h-7 w-7 items-center justify-center rounded-full bg-mango-500 font-mono text-xs font-bold text-ink">
                {i + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-mango-300">
                <step.icon size={19} strokeWidth={2.25} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">
                {t(`landing.${step.titleKey}`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                {t(`landing.${step.bodyKey}`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-chili-500/25 bg-chili-500/5 p-6 sm:flex-row sm:items-center">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-chili-500 text-white">
            <ShieldCheck size={20} strokeWidth={2.25} />
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              {t("landing.guaranteeTitle")}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {t("landing.guaranteeBody")}
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-paper-dim/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {t("landing.featuresTitle")}
            </h2>
            <p className="mt-3 text-slate-600">
              {t("landing.featuresSubtitle")}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.titleKey}
                className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mango-50 text-mango-700">
                  <f.icon size={19} strokeWidth={2.25} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">
                  {t(`landing.${f.titleKey}`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {t(`landing.${f.bodyKey}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section
        id="roles"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {t("landing.rolesTitle")}
          </h2>
          <p className="mt-3 text-slate-600">{t("landing.rolesSubtitle")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((entry) => (
            <Link
              key={entry.role}
              to={entry.to}
              className="group flex flex-col items-start gap-3 rounded-2xl border border-ink/10 bg-paper p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-mango-500 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-mango-300 transition-colors group-hover:bg-mango-500 group-hover:text-ink">
                <entry.icon size={20} strokeWidth={2.25} />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold text-ink">
                  {t(`role.${entry.role}`)}
                </span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {t(entry.hintKey)}
                </span>
              </span>
              <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-mango-700">
                {t("landing.rolesCta")} <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center text-paper sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-mango-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-basil-500/20 blur-3xl" />
          <h2 className="relative font-display text-3xl font-semibold sm:text-4xl">
            {t("landing.ctaBannerTitle")}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-paper/75">
            {t("landing.ctaBannerBody")}
          </p>
          <Link to="/start" className="relative mt-7 inline-block">
            <PrimaryButton className="bg-mango-500 px-7 py-3.5 text-ink hover:bg-mango-300">
              {t("landing.ctaBannerButton")} <ArrowRight size={16} />
            </PrimaryButton>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink/10 px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-mango-300">
              <ChefHat size={16} strokeWidth={2.25} />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                Mesho
              </p>
              <p className="text-xs text-slate-500">
                {t("landing.footerTagline")}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400">{t("landing.footerRights")}</p>
        </div>
      </footer>
    </div>
  );
}
