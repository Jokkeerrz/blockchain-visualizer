import React from 'react';
import { Block } from '../blockchain';
import './BlockCard.css';

interface BlockCardProps {
  block: Block;
  isLinkedToPrevious: boolean;
  canTamper: boolean;
  onEdit: (index: number, newData: string) => void;
  blockIndex: number;
  isValid: boolean;
}

export const BlockCard: React.FC<BlockCardProps> = ({
  block,
  isLinkedToPrevious,
  canTamper,
  onEdit,
  blockIndex,
  isValid
}) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedData, setEditedData] = React.useState(block.data);

  const handleSave = () => {
    onEdit(blockIndex, editedData);
    setIsEditing(false);
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className={`block-card ${!isValid && blockIndex > 0 ? 'invalid' : ''} ${!isLinkedToPrevious && blockIndex > 0 ? 'broken-link' : ''}`}>
      <div className="block-header">
        <h3>Block #{block.index}</h3>
        <span className="timestamp">{formatTimestamp(block.timestamp)}</span>
      </div>

      <div className="block-body">
        <div className="block-field">
          <label>Data:</label>
          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                value={editedData}
                onChange={(e) => setEditedData(e.target.value)}
                autoFocus
              />
              <button onClick={handleSave} className="btn-save">Save</button>
              <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
            </div>
          ) : (
            <div className="data-display">
              <span>{block.data}</span>
              {canTamper && blockIndex > 0 && (
                <button onClick={() => setIsEditing(true)} className="btn-edit">Edit</button>
              )}
            </div>
          )}
        </div>

        <div className="block-field">
          <label>Previous Hash:</label>
          <code className="hash-value">{block.getTruncatedPreviousHash()}</code>
        </div>

        <div className="block-field">
          <label>Nonce:</label>
          <code className="nonce-value">{block.nonce}</code>
        </div>

        <div className="block-field">
          <label>Hash:</label>
          <code className="hash-value">{block.getTruncatedHash()}</code>
        </div>
      </div>

      {blockIndex < 3 && (
        <div className={`link-indicator ${isLinkedToPrevious ? 'valid' : 'broken'}`}>
          {isLinkedToPrevious ? '✓ Linked' : '✗ Broken Link'}
        </div>
      )}
    </div>
  );
};
