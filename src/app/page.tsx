import Link from 'next/link';
import { businesses } from '../businesses/entries';
import { BusinessArt } from '../components/BusinessArt';

export default function Home() {
  return (
    <>
      <header className="wrap bar">
        <strong>Business Starter Kit</strong>
        <nav aria-label="Main navigation">
          <a href="#examples">Examples</a>
          <a href="#process">Process</a>
          <a href="#inquire">Inquire</a>
        </nav>
      </header>
      <main>
        <section className="wrap hero">
          <div>
            <p className="label">Websites for small businesses in San Mateo, Rizal</p>
            <h1>Let customers<br />find you online.</h1>
            <p>Show what you offer, when you’re open, and how to reach you—all on a website that feels like your business.</p>
            <div className="actions">
              <a className="button" href="#inquire">Inquire about a website</a>
              <a href="#examples">See example sites</a>
            </div>
            <p>Demo only — no message will be sent.</p>
          </div>
          <figure>
            <div className="stage" aria-hidden="true">
              <div className="desktop">
                <div className="browser">● ● ●</div>
                <div className="screen">
                  <div>
                    <p className="screen-name">Moss &amp; Kettle</p>
                    <p className="screen-title">Take a seat.<br />Stay a little.</p>
                  </div>
                  <BusinessArt imagery="cafe" />
                </div>
              </div>
              <div className="phone">
                <p className="screen-name">Moss &amp; Kettle</p>
                <p className="screen-title">Take a seat.<br />Stay a little.</p>
                <BusinessArt imagery="cafe" />
              </div>
            </div>
            <figcaption>The same fictional café site on desktop and phone · illustration preview</figcaption>
          </figure>
        </section>
        <section className="wrap section" id="examples">
          <h2>Picture your business here.</h2>
          <p>Three fictional sites, each built around what its customers need.</p>
          <div className="examples">
            {businesses.map(({ slug, name, kind, showcaseSummary, palette, typography, imagery }) => (
              <article key={slug} data-palette={palette} data-face={typography}>
                {imagery !== 'none' && <BusinessArt imagery={imagery} />}
                <h3>{name}</h3>
                <p>{showcaseSummary}</p>
                <Link href={`/${slug}/`}>View {kind} demo <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </section>
        <div className="band">
          <div className="wrap section pair">
            <section id="benefits">
              <h2>Make the next step easy.</h2>
              <ul>
                <li>Answer common questions.</li>
                <li>Make details easy to read on a phone.</li>
                <li>Give customers a clear way to reach you.</li>
              </ul>
            </section>
            <section id="process">
              <h2>How it works</h2>
              <ol>
                <li>Tell us about your business.</li>
                <li>Review a design with your content.</li>
                <li>Check the site before it goes live.</li>
              </ol>
            </section>
          </div>
        </div>
        <div className="contact">
          <section className="wrap section prep" id="inquire">
            <div>
              <h2>What should customers find first?</h2>
              <p>Have these ready when you inquire. They help decide what goes first on your site.</p>
              <p>Demo only — no message will be sent.</p>
            </div>
            <ul>
              <li><strong>What you do</strong>Your business type, what you offer, and where customers find you.</li>
              <li><strong>Common questions</strong>The three things customers ask you most often.</li>
              <li><strong>Hours and contact</strong>When you’re open and how customers should reach you.</li>
              <li><strong>Photos, if you have them</strong>Your work, your products, or your space.</li>
            </ul>
          </section>
        </div>
      </main>
      <footer className="wrap">Business Starter Kit · San Mateo, Rizal · Fictional examples</footer>
    </>
  );
}
