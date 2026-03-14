export default function Footer({ contactConfig }) {
  return (
    <>
      <a
        href={contactConfig.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp-btn"
      >
        WhatsApp
      </a>

      <footer className="site-footer">
        <div className="section-shell footer-shell">
          <div className="footer-left">
            <div className="footer-brand-row">
              <img src="/assets/mm-mark.svg" alt="MM logo" className="footer-brand-logo" />
              <div>
                <p className="footer-name">Muhammad Malik</p>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <a href={`mailto:${contactConfig.email}`}>Email</a>
            <a href={contactConfig.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contactConfig.linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}