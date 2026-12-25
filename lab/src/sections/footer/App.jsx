"use client";
const columns = [
  {
    title: "Our work",
    links: [
      ["MiniMii", "/minimii/"],
      ["Seedee app", "/minimii/"],
      ["How it works", "/minimii/#how-it-works"],
      ["The lab", "/minimii/"],
    ],
  },
  {
    title: "Seedee",
    links: [
      ["About the lab", "/minimii/"],
      ["Notes", "/minimii/"],
      ["Changelog", "/minimii/"],
      ["FAQ", "/minimii/"],
    ],
  },
  {
    title: "Elsewhere",
    links: [
      ["GitHub", "https://github.com/HW-DevFiles"],
      ["X", "https://x.com/"],
      ["Contact", "/minimii/"],
    ],
  },
];
const socials = [
  [
    "X",
    "https://x.com/",
    "https://assets.21st.dev/42nd/studio/f82e8879f04126ba26906c5aab6af2cd3a72dbafd3cd4eafb62b1a18ba3afea4/assets/6acf5851c7d861f9c197a058_x-logo.svg",
  ],
];
const assistants = [
  [
    "ChatGPT",
    "https://chatgpt.com/?q=What%20does%20Seedee%20do%3F",
    "https://assets.21st.dev/42nd/studio/f82e8879f04126ba26906c5aab6af2cd3a72dbafd3cd4eafb62b1a18ba3afea4/assets/6acf6a06615ae2c38dd026a6_chatgpt.svg",
  ],
  [
    "Claude",
    "https://claude.ai/new?q=What%20does%20Seedee%20do%3F",
    "https://assets.21st.dev/42nd/studio/f82e8879f04126ba26906c5aab6af2cd3a72dbafd3cd4eafb62b1a18ba3afea4/assets/6acf6a06cd5a10351b57d3dc_claude.svg",
  ],
  [
    "Perplexity",
    "https://www.perplexity.ai/search?q=What%20does%20Seedee%20do%3F",
    "https://assets.21st.dev/42nd/studio/f82e8879f04126ba26906c5aab6af2cd3a72dbafd3cd4eafb62b1a18ba3afea4/assets/6acf6a06ed13203cb7bb8988_perplexity.svg",
  ],
  [
    "Gemini",
    "https://gemini.google.com/app?q=What%20does%20Seedee%20do%3F",
    "https://assets.21st.dev/42nd/studio/f82e8879f04126ba26906c5aab6af2cd3a72dbafd3cd4eafb62b1a18ba3afea4/assets/6acf6a060ccffc2b050f557f_gemini.svg",
  ],
];
function IconLinks({ items, className }) {
  return (
    <div className="icon-row">
      {items.map(([name, href, src]) => (
        <a
          key={name}
          className={className}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
        >
          <img src={src} alt="" width="20" height="20" />
        </a>
      ))}
    </div>
  );
}
export default function App() {
  return (
    <footer className="footer-section" aria-label="Seedee footer">
      <div className="separator" />
      <div className="footer-content">
        <div className="footer-grid">
          <div className="brand-column">
            <a className="footer-logo" href="/" aria-label="Seedee home">
              <img src="/seedee-mark.svg" alt="Seedee" width="32" height="32" />
            </a>
          </div>
          {columns.map(({ title, links }) => (
            <nav className="footer-column" aria-label={title} key={title}>
              <div className="column-title">{title}</div>
              {links.map(([label, url]) => (
                <a key={label} className="footer-link" href={url}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
          <div className="social-column">
            <IconLinks items={socials} className="social-link" />
          </div>
        </div>
        <div className="footer-bottom-group">
          <div className="separator" />
          <div className="footer-bottom">
            <div className="ask-ai">
              <span className="ask-ai-title">Ask AI about Seedee</span>
              <IconLinks items={assistants} className="ai-link" />
            </div>
            <div className="copyright">
              © 2026 <strong>·</strong> Seedee
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
