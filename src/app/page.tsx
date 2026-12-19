import { SubscribeForm, VisitEnquiryForm } from '@/components/ContactForms';
import { MotionAndVideoRuntime } from '@/components/MotionAndVideoRuntime';
import { Navbar } from '@/components/Navbar';
import {
  ARTICLES,
  BLOG_CATEGORIES,
  FEATURED_ARTICLE,
  POSTERS,
  PROJECTS,
  RERA_RECORDS,
  TESTIMONIALS,
  USPS,
  VIDEOS,
} from '@/data/site';

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>

      <div className="loader">
        <i className="lp l" />
        <i className="lp r" />
        <div className="ld">
          <img src="/assets/images/drushika-logo.webp" alt="Drushika" width={84} height={84} />
          <span className="wm">Drushika</span>
          <small>REAL ESTATE</small>
          <b id="cnt">000</b>
        </div>
      </div>

      <Navbar />
      <MotionAndVideoRuntime />

      <main id="top">
        <section className="hero" data-name="Home">
          <div className="hero-t">
            <small className="lab">INDORE · SUPER CORRIDOR</small>
            <h1 data-split>
              Excellence in <em>Real Estate</em> Development
            </h1>
            <p className="lead">
              At Drushika Real Estate, we envision homes that seamlessly combine modern living with
              prime, well-connected locations. Based in Indore’s Super Corridor, we specialize in
              developing premium residential plots thoughtfully designed to suit today’s lifestyle
              while offering strong potential for tomorrow’s investment.
            </p>
            <p className="btns">
              <a className="solid" href="#projects">
                Explore projects
              </a>
              <a className="ul" href="#visit">
                Book a site visit
              </a>
            </p>
          </div>
          <div className="arch ph">
            <div className="pi" id="heroPi">
              <video
                muted
                loop
                playsInline
                preload="none"
                poster={POSTERS.heroPremium}
                data-src={VIDEOS.premium}
                data-hero
                aria-label="Drushika Premium residential plotted community 4K walkthrough"
              />
            </div>
          </div>
        </section>

        <section className="ab" id="about" data-name="About">
          <div className="ab-top">
            <div>
              <small className="lab">01 — ABOUT DRUSHIKA</small>
              <h2 data-split>
                Where vision <em>meets value.</em>
              </h2>
            </div>
            <div className="ab-intro">
              <p className="rv">
                Drushika Real Estate is a thoughtfully envisioned real estate brand dedicated to
                creating spaces that seamlessly blend modern living with lasting value. Built on
                strong planning, transparent practices, and quality execution, every Drushika
                project is designed to deliver comfort, connectivity, and long-term growth.
              </p>
              <p className="rv">
                From strategically selected locations and intelligently planned layouts to
                lifestyle-focused amenities, each development reflects our commitment to trust,
                elegance, and sustainable investment potential. At Drushika, we don’t just build
                properties—we shape enduring communities designed for generations to come.
              </p>
            </div>
          </div>

          <div className="ab-media">
            <figure className="af af1">
              <div className="ph clip">
                <div className="pi">
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={POSTERS.heera}
                    data-src={VIDEOS.heera}
                    aria-label="The Heera Residency Super Corridor plotted development walkthrough"
                  />
                </div>
              </div>
              <figcaption>The Heera Residency · Super Corridor walkthrough</figcaption>
            </figure>
            <figure className="af af2">
              <div className="ph clip">
                <div className="pi">
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={POSTERS.ayodhyapuram}
                    data-src={VIDEOS.ayodhyapuram}
                    aria-label="Drushika Ayodhyapuram Sanwer Road plotted development walkthrough"
                  />
                </div>
              </div>
              <figcaption>Drushika Ayodhyapuram · Sanwer Road walkthrough</figcaption>
            </figure>
          </div>

          <div className="ab-vm">
            <div className="rv">
              <small className="lab">OUR VISION</small>
              <h3>
                A trusted brand, <em>built to last.</em>
              </h3>
              <p>
                To be a trusted real estate brand known for creating thoughtfully designed spaces
                that enhance lifestyles, deliver lasting value, and contribute to sustainable
                community growth. We envision developments that stand the test of time—where
                quality, elegance, and trust come together.
              </p>
            </div>
            <div className="rv">
              <small className="lab">OUR MISSION</small>
              <h3>
                Homes and <em>enduring communities.</em>
              </h3>
              <p>
                Our mission is to develop high-quality residential spaces through transparent
                practices, strategic planning, and uncompromising execution. We are committed to
                delivering projects that prioritize comfort, connectivity, and long-term investment
                potential—building not just homes, but enduring communities.
              </p>
            </div>
          </div>

          <div className="ab-usp">
            <div className="ab-uh">
              <small className="lab">HOW WE DEVELOP</small>
              <h3 data-split>
                What defines Drushika: <em>quality, trust and excellence.</em>
              </h3>
            </div>
            <div className="usp">
              {USPS.map((item) => (
                <div className="rv" key={item.roman}>
                  <b>{item.roman}</b>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ab-leg">
            <div className="rv">
              <small className="lab">A LEGACY OF EXCELLENCE</small>
              <h3>
                Building trust. <em>Delivering value.</em>
              </h3>
              <p>
                At Drushika Real Estate, our legacy is built on a foundation of trust, quality, and
                thoughtful development. Every project reflects our unwavering commitment to
                excellence—where meticulous planning, transparent practices, and refined execution
                come together to create lasting value.
              </p>
              <p className="btns">
                <a className="solid inv" href="#visit">
                  Book a site visit
                </a>
                <a className="ul" href="#projects">
                  See our projects
                </a>
              </p>
            </div>
            <ul className="rv">
              <li>Commitment to Quality</li>
              <li>Trusted Development Practices</li>
              <li>Timeless Design Philosophy</li>
              <li>Long-Term Value Creation</li>
            </ul>
          </div>
        </section>

        <section className="pr" id="projects" data-name="Projects">
          <div className="pr-head">
            <div>
              <small className="lab">02 — DRUSHIKA RESIDENCES</small>
              <h2 data-split>
                Residences <em>inspired by you.</em>
              </h2>
            </div>
            <p className="rv">
              Drushika Real Estate develops gated plotted townships in and around Indore’s Super
              Corridor. Six plotted projects, each a well-planned gated township.
            </p>
          </div>

          <div className="pj-row a">
            <ProjectArticle project={PROJECTS[0]} />
          </div>

          <div className="pj-row b">
            <ProjectArticle project={PROJECTS[1]} />
            <ProjectArticle project={PROJECTS[2]} />
          </div>

          <div className="pj-row c">
            <ProjectArticle project={PROJECTS[3]} />
          </div>

          <div className="pj-row d">
            <ProjectArticle project={PROJECTS[4]} />
            <ProjectArticle project={PROJECTS[5]} />
          </div>

          <p className="soonl rv">
            <b>COMING SOON</b>Drushika Swarnabhoomi · Drushika Utsavbhoomi · Prem Vihar By
            Drushika
          </p>
        </section>

        <section className="tr" id="trust" data-name="Trust">
          <div className="tr-grid">
            <div className="tr-l">
              <small className="lab">03 — TRUST &amp; TRANSPARENCY</small>
              <h2 data-split>
                High trust &amp; <em>transparency.</em>
              </h2>
              <p className="lead rv">
                RERA-registered projects. Clear titles &amp; legally compliant layouts.
              </p>
              <ul className="tr-pts">
                <li className="rv">
                  <b>i.</b>
                  <div>
                    <h4>RERA-registered projects</h4>
                    <p>
                      Registration numbers are listed below for direct verification on the Madhya
                      Pradesh RERA portal.
                    </p>
                  </div>
                </li>
                <li className="rv">
                  <b>ii.</b>
                  <div>
                    <h4>Clear titles &amp; compliant layouts</h4>
                    <p>
                      Well-planned gated townships with legally compliant layouts and multiple plot
                      size options (800–2000 sq ft).
                    </p>
                  </div>
                </li>
                <li className="rv">
                  <b>iii.</b>
                  <div>
                    <h4>See it before you decide</h4>
                    <p>Ask our team for project documents and schedule a guided site visit.</p>
                  </div>
                </li>
              </ul>
              <div className="rv">
                <small className="lab">OFFICIAL MP RERA REGISTRATION NUMBERS</small>
                <table className="rera">
                  <tbody>
                    {RERA_RECORDS.map((row) => (
                      <tr key={row.number}>
                        <td>{row.project}</td>
                        <td>{row.number}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="tr-note">
                  Search any number on the official Madhya Pradesh RERA portal and confirm the
                  project and promoter names match.{' '}
                  <a
                    className="ul"
                    href="https://www.drushikarealestate.com/plot-buying-guide/how-to-verify-mp-rera-number/"
                    target="_blank"
                    rel="noopener"
                  >
                    How to verify ↗
                  </a>
                </p>
                <p className="btns">
                  <a className="solid inv" href="#visit">
                    Book a site visit
                  </a>
                </p>
              </div>
            </div>
            <div className="tr-r">
              <figure className="ph clip tr-v">
                <div className="pi">
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={POSTERS.heera}
                    data-src={VIDEOS.heera}
                    aria-label="The Heera Residency Full HD walkthrough"
                  />
                </div>
              </figure>
              <figure className="ph clip tr-s">
                <div className="pi">
                  <video
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={POSTERS.heroPremium}
                    data-src={VIDEOS.premium}
                    aria-label="Drushika Premium internal roads and planning 4K walkthrough"
                  />
                </div>
              </figure>
              <p className="tr-note cap">
                Walkthrough visuals showcase planned township developments. Confirm on-site details
                during a visit.
              </p>
            </div>
          </div>
        </section>

        <section className="am" id="amenities" data-name="Amenities">
          <small className="lab">04 — LIFESTYLE-FOCUSED AMENITIES</small>
          <h2 data-split>
            Amenities that make a plot <em>a place to live.</em>
          </h2>
          <div className="am-row a1">
            <figure className="ph clip">
              <div className="pi">
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={POSTERS.heroPremium}
                  data-src={VIDEOS.premium}
                  aria-label="Landscaped gardens at Drushika Premium 4K walkthrough"
                />
              </div>
            </figure>
            <div className="rv">
              <b>i.</b>
              <h3>Landscaped gardens</h3>
            </div>
          </div>
          <div className="am-row a2">
            <div className="rv">
              <b>ii.</b>
              <h3>Children’s play area</h3>
            </div>
            <figure className="ph clip">
              <div className="pi">
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={POSTERS.playground}
                  data-src={`${VIDEOS.premium}#t=10`}
                  aria-label="Children's play area at Drushika Premium 4K walkthrough"
                />
              </div>
            </figure>
          </div>
          <div className="am-row a3">
            <figure className="ph clip">
              <div className="pi">
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={POSTERS.ayodhyapuram}
                  data-src={VIDEOS.ayodhyapuram}
                  aria-label="Internal concrete roads at Drushika Ayodhyapuram 4K walkthrough"
                />
              </div>
            </figure>
            <div className="rv">
              <b>iii.</b>
              <h3>Internal concrete roads</h3>
            </div>
          </div>
          <div className="am-line rv">
            <b>iv.</b>
            <h3>Open gym &amp; yoga space</h3>
          </div>
        </section>

        <section className="tm" id="voices" data-name="Homeowners">
          <small className="lab">05 — WHAT OUR HAPPY HOMEOWNERS SAY</small>
          {TESTIMONIALS.map((item) => (
            <blockquote className="rv" key={item.name}>
              <p>{item.quote}</p>
              <cite>
                <b>{item.name}</b> {item.role}
              </cite>
            </blockquote>
          ))}
        </section>

        <section className="bl" id="blog" data-name="Blog">
          <div className="bl-top">
            <div>
              <small className="lab">06 — RECENT NEWS</small>
              <h2 data-split>
                From the <em>Drushika blog.</em>
              </h2>
            </div>
            <div className="rv">
              <p>
                Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp
                duty, metro, plot rates and Drushika project details.
              </p>
              <p className="chips">
                {BLOG_CATEGORIES.map((category) => (
                  <a
                    key={category}
                    href="https://www.drushikarealestate.com/blog/"
                    target="_blank"
                    rel="noopener"
                  >
                    {category}
                  </a>
                ))}
              </p>
            </div>
          </div>

          <div className="bl-grid">
            <article className="bl-f">
              <a
                className="bl-img"
                href={FEATURED_ARTICLE.href}
                target="_blank"
                rel="noopener"
                tabIndex={-1}
                aria-hidden="true"
              >
                <div className="ph clip">
                  <div className="pi">
                    <video
                      muted
                      loop
                      playsInline
                      preload="none"
                      poster={FEATURED_ARTICLE.posterSrc}
                      data-src={FEATURED_ARTICLE.clipSrc}
                      aria-label={FEATURED_ARTICLE.clipLabel}
                    />
                  </div>
                </div>
              </a>
              <div className="bl-t rv">
                <small>
                  {FEATURED_ARTICLE.category} · {FEATURED_ARTICLE.date}
                </small>
                <h3>
                  <a href={FEATURED_ARTICLE.href} target="_blank" rel="noopener">
                    {FEATURED_ARTICLE.title}
                  </a>
                </h3>
                <p>{FEATURED_ARTICLE.excerpt}</p>
                <p className="by">{FEATURED_ARTICLE.author}</p>
                <a className="ul" href={FEATURED_ARTICLE.href} target="_blank" rel="noopener">
                  Read article ↗
                </a>
              </div>
            </article>

            <div className="bl-l">
              {ARTICLES.map((article) => (
                <article className="rv" key={article.title}>
                  <a
                    className="th"
                    href={article.href}
                    target="_blank"
                    rel="noopener"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <video
                      muted
                      loop
                      playsInline
                      preload="none"
                      poster={article.posterSrc}
                      data-src={article.clipSrc}
                      aria-label={article.clipLabel}
                    />
                  </a>
                  <div>
                    <small>
                      {article.category} · {article.date}
                    </small>
                    <h4>
                      <a href={article.href} target="_blank" rel="noopener">
                        {article.title}
                      </a>
                    </h4>
                    <p>{article.excerpt}</p>
                    <a className="ul" href={article.href} target="_blank" rel="noopener">
                      Read article ↗
                    </a>
                  </div>
                </article>
              ))}
              <a
                className="all ul"
                href="https://www.drushikarealestate.com/blog/"
                target="_blank"
                rel="noopener"
              >
                All articles ↗
              </a>
            </div>
          </div>
        </section>

        <footer className="ft" id="visit" data-name="Contact">
          <small className="lab">07 — CONTACT</small>
          <div className="ft-top">
            <div>
              <h2 data-split>
                Walk the land <em>with us.</em>
              </h2>
              <p className="fl">
                Tell us what you are looking for and we will get back to you about your requirement
                and a site visit.
              </p>
            </div>
            <VisitEnquiryForm />
          </div>
          <div className="ft-cols">
            <div>
              <b>ABOUT US</b>
              <p className="ft-about">
                At Drushika Real Estate, we envision homes that blend modern living with strategic
                location.
              </p>
              <p className="ft-phones">
                <a href="tel:+919111928668">+91-9111928668</a>
                <span>, </span>
                <a href="tel:+919111928669">+91-9111928669</a>
              </p>
              <a href="mailto:info@drushikarealestate.com">info@drushikarealestate.com</a>
              <p className="ft-addr">
                17, Tigaria Badshah, Super Corridor, Indore, Madhya Pradesh, 453112
                <br />
                GSTIN- 23GVVPS9568F2ZH
              </p>
            </div>
            <div>
              <b>PROJECT LOCATIONS</b>
              <p className="ft-locs">
                Drushika Imperial — Super Corridor, Puwarda Junarda
                <br />
                Drushika Paradise Grande — Super Corridor, Puwarda Junarda
                <br />
                The Heera Residency — Super Corridor, Puwarda Junarda
                <br />
                Drushika Premium — Super Corridor, Puwarda Junarda
                <br />
                Drushika Vrindavan — Super Corridor, near TCS Square
                <br />
                Ayodhyapuram — Sanwer Road, Mundla Husain
              </p>
            </div>
            <div>
              <b>DEPARTMENTS</b>
              <div className="ft-links">
                <a href="#about">About</a>
                <a href="#visit">Contact</a>
                <a href="#blog">Blog</a>
              </div>
              <b className="ft-subhead">FOLLOW</b>
              <div className="ft-links">
                <a
                  href="https://www.facebook.com/drushika.realestate/"
                  target="_blank"
                  rel="noopener"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/drushika.realestate/"
                  target="_blank"
                  rel="noopener"
                >
                  Instagram
                </a>
              </div>
              <SubscribeForm />
            </div>
          </div>
          <div className="big-wrap rv" aria-hidden="true">
            <div className="big">Drushika</div>
          </div>
          <p className="copy">© Drushika Real Estate. All rights reserved.</p>
        </footer>
      </main>

      <a
        className="wa"
        href="https://wa.me/919111928668"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

function ProjectArticle({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <article className={project.rowClass}>
      <div className="ph clip pj-m">
        <div className="pi">
          <video
            muted
            loop
            playsInline
            preload="none"
            poster={project.posterSrc}
            data-src={project.videoSrc}
            aria-label={project.videoLabel}
          />
        </div>
      </div>
      <div className="pj-c rv">
        <b className="no">{project.number}</b>
        <small>{project.tag}</small>
        <h3>{project.name}</h3>
        <p>{project.location}</p>
        {project.rera && (
          <p className="rr">
            RERA <span>{project.rera}</span>
          </p>
        )}
        <a className="ul" href={project.href} target="_blank" rel="noopener">
          {project.ctaLabel}
        </a>
      </div>
    </article>
  );
}
