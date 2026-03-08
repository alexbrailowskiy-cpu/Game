import React from 'react';

export const Controls: React.FC = () => {
  return (
    <div style={styles.container}>
      <div style={styles.title}>Controls</div>
      <div style={styles.grid}>
        <div style={styles.keyGroup}>
          <div style={styles.keys}>
            <span style={styles.key}>W</span>
            <span style={styles.key}>A</span>
            <span style={styles.key}>S</span>
            <span style={styles.key}>D</span>
          </div>
          <span style={styles.label}>Move</span>
        </div>
        <div style={styles.keyGroup}>
          <div style={styles.keys}>
            <span style={styles.keySmall}>1</span>
            <span style={styles.keySmall}>2</span>
            <span style={styles.keySmall}>3</span>
            <span style={styles.keySmall}>4</span>
          </div>
          <span style={styles.label}>Add Aspect</span>
        </div>
        <div style={styles.keyGroup}>
          <div style={styles.keys}>
            <span style={styles.keyWide}>LMB</span>
          </div>
          <span style={styles.label}>Cast Spell</span>
        </div>
        <div style={styles.keyGroup}>
          <div style={styles.keys}>
            <span style={styles.keySmall}>R</span>
          </div>
          <span style={styles.label}>Reset Combo</span>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '12px',
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    borderRadius: '8px',
    border: '2px solid #4a4a8a'
  },
  title: {
    color: '#a0a0c0',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: '8px',
    textAlign: 'center'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '8px'
  },
  keyGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px'
  },
  keys: {
    display: 'flex',
    gap: '4px'
  },
  key: {
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4a4a8a',
    color: '#fff',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  keySmall: {
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4a4a8a',
    color: '#fff',
    borderRadius: '4px',
    fontSize: '10px',
    fontWeight: 'bold'
  },
  keyWide: {
    padding: '4px 8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4a4a8a',
    color: '#fff',
    borderRadius: '4px',
    fontSize: '10px',
    fontWeight: 'bold'
  },
  label: {
    color: '#6a6a8a',
    fontSize: '10px'
  }
};
