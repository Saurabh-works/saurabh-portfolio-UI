import { personalInfo } from '../../data/siteContent';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-minimal">
        <p className="footer-copy">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <div className="footer-links">
          <a href="/#home">Home</a>
          <a href="/#projects">Projects</a>
          <a href="/#about">About</a>
          <a href="/#experience">Experience</a>
          <a href="/#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
