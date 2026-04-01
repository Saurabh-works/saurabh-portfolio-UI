import AnimatedBackground from './AnimatedBackground';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTopButton from './ScrollToTopButton';

function SiteShell({ children }) {
  return (
    <div className="site-shell">
      <AnimatedBackground />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default SiteShell;
