import Image from "next/image";
import Link from "next/link";
import { HoverLift, RevealGroup, RevealItem } from "@/components/motion";
import { SiteFooter, SiteHeader } from "@/components/site";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";

const proof = [
  { term: "First product", value: "MiniMii" },
  { term: "Current state", value: "In development" },
  { term: "Our focus", value: "Personal software" },
];

const beliefs = [
  {
    title: "Built on the Mac mini",
    body: "A small place to start. A practical foundation for making.",
  },
  {
    title: "Characters, not chatbots",
    body: "Software with a familiar face and a little personality.",
  },
  {
    title: "Small surfaces, sharp defaults",
    body: "Make the everyday feel simple. Leave room to explore.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader>
        <a href="#work">Work</a>
        <a href="#lab">The lab</a>
        <Link href="/redesign/zaro/">Reference</Link>
      </SiteHeader>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <RevealGroup className="container" trigger="mount">
            <RevealItem as="p" className="caption">
              Independent software lab
            </RevealItem>
            <RevealItem as="h1" id="hero-title" className="display">
              Small software. Full of character.
            </RevealItem>
            <RevealItem as="p" className="lead">
              Seedee is a lab for small, personal software. Thoughtfully made,
              from first idea to everyday use.
            </RevealItem>
            <RevealItem as="a" href="#work" className="text-link ui">
              Explore the work ↓
            </RevealItem>
          </RevealGroup>
        </section>

        <div className="container">
          <dl className="proof">
            {proof.map((fact) => (
              <div key={fact.term}>
                <dt className="caption">{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="container">
            <div className="section-head">
              <p className="caption">01 / Work</p>
              <h2 id="work-title" className="heading">
                From the lab.
              </h2>
            </div>

            <RevealGroup className="work-grid">
              <RevealItem as="div">
                <HoverLift className="card">
                  <div className="card-art">
                    <Image
                      src={cyrus}
                      alt=""
                      sizes="(min-width: 900px) 240px, 40vw"
                    />
                    <Image
                      src={mags}
                      alt=""
                      sizes="(min-width: 900px) 240px, 40vw"
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="product">MiniMii</h3>
                    <p className="body">
                      A little character. A companion for your desktop.
                    </p>
                    <p className="card-meta ui">
                      <span>macOS + iPhone</span>
                      <span className="status">Coming soon</span>
                    </p>
                    <Link href="/minimii/" className="text-link ui">
                      Meet MiniMii ↗
                    </Link>
                  </div>
                </HoverLift>
              </RevealItem>

              <RevealItem as="div">
                <article className="card">
                  <div className="card-art card-art--type" aria-hidden="true">
                    <span className="wordmark">seedee</span>
                    <span className="lead">Your creative factory.</span>
                  </div>
                  <div className="card-body">
                    <h3 className="product">Seedee app</h3>
                    <p className="body">
                      Build, nurture and manage your personal creative agency.
                    </p>
                    <p className="card-meta ui">
                      <span>Creative-factory software</span>
                      <span className="status">In the lab</span>
                    </p>
                  </div>
                </article>
              </RevealItem>
            </RevealGroup>
          </div>
        </section>

        <section id="lab" className="section" aria-labelledby="lab-title">
          <div className="container">
            <div className="section-head">
              <p className="caption">02 / The lab</p>
              <h2 id="lab-title" className="heading">
                Care in the small things.
              </h2>
              <p className="lead">
                Useful tools. Familiar faces. Room to make something your own.
              </p>
            </div>

            <div className="beliefs">
              {beliefs.map((belief) => (
                <div key={belief.title} className="belief">
                  <h3 className="title">{belief.title}</h3>
                  <p className="body">{belief.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter heading="Good ideas start small." />
    </>
  );
}
