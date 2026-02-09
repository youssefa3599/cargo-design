import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Company Info */}
        <div className={styles.section}>
          <h3 className={styles.logo}>CargoFlow</h3>
          <p className={styles.description}>
            Revolutionizing global logistics with cutting-edge technology and unparalleled service.
          </p>
          <div className={styles.social}>
            <a href="#" aria-label="Twitter">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" aria-label="GitHub">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.section}>
          <h4 className={styles.title}>Company</h4>
          <ul className={styles.links}>
            <li><a href="#about">About Us</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className={styles.section}>
          <h4 className={styles.title}>Services</h4>
          <ul className={styles.links}>
            <li><a href="#air">Air Freight</a></li>
            <li><a href="#ocean">Ocean Freight</a></li>
            <li><a href="#ground">Ground Transport</a></li>
            <li><a href="#warehousing">Warehousing</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className={styles.section}>
          <h4 className={styles.title}>Support</h4>
          <ul className={styles.links}>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#tracking">Track Shipment</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div className={styles.section}>
          <h4 className={styles.title}>Legal</h4>
          <ul className={styles.links}>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#cookies">Cookie Policy</a></li>
            <li><a href="#compliance">Compliance</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <p>&copy; 2026 CargoFlow. All rights reserved.</p>
        <p>Made with ❤️ for global logistics</p>
      </div>
    </footer>
  );
}