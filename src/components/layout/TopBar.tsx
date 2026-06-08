'use client';

import { useEffect, useState } from 'react';
import styles from './TopBar.module.css';

export default function TopBar() {
  const [currentTime, setCurrentTime] = useState('');
  const [notifications] = useState(3);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search applications, customers, investigations..."
            className={styles.searchInput}
          />
          <kbd className={styles.shortcut}>⌘K</kbd>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.agentStatus}>
          <span className={styles.agentDot} />
          <span className={styles.agentLabel}>6 Agents Active</span>
        </div>

        <div className={styles.divider} />

        <span className={styles.time}>{currentTime}</span>

        <div className={styles.divider} />

        <button className={styles.iconBtn} title="Notifications">
          <span>🔔</span>
          {notifications > 0 && (
            <span className={styles.notifBadge}>{notifications}</span>
          )}
        </button>

        <div className={styles.userAvatar}>
          <span className={styles.avatarText}>OP</span>
        </div>
      </div>
    </header>
  );
}
