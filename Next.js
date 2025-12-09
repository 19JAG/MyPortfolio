export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <header className="navigation-header">
          <nav className="nav-menu" role="navigation">
            <a href="#home" className="nav-item" role="menuitem">Home</a>
            <a href="#about" className="nav-item" role="menuitem">About</a>
            <a href="#skills" className="nav-item" role="menuitem">Skills</a>
            <a href="#services" className="nav-item" role="menuitem">Services</a>
            <a href="#contact" className="nav-item" role="menuitem">Contact</a>
          </nav>
        </header>

        <img src="/photo/angelu.jpg" alt="Angelu Gascon professional headshot" className="profile-image" />

        <div className="hero-content">
          <p className="hero-label">I AM</p>
          <h1 className="hero-name">Angelu</h1>
          <p className="hero-title">UI/UX DESIGNER</p>
          <a href="#" className="cta-button">Let's get started</a>
        </div>
      </section>

      <section id="about" className="about-section">
        <h2 className="section-title">ABOUT</h2>
        <p className="about-description">
          I DESIGN CLEAN, CENTERED INTERFACES THAT COMBINE FUNCTIONALITY WITH AESTHETIC SIMPLICITY.
        </p>

        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years of Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item2">
            <div className="stat-number">3rd Year</div>
            <div className="stat-label">BSCS Student</div>
          </div>
        </div>
      </section>

      <section className="profile-section">
        <div className="profile-content">
          <h2 className="profile-name">ANGELU GASCON</h2>
          <p className="profile-quote">" I SPECIALIZED IN CREATING IMPACTFUL IMPRESSIONS. "</p>
          <img src="/photo/images.jpg" alt="Design work showcase" className="profile-image-large" />
          <div className="skills-tags">
            <span className="skill-tag">UI|UX DESIGNER</span>
            <span className="skill-tag">USER EXPERIENCE</span>
            <span className="skill-tag">WEB DESIGNER</span>
            <span className="skill-tag">FRONTEND DEVELOPER</span>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <h2 className="skills-title">SKILLS</h2>
        <h3 className="design-tools-title">DESIGN TOOLS</h3>
        <p className="tools-description">Tools I use to craft modern interfaces.</p>

        <div className="tools-grid">
          <div className="tool-item"><img src="/photo/figma.jpg" alt="Figma" /></div>
          <div className="tool-item"><img src="/photo/canva.jpg" alt="Canva" /></div>
          <div className="tool-item"><img src="/photo/html.jpg" alt="HTML" /></div>
          <div className="tool-item"><img src="/photo/css.jpg" alt="CSS" /></div>
          <div className="tool-item"><img src="/photo/js.jpg" alt="JavaScript" /></div>
        </div>
      </section>

      <section id="services" className="services-section">
        <h2 className="services-title">SERVICES</h2>

        <div className="services-content">
          <div className="services-intro">
            <h3>Design, Development and Content.</h3>
            <p>Let's bring your brand to life with modern design and compelling content.</p>
            <a href="#contact" className="services-link">See more...</a>
          </div>

          <div className="services-list">
            <article className="service-item">
              <div className="service-header">
                <span className="service-number">01</span>
                <h4 className="service-name">Web Design</h4>
              </div>
              <p className="service-description">User-centered designs from wireframes to high-fidelity mockups.</p>
            </article>

            <article className="service-item">
              <div className="service-header">
                <span className="service-number">02</span>
                <h4 className="service-name">WebFlow Development</h4>
              </div>
              <p className="service-description">Enhance your online presence with strategic design and tailored content.</p>
            </article>

            <article className="service-item">
              <div className="service-header">
                <span className="service-number">03</span>
                <h4 className="service-name">Front-End Development</h4>
              </div>
              <p className="service-description">Visually stunning, responsive websites built with modern front‑end tools.</p>
            </article>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer-section">
        <img src="/photo/angelu.jpg" alt="Angelu Gascon" className="footer-profile-image" />
        <p className="footer-name">JOEMART ANGELU GASCON</p>
        <p className="footer-title">UI|UX DESIGNER</p>

        <div className="contact-section">
          <h2 className="contact-title">CONTACT ME!</h2>

          <div className="contact-item">
            <img src="/photo/email.jpg" alt="Email" className="contact-icon" />
            <span className="contact-text">gasconjoemartangelu@gmail.com</span>
          </div>

          <div className="contact-item2">
            <img src="/photo/phone.jpg" alt="Phone" className="contact-icon2" />
            <span className="contact-text">+63 9109091474</span>
          </div>

          <div className="contact-item3">
            <img src="/photo/fb.jpg" alt="Facebook" className="contact-icon3" />
            <span className="contact-text">JOEMART ANGELU GASCON</span>
          </div>

          <a href="mailto:gasconjoemartangelu@gmail.com" className="contact-button">Let's Chat</a>
        </div>
      </footer>
    </main>
  );
}
