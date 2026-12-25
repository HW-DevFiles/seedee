"use client";
const products = [
  {
    name: "MiniMii",
    image:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/extension.jpg",
    smallImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/extension-500.jpg",
    mediumImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/extension-800.jpg",
    largeImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/extension-1080.jpg",
    icon: "/seedee-mark.svg",
    title: "A little company for your desktop",
    description:
      "A small illustrated character that lives on your Mac and iPhone. Give it a name, a wardrobe and a little room to hang out while you work.",
    action: "Meet MiniMii",
    href: "/minimii/",
    external: true,
  },
  {
    name: "Seedee app",
    image:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/mcp.jpg",
    smallImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/mcp-500.jpg",
    mediumImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/mcp-800.jpg",
    largeImage:
      "https://assets.21st.dev/42nd/studio/d9685727329de6c9e137d18cfd844bbfa8f0698cb1e5ad3d05d435de3204dee0/assets/mcp-1080.jpg",
    icon: "/seedee-mark.svg",
    title: "Your creative practice, taking shape",
    description:
      "A space to build, nurture and manage your own creative agency — the work, the crew and the evidence, all in one calm place.",
    action: "Explore the app",
    href: "/minimii/",
  },
  {
    name: "The lab",
    icon: "/seedee-mark.svg",
    title: "Small software, made in public",
    description:
      "Notes, experiments and small releases from an independent software lab. New characters, outfits and plugins arrive here as they are ready.",
    action: "Visit the lab",
    href: "/minimii/",
  },
];

function ProductName({ product }) {
  return (
    <div className="product-name">
      <img src={product.icon} alt="" width="32" height="32" />
      <span>{product.name}</span>
    </div>
  );
}

function ProductCopy({ product }) {
  return (
    <div className="product-copy">
      <h3>{product.title}</h3>
      <p>{product.description}</p>
    </div>
  );
}

function ProductLink({ product }) {
  return (
    <a
      className="button"
      href={product.href}
      target={product.external ? "_blank" : undefined}
      rel={product.external ? "noopener noreferrer" : undefined}
    >
      {product.action}
    </a>
  );
}

export default function App() {
  return (
    <main className="content-wrapper">
      <section className="options-section" aria-labelledby="section-title">
        <h2 id="section-title">
          Seedee,
          <br />
          wherever you work
        </h2>
        <div className="options-grid">
          {products.map((product) => (
            <article
              className={`product-card${product.image ? "" : " apps-card"}`}
              key={product.name}
            >
              {product.image && (
                <picture>
                  <source
                    media="(max-width: 500px)"
                    srcSet={product.smallImage}
                  />
                  <source
                    media="(max-width: 800px)"
                    srcSet={product.mediumImage}
                  />
                  <source
                    media="(max-width: 1080px)"
                    srcSet={product.largeImage}
                  />
                  <img className="product-image" src={product.image} alt="" />
                </picture>
              )}
              <div className="card-content">
                {product.image ? (
                  <>
                    <ProductName product={product} />
                    <ProductCopy product={product} />
                    <ProductLink product={product} />
                  </>
                ) : (
                  <>
                    <div className="apps-copy">
                      <ProductName product={product} />
                      <ProductCopy product={product} />
                    </div>
                    <div className="apps-action">
                      <ProductLink product={product} />
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
