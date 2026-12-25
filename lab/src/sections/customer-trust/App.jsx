"use client";
// Original brand SVGs at their individual display heights.
const logos = [
  {
    name: "Salesforce",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/salesforce.svg",
    height: 38,
  },
  {
    name: "Bubble",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/bubble.svg",
    height: 20,
  },
  {
    name: "Instacart",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/instacart.svg",
    height: 20,
  },
  {
    name: "OpenAI",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/openai.svg",
    height: 24,
  },
  {
    name: "Webflow",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/webflow.svg",
    height: 20,
  },
  {
    name: "Retool",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/retool.svg",
    height: 20,
  },
  {
    name: "Rudderstack",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/rudderstack.svg",
    height: 24,
  },
  {
    name: "Atlassian",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/atlassian.svg",
    height: 20,
  },
  {
    name: "Zapier",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/zapier.svg",
    height: 24,
  },
  {
    name: "Quantum Metric",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/quantum-metric.svg",
    height: 28,
  },
  {
    name: "Sentry",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/sentry.svg",
    height: 24,
  },
  {
    name: "Appfire",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/appfire.svg",
    height: 26,
  },
  {
    name: "Mux",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/mux.svg",
    height: 20,
  },
  {
    name: "Pennylane",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/pennylane.svg",
    height: 26,
  },
  {
    name: "Hack The Box",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/hack-the-box.svg",
    height: 26,
  },
  {
    name: "Carta",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/carta.svg",
    height: 32,
  },
  {
    name: "Glide",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/glide.svg",
    height: 22,
  },
  {
    name: "Clearbit",
    src: "https://assets.21st.dev/42nd/studio/06bbdc79e76ca219c37e4565432198d3bfadb6f5f26601a83b05da1918b65ad5/assets/clearbit.svg",
    height: 32,
  },
];

export default function App() {
  return (
    <main>
      <section className="customer-trust" aria-labelledby="trust-title">
        <div className="trust-content">
          <h3 id="trust-title">
            Made for small teams who care <span>how their tools feel</span>
          </h3>
          <div className="logos-wrapper" aria-label="Tools we like">
            {[0, 1].map((copy) => (
              <div
                className="all-logos"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {logos.map((logo) => (
                  <img
                    key={logo.name}
                    src={logo.src}
                    height={logo.height}
                    alt={logo.name}
                    draggable="false"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
