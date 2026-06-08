'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/', icon: '📊' },
  { label: 'Credit Pipeline', href: '/credit', icon: '💳' },
  { label: 'KYC / AML', href: '/kyc', icon: '🔍' },
  { label: 'Agent Monitor', href: '/monitor', icon: '🤖' },
  { label: 'Architecture', href: '/architecture', icon: '🏗️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <span className={styles.logoGlyph}>C</span>
        </div>
        {!collapsed && (
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>CubeMatch</span>
            <span className={styles.logoSub}>Agentic Platform</span>
          </div>
        )}
      </div>

      <nav className={styles.nav}>
        <div className={styles.navSection}>
          {!collapsed && <span className={styles.navLabel}>Main Menu</span>}
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <span className={styles.navText}>{item.label}</span>}
              {!collapsed && item.badge && (
                <span className={styles.navBadge}>{item.badge}</span>
              )}
              {isActive(item.href) && <div className={styles.activeIndicator} />}
            </Link>
          ))}
        </div>

        <div className={styles.navSection}>
          {!collapsed && <span className={styles.navLabel}>System</span>}
          <Link
            href="/architecture"
            className={`${styles.navItem} ${isActive('/architecture') ? styles.active : ''}`}
          >
            <span className={styles.navIcon}>⚙️</span>
            {!collapsed && <span className={styles.navText}>Settings</span>}
          </Link>
        </div>
      </nav>

      <button
        className={styles.collapseBtn}
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <span className={styles.collapseIcon}>{collapsed ? '»' : '«'}</span>
      </button>

      <div className={styles.sidebarFooter}>
        {!collapsed && (
          <div className={styles.layerStatus}>
            <span className={styles.layerStatusLabel}>10 Layers Active</span>
            <div className={styles.layerDots}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className={styles.layerDot} style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
