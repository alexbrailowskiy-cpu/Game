import React from 'react';
import { useGameStore } from '../../../store/gameStore';

export const GameOver: React.FC = () => {
  const { score, setGameState } = useGameStore();

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <h1 style={styles.title}>Game Over</h1>
        <div style={styles.score}>Final Score: {score}</div>
        <button style={styles.button} onClick={() => setGameState('menu')}>
          Return to Menu
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  container: {
    backgroundColor: '#1a1a2e',
    padding: '40px',
    borderRadius: '16px',
    border: '3px solid #4a4a8a',
    textAlign: 'center',
    minWidth: '300px'
  },
  title: {
    color: '#ef4444',
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '20px',
    textShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
  },
  score: {
    color: '#fff',
    fontSize: '24px',
    marginBottom: '30px'
  },
  button: {
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    padding: '12px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
  }
};
