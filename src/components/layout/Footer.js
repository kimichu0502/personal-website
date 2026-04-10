import React from 'react';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-copy">© {year} Yi-An (Kimi) Chu</p>
      </div>
    </footer>
  );
}

export default Footer;
