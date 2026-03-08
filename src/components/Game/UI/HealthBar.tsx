import React from 'react';
import { useGameStore } from '../../../store/gameStore';

export const HealthBar: React.FC = () => {
  const { player } = useGameStore();
  const healthPercent = (player.health / player.maxHealth) * 100;

  return (
    <div style={styles.container}>
      <div style={styles.label}>Health</div>
      <div style={styles.barContainer}>
        <div
          style={{
            ...styles.bar,
            width: `${healthPercent}%`,
            backgroundColor: healthPercent > 50 ? '#4ade80' : healthPercent > 25 ? '#facc15' : '#ef4444'
          }}
        />
      </div>
      <div style={styles.text}>{player.health} / {player.maxHealth}</div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '12px',
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    borderRadius: '8px',
    border: '2px solid #4a4a8a',
    minWidth: '150px'
  },
  label: {
    color: '#a0a0c0',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  barContainer: {
    width: '100%',
    height: '20px',
    backgroundColor: '#2a2a4e',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  bar: {
    height: '100%',
    transition: 'width 0.2s ease, background-color 0.2s ease'
  },
  text: {
    color: '#fff',
    fontSize: '14px',
    fontWeight: 'bold',
    textAlign: 'center'
  }
};
