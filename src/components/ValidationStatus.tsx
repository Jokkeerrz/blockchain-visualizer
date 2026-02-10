import React from 'react';
import './ValidationStatus.css';

interface ValidationStatusProps {
  isValid: boolean;
  blockCount: number;
}

export const ValidationStatus: React.FC<ValidationStatusProps> = ({ isValid, blockCount }) => {
  return (
    <div className={`validation-status ${isValid ? 'valid' : 'invalid'}`}>
      <div className="status-icon">
        {isValid ? '✓' : '✗'}
      </div>
      <div className="status-text">
        <h2>{isValid ? 'Chain Valid' : 'Chain Invalid'}</h2>
        <p>{blockCount} blocks in chain</p>
      </div>
      <div className="status-indicator">
        {isValid ? (
          <span className="pulse pulse-green"></span>
        ) : (
          <span className="pulse pulse-red"></span>
        )}
      </div>
    </div>
  );
};
