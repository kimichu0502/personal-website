import React, { useState } from 'react';
import Link from 'next/link';

function TopNav() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="top-nav">
      <div className="top-nav-inner">
        <Link href="/" className="top-nav-brand" onClick={closeMenu}>
          Yi-An (Kimi) Chu
        </Link>

        <button
          type="button"
          className={`top-nav-toggle ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`top-nav-links ${open ? 'is-open' : ''}`}>
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/experience" onClick={closeMenu}>
            Experiences
          </Link>
          <a href="mailto:yian.chu@mail.utoronto.ca" onClick={closeMenu}>
            Contact
          </a>
          <Link href="/resume" onClick={closeMenu}>
            Resume
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default TopNav;
