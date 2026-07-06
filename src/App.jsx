import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Flame,
  Instagram,
  Menu,
  MessageCircle,
  Newspaper,
  Play,
  Radio,
  Repeat2,
  Star,
  Trophy,
  X,
  Youtube,
  Zap,
} from "lucide-react";

const heroImage = "/assets/pitch-pulse-long-form-thumbnail.png";

const links = {
  youtube: "https://www.youtube.com/@90minspitchpulse",
  tiktok: "https://www.tiktok.com/@90minspitchpulse?lang=en-GB",
  instagram: "https://www.instagram.com/90minspitchpulse/",
};

const navItems = [
  { label: "Pulse Board", href: "#pulse-board" },
  { label: "Coverage", href: "#coverage" },
  { label: "Socials", href: "#socials" },
  { label: "Contact", href: "#contact" },
];

const trendFilters = ["all", "news", "analysis", "transfers", "rumours"];

const trendCards = [
  {
    category: "news",
    title: "Breaking football headlines",
    body: "Quick takes on club updates, fixture storylines, injury notes, and the moments fans are already debating.",
    icon: Newspaper,
  },
  {
    category: "analysis",
    title: "Match reaction without the noise",
    body: "Tactical angles, player form, turning points, and what the result actually says beyond the scoreline.",
    icon: BarChart3,
  },
  {
    category: "transfers",
    title: "Transfer window watch",
    body: "Deal momentum, squad gaps, market whispers, and the fan questions that matter before a signing lands.",
    icon: Repeat2,
  },
  {
    category: "rumours",
    title: "Rumour check",
    body: "Separating smoke from signal with fast context before a social post becomes a full timeline storm.",
    icon: Star,
  },
  {
    category: "analysis",
    title: "Star watch",
    body: "Players on a hot streak, breakout performances, pressure moments, and the numbers behind the hype.",
    icon: Trophy,
  },
  {
    category: "news",
    title: "Fan pulse",
    body: "Polls, comments, short-form reactions, and the football conversations moving across every feed.",
    icon: MessageCircle,
  },
];

const coverageItems = [
  {
    label: "01",
    title: "Long-form explainers",
    body: "Sharper context for big stories, club drama, transfer sagas, and tactical talking points.",
    icon: Play,
  },
  {
    label: "02",
    title: "Short-form reactions",
    body: "Quick hits for TikTok, Instagram, and YouTube Shorts when the timeline is moving fast.",
    icon: Zap,
  },
  {
    label: "03",
    title: "Community debate",
    body: "Polls, comments, and fan questions that turn matchdays into conversations.",
    icon: Radio,
  },
];

const socialCards = [
  {
    platform: "YouTube",
    handle: "@90minspitchpulse",
    copy: "Long-form videos, explainers, and Shorts.",
    href: links.youtube,
    className: "youtube",
    icon: Youtube,
  },
  {
    platform: "TikTok",
    handle: "@90minspitchpulse",
    copy: "Fast reactions, trends, and football debates.",
    href: links.tiktok,
    className: "tiktok",
    icon: Flame,
  },
  {
    platform: "Instagram",
    handle: "@90minspitchpulse",
    copy: "Reels, graphics, and fan conversation.",
    href: links.instagram,
    className: "instagram",
    icon: Instagram,
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredTrends = useMemo(() => {
    if (activeFilter === "all") return trendCards;
    return trendCards.filter((card) => card.category === activeFilter);
  }, [activeFilter]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="90Mins Pitch Pulse home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>
            <strong>90Mins</strong>
            <small>Pitch Pulse</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-action" href={links.youtube} target="_blank" rel="noreferrer">
            Watch
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img
            className="hero-art"
            src={heroImage}
            alt="90Mins Pitch Pulse channel artwork with football pulse mark and red black stadium branding"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">
              <BadgeCheck size={16} /> Official football media hub
            </p>
            <h1 id="hero-title">90Mins Pitch Pulse</h1>
            <p className="hero-copy">
              Fast football trends, sharp match reactions, transfer heat, and rumour checks for fans who follow the game by the minute.
            </p>
            <div className="hero-actions" aria-label="Channel links">
              <SocialButton href={links.youtube} label="YouTube" variant="primary" icon={Youtube} />
              <SocialButton href={links.tiktok} label="TikTok" icon={Flame} />
              <SocialButton href={links.instagram} label="Instagram" icon={Instagram} />
            </div>
          </div>
        </section>

        <section className="ticker-band" aria-label="Editorial focus">
          <div className="ticker-item is-live">
            <span />
            <strong>Football News Never Sleeps</strong>
          </div>
          <div className="ticker-item">News</div>
          <div className="ticker-item">Analysis</div>
          <div className="ticker-item">Transfers</div>
          <div className="ticker-item">Rumours</div>
        </section>

        <section className="pulse-board section-shell" id="pulse-board" aria-labelledby="pulse-board-title">
          <div className="section-heading">
            <p className="eyebrow">
              <Radio size={16} /> Pulse board
            </p>
            <h2 id="pulse-board-title">What fans are tracking</h2>
            <p>A compact desk for the stories, arguments, and moves that shape every football timeline.</p>
          </div>

          <div className="trend-tabs" role="tablist" aria-label="Trend categories">
            {trendFilters.map((filter) => (
              <button
                className={`trend-tab ${activeFilter === filter ? "is-active" : ""}`}
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="trend-grid">
            {filteredTrends.map((card) => {
              const Icon = card.icon;
              return (
                <article className="trend-card" key={`${card.category}-${card.title}`}>
                  <span className="tag">{card.category}</span>
                  <Icon className="card-icon" aria-hidden="true" size={28} />
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="coverage-band" id="coverage" aria-labelledby="coverage-title">
          <div className="section-shell coverage-layout">
            <div className="section-heading">
              <p className="eyebrow">
                <Newspaper size={16} /> Coverage lanes
              </p>
              <h2 id="coverage-title">Built for football timelines</h2>
              <p>
                Every format is tuned for how fans consume the game: fast, visual, opinionated, and ready for the next twist.
              </p>
            </div>

            <div className="coverage-list" aria-label="Content formats">
              {coverageItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="coverage-item" key={item.label}>
                    <span>{item.label}</span>
                    <Icon aria-hidden="true" size={26} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="social-section section-shell" id="socials" aria-labelledby="social-title">
          <div className="section-heading">
            <p className="eyebrow">
              <ArrowUpRight size={16} /> Follow the pulse
            </p>
            <h2 id="social-title">One brand, three football feeds</h2>
          </div>

          <div className="social-grid">
            {socialCards.map((card) => {
              const Icon = card.icon;
              return (
                <a className={`social-card ${card.className}`} href={card.href} target="_blank" rel="noreferrer" key={card.platform}>
                  <span>
                    <Icon aria-hidden="true" size={18} /> {card.platform}
                  </span>
                  <strong>{card.handle}</strong>
                  <small>{card.copy}</small>
                </a>
              );
            })}
          </div>
        </section>

        <section className="cta-section" id="contact" aria-labelledby="contact-title">
          <div className="section-shell cta-layout">
            <div>
              <p className="eyebrow">
                <MessageCircle size={16} /> Collaborations
              </p>
              <h2 id="contact-title">Bring the next football story to the pulse.</h2>
            </div>
            <div className="cta-actions">
              <SocialButton href={links.youtube} label="Pitch a story on YouTube" variant="primary" icon={Youtube} />
              <SocialButton href={links.tiktok} label="Message on TikTok" icon={Flame} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} 90Mins Pitch Pulse. Where football news never sleeps.</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}

function SocialButton({ href, label, icon: Icon, variant = "secondary" }) {
  return (
    <a className={`${variant}-link`} href={href} target="_blank" rel="noreferrer">
      <Icon aria-hidden="true" size={18} />
      {label}
    </a>
  );
}

export default App;
