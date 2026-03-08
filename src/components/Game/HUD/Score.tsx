import React from 'react';
import { useGameStore } from '../../../store/gameStore';

export const Score: React.FC = () => {
  const { score, wave } = useGameStore();

  return (
    <div style={styles.container}>
      <div style={styles.scoreBox}>
        <div style={styles.label}>Score</div>
        <div style={styles.value}>{score}</div>
      </div>
      <div style={styles.waveBox}>
        <div style={styles.label}>Wave</div>
        <div style={styles.value}>{wave}</div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    gap: '16px'
  },
  box: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    borderRadius: '8px',
    border: '2px solid #4a4a8a',
    minWidth: '100px'
  },
  scoreBox: {
    ...{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '12px',
      backgroundColor: 'rgba(26, 26, 46, 0.9)',
      borderRadius: '8px',
      border: '2px solid #4a4a8a',
      minWidth: '100px'
    }
  },
  waveBox: {
    ...{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '12px',
      backgroundColor: 'rgba(26, 26, 46, 0.9)',
      borderRadius: '8px',
      border: '2px solid #4a4a8a',
      minWidth: '80px'
    }
  },
  label: {
    color: '#a0a0c0',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  value: {
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold'
  }
};
