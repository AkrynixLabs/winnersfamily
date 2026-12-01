import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useLayoutEffect, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import './Layout.css'

interface NavChild {
  to: string
  label: string
}

interface NavEntry {
  to?: string
  label: string
  children?: NavChild[]
}

const NAV_LINKS: NavEntry[] = [
  { to: '/', label: 'Home' },
  {
    label: 'About',
    children: [
      { to: '/about/mission-vision', label: 'Mission & Vision' },
      { to: '/about/history', label: 'History' },
      { to: '/about/team', label: 'Our Team' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { to: '/academics/early-years', label: 'Early Years' },
      { to: '/academics/primary', label: 'Primary' },
      { to: '/academics/jhs', label: 'Junior High School' },
      { to: '/academics/staff', label: 'Staff' },
    ],
  },
  {
    label: 'Admissions',
    children: [
      { to: '/admissions', label: 'Overview & Requirements' },
      { to: '/admissions/apply', label: 'Start Application' },
    ],
  },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News' },
]

// Browser-tab title for each page (read first by screen readers on every page change)
const PAGE_TITLES: Record<string, string> = {
  '/': 'Winners Family School | Crèche to JHS in Bulemin-Gbawe, Accra',
  '/about/mission-vision': 'Mission & Vision',
  '/about/history': 'Our History',
  '/about/team': 'Our Team',
  '/academics': 'Academics',
  '/academics/early-years': 'Early Years',
  '/academics/primary': 'Primary School',
  '/academics/jhs': 'Junior High School',
  '/academics/staff': 'Our Staff',
  '/admissions': 'Admissions',
  '/admissions/apply': 'Apply',
  '/gallery': 'Gallery',
  '/news': 'News & Events',
  '/contact': 'Contact Us',
}

const menuId = (label: string) => `nav-menu-${label.toLowerCase()}`

function Layout() {
  const [navOpen, setNavOpen] = useState(false)
  // Which desktop dropdown is open by click/keyboard (hover opens them too, via CSS)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const close = () => {
    setNavOpen(false)
    setOpenMenu(null)
  }
  const { pathname, hash } = useLocation()
  // The page you land on (or refresh) shows straight away; only later page changes fade in.
  const [firstPath] = useState(pathname)
  const [hasNavigated, setHasNavigated] = useState(false)
  if (!hasNavigated && pathname !== firstPath) setHasNavigated(true)

  // Start each new page at the top (the router keeps the old scroll position otherwise).
  // The jump happens before the new page is painted, and the page then fades in
  // (see .page-enter), so the move to the top is never seen.
  // Links to an in-page section (#id) glide smoothly to that section.
  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    // After moving to another page, put keyboard/screen-reader focus at the start of the
    // new content (otherwise it stays on the link in the old page's menu or footer).
    if (hasNavigated) document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash, hasNavigated])

  useEffect(() => {
    const title = PAGE_TITLES[pathname]
    document.title = !title ? 'Winners Family School' : pathname === '/' ? title : `${title} | Winners Family School`
  }, [pathname])

  // Dropdown keyboard support: Escape closes and returns focus to the menu button;
  // moving focus out of the menu closes it.
  const onMenuKeyDown = (label: string) => (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && openMenu === label) {
      setOpenMenu(null)
      e.currentTarget.querySelector<HTMLButtonElement>('button')?.focus()
    }
  }
  const onMenuBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null)
  }

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!navOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setNavOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navOpen])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'site-nav__link is-active' : 'site-nav__link'

  return (
    <>
      <header className={`site-header ${navOpen ? 'is-open' : ''}`}>
        <a href="#main" className="skip-link">Skip to main content</a>

        <div className="container site-header__inner">
          <NavLink to="/" className="brand" aria-label="Winners Family School home" onClick={close}>
            <img src="/emblem-web.png?v=4" alt="" className="brand__logo" width="87" height="58" />
            <span className="brand__text">
              <span className="brand__name">Winners Family School</span>
              <span className="brand__tagline">Est. 2008</span>
            </span>
          </NavLink>

          <nav className="site-nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  className={`site-nav__item site-nav__item--dropdown${openMenu === link.label ? ' is-open' : ''}`}
                  key={link.label}
                  onKeyDown={onMenuKeyDown(link.label)}
                  onBlur={onMenuBlur}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    className="site-nav__link site-nav__link--dropdown"
                    aria-expanded={openMenu === link.label}
                    aria-controls={menuId(link.label)}
                    onClick={() => setOpenMenu(openMenu === link.label ? null : link.label)}
                  >
                    {link.label}
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="site-nav__dropdown-chevron" aria-hidden="true">
                      <path d="M2.5 4.5L6 8l3.5-3.5" />
                    </svg>
                  </button>
                  <div className="site-nav__dropdown-menu" id={menuId(link.label)}>
                    {link.children.map((child) => (
                      <NavLink key={child.to} to={child.to} className={navClass} onClick={close}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to as string}
                  end={link.to === '/'}
                  className={navClass}
                  onClick={close}
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <Link to="/contact" className="header-btn header-btn--ghost" onClick={close}>Contact us</Link>
            <Link to="/admissions/apply" className="header-btn header-btn--primary" onClick={close}>Apply now</Link>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={navOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={navOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16" /></svg>
            )}
          </button>
        </div>

        {/* ── Mobile panel ── */}
        <div id="mobile-nav-panel" className="mobile-nav" hidden={!navOpen}>
          <nav className="container mobile-nav__inner" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div className="mobile-nav__group" key={link.label}>
                  <span className="mobile-nav__heading">{link.label}</span>
                  {link.children.map((child) => (
                    <NavLink key={child.to} to={child.to} className={navClass} onClick={close}>
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : (
                <NavLink key={link.to} to={link.to as string} end={link.to === '/'} className={navClass} onClick={close}>
                  {link.label}
                </NavLink>
              )
            )}
            <div className="mobile-nav__actions">
              <Link to="/contact" className="header-btn header-btn--ghost" onClick={close}>Contact us</Link>
              <Link to="/admissions/apply" className="header-btn header-btn--primary" onClick={close}>Apply now</Link>
            </div>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} key={pathname} className={hasNavigated ? 'page-enter' : undefined}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__stripe" />
        <div className="container site-footer__body">
          <div className="site-footer__grid">
            <div>
              <img src="/emblem-web.png?v=4" alt="Winners Family School emblem" className="footer-brand__logo" width="160" height="107" />
              <p className="footer-brand__name">Winners Family School</p>
              <p className="footer-brand__desc">
                Building excellence in education since 2008, rooted in discipline, power, and knowledge.
              </p>
            </div>

            <div>
              <h2 className="footer-col__heading">Quick Links</h2>
              <ul className="footer-col__links">
                <li><NavLink to="/about/team">About Us</NavLink></li>
                <li><NavLink to="/academics">Academics</NavLink></li>
                <li><NavLink to="/admissions">Admissions</NavLink></li>
                <li><NavLink to="/gallery">Gallery</NavLink></li>
              </ul>
            </div>

            <div>
              <h2 className="footer-col__heading">School</h2>
              <ul className="footer-col__links">
                <li><NavLink to="/news">News & Events</NavLink></li>
                <li><NavLink to="/admissions/apply">Apply Online</NavLink></li>
                <li>
                  <a href="https://www.winnersfamilyschool.site/" target="_blank" rel="noreferrer">
                    Portal Login<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li><NavLink to="/contact">Contact Us</NavLink></li>
              </ul>
            </div>

            <div>
              <h2 className="footer-col__heading">Contact</h2>
              <div className="footer-col__contact-item">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                </svg>
                <span>Bulemin - Gbawe<br />Accra, Ghana</span>
              </div>
              <div className="footer-col__contact-item">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z"/>
                </svg>
                <span>
                  <a href="tel:+233244770553">0244770553</a>
                  <br />
                  <a href="tel:+233243263959">0243263959</a>
                </span>
              </div>
              <div className="footer-col__contact-item">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555zM0 4.697v7.104l5.803-3.558L0 4.697zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757zm3.436-.586L16 11.801V4.697l-5.803 3.546z"/>
                </svg>
                <span><a href="mailto:winnersfamilyschool123@gmail.com">winnersfamilyschool123@gmail.com</a></span>
              </div>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p className="site-footer__copy">
              &copy; {new Date().getFullYear()} Winners Family School. All rights reserved.
            </p>
            <p className="site-footer__motto">
              Discipline · Power · Knowledge
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Layout
