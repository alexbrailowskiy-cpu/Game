import React from 'react';
import { useGameStore } from '../../../store/gameStore';

export const SpellCombination: React.FC = () => {
  const { spellCombination } = useGameStore();

  return (
    <div style={styles.container}>
      <div style={styles.label}>Spell Combination</div>
      <div style={styles.slots}>
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            style={{
              ...styles.slot,
              backgroundColor: spellCombination[index] ? getSlotColor(spellCombination[index]) : '#2a2a4e',
              borderColor: spellCombination[index] ? getSlotColor(spellCombination[index]) : '#4a4a8a'
            }}
          >
            {spellCombination[index] || '-'}
          </div>
        ))}
      </div>
      <div style={styles.hint}>
        Press 1-4 to add aspects, Left Click to cast
      </div>
    </div>
  );
};

function getSlotColor(number: number): string {
  switch (number) {
    case 1: return '#ff6b6b';
    case 2: return '#4ecdc4';
    case 3: return '#4da6ff';
    case 4: return '#f0e68c';
    default: return '#2a2a4e';
  }
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    borderRadius: '8px',
    border: '2px solid #4a4a8a'
  },
  label: {
    color: '#a0a0c0',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  slots: {
    display: 'flex',
    gap: '8px'
  },
  slot: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    border: '2px solid',
    color: '#fff',
    fontSize: '20px',
    fontWeight: 'bold',
    transition: 'all 0.1s ease'
  },
  hint: {
    color: '#6a6a8a',
    fontSize: '10px',
    textAlign: 'center'
  }
};
