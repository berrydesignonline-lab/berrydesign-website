import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content" className="pt-16 lg:pt-20">{children}</main>
      <Footer />
      
      {/* Animation Script */}
      <script dangerouslySetInnerHTML={{
        __html: `
          (function() {
            // Hide loader after page load
            window.addEventListener('load', function() {
              const loader = document.getElementById('page-loader');
              if (loader) {
                loader.classList.add('hidden');
              }
              
              // Trigger initial animations for elements in view
              const animateElements = document.querySelectorAll('[data-animate-on-scroll]');
              animateElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                  el.classList.add('in-view');
                }
              });
            });

            // Intersection Observer for scroll animations
            if ('IntersectionObserver' in window) {
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                  }
                });
              }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

              document.querySelectorAll('[data-animate-on-scroll]').forEach(el => {
                observer.observe(el);
              });
            }
          })();
        `
      }} />
    </>
  )
}
