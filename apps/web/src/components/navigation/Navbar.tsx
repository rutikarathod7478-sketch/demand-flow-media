'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { RandomLetterSwap } from '@/components/ui/random-letter-swap';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
<<<<<<< HEAD
import { usePublicCms } from '@/lib/cms/usePublicCms';
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
import { NAV_ITEMS, SERVICES_DROPDOWN_GROUPS } from './navItems';
import styles from './Navbar.module.css';

export interface NavbarProps {
  dockLogoOnIntro?: boolean;
}

export function Navbar({ dockLogoOnIntro = false }: NavbarProps = {}) {
  const pathname = usePathname();
<<<<<<< HEAD
  const cms = usePublicCms();
  const navItems = cms?.navbar.items
    ? cms.navbar.items.filter((item) => item.visible)
    : NAV_ITEMS;
  const dropdownGroups = cms?.navbar.servicesDropdownGroups ?? SERVICES_DROPDOWN_GROUPS;
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<{ href: string; seed: number } | null>(
    null,
  );
  const [hoverTick, setHoverTick] = useState(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 110);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
    setHoveredNav(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, servicesOpen]);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}
      data-testid="site-navbar"
    >
      <div className={styles.headerBackdrop} aria-hidden="true">
<<<<<<< HEAD
        <HomeIqaSectionBackdrop variant="waveA" priority testId="navbar-iqa-backdrop" />
=======
        <HomeIqaSectionBackdrop
          variant="waveA"
          priority
          testId="navbar-iqa-backdrop"
        />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
      </div>
      <div className={styles.inner}>
        <div
          className={dockLogoOnIntro ? styles.brandDockHidden : styles.brandDockVisible}
          data-testid="navbar-brand-slot"
        >
          <BrandLogo />
        </div>

        <div className={styles.desktopRight}>
          <nav aria-label="Primary Navigation">
            <ul className={styles.navList}>
<<<<<<< HEAD
              {navItems.map((item) => {
=======
              {NAV_ITEMS.map((item) => {
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                const isHovered = hoveredNav?.href === item.href;
                const isServicesItem = item.href === '/services';

                return (
                  <li
                    key={item.href}
                    className={`${styles.navItem} ${
                      isServicesItem ? styles.navItemWithDropdown : ''
                    }`}
                    onMouseEnter={isServicesItem ? openServicesMenu : undefined}
                    onMouseLeave={isServicesItem ? scheduleCloseServicesMenu : undefined}
                    onFocus={isServicesItem ? openServicesMenu : undefined}
                    onBlur={
                      isServicesItem
                        ? (event) => {
                            if (
                              !event.currentTarget.contains(
                                event.relatedTarget as Node | null,
                              )
                            ) {
                              setServicesOpen(false);
                            }
                          }
                        : undefined
                    }
                  >
                    <Link
                      href={item.href}
                      prefetch
                      aria-label={item.label}
                      aria-current={isActive ? 'page' : undefined}
                      aria-expanded={isServicesItem ? servicesOpen : undefined}
                      aria-haspopup={isServicesItem ? 'true' : undefined}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                      onMouseEnter={() => {
                        const nextSeed = hoverTick + 1;
                        setHoverTick(nextSeed);
                        setHoveredNav({ href: item.href, seed: nextSeed });
                      }}
                      onMouseLeave={() => {
                        setHoveredNav((prev) => (prev?.href === item.href ? null : prev));
                      }}
                      onClick={() => {
                        setHoveredNav(null);
                        setServicesOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      <RandomLetterSwap
                        label={item.label}
                        active={isHovered}
                        seed={isHovered ? hoveredNav?.seed : hoverTick}
                        staggerDuration={0.025}
                        transition={{ duration: 0.6, type: 'spring' }}
                      />
                      {isServicesItem ? (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className={`${styles.navChevron} ${
                            servicesOpen ? styles.navChevronOpen : ''
                          }`}
                        >
                          <path
                            d="M6 9L12 15L18 9"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </Link>

                    {isServicesItem && servicesOpen ? (
                      <div
                        className={styles.dropdownPanel}
                        data-testid="services-dropdown-menu"
                        role="region"
                        aria-label="Services Menu"
                        onMouseEnter={openServicesMenu}
                        onMouseLeave={scheduleCloseServicesMenu}
                      >
                        <div className={styles.dropdownGrid}>
<<<<<<< HEAD
                          {dropdownGroups.map((group) => (
=======
                          {SERVICES_DROPDOWN_GROUPS.map((group) => (
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                            <div
                              key={group.id}
                              className={styles.dropdownGroup}
                              data-testid={`services-dropdown-group-${group.id}`}
                            >
                              <p className={styles.dropdownGroupTitle}>{group.title}</p>
                              <ul className={styles.dropdownList}>
                                {group.items.map((subItem) => (
                                  <li key={subItem.label}>
                                    <Link
                                      href={subItem.href}
                                      className={styles.dropdownItemLink}
                                      onClick={() => {
                                        setServicesOpen(false);
                                        setHoveredNav(null);
                                      }}
                                    >
                                      <span className={styles.dropdownItemTitle}>
                                        {subItem.label}
                                      </span>
                                      <span className={styles.dropdownItemSubtitle}>
                                        {subItem.subtitle}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          aria-expanded={mobileOpen}
          aria-controls="df-mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path
                d="M6 6L18 18M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen ? (
        <div id="df-mobile-nav" className={styles.mobileMenu}>
          <nav aria-label="Mobile Navigation">
            <ul className={styles.mobileNavList}>
<<<<<<< HEAD
              {navItems.map((item) => {
=======
              {NAV_ITEMS.map((item) => {
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                const isServicesItem = item.href === '/services';

                return (
                  <li key={item.href}>
                    <div className={styles.mobileItemRow}>
                      <Link
                        href={item.href}
                        prefetch
                        aria-current={isActive ? 'page' : undefined}
                        className={`${styles.mobileNavLink} ${
                          isActive ? styles.mobileNavLinkActive : ''
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                      {isServicesItem ? (
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle Services sub-menu"
                          className={styles.mobileSubToggle}
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                        >
                          {mobileServicesOpen ? '−' : '+'}
                        </button>
                      ) : null}
                    </div>

                    {isServicesItem && mobileServicesOpen ? (
                      <div className={styles.mobileServicesPanel}>
<<<<<<< HEAD
                        {dropdownGroups.map((group) => (
=======
                        {SERVICES_DROPDOWN_GROUPS.map((group) => (
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
                          <div key={group.id} className={styles.mobileGroup}>
                            <p className={styles.mobileGroupTitle}>{group.title}</p>
                            <ul className={styles.mobileGroupList}>
                              {group.items.map((subItem) => (
                                <li key={subItem.label}>
                                  <Link
                                    href={subItem.href}
                                    className={styles.mobileGroupLink}
                                    onClick={() => {
                                      setMobileServicesOpen(false);
                                      setMobileOpen(false);
                                    }}
                                  >
                                    {subItem.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
