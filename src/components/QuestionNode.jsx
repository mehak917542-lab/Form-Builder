import React from 'react';
import { createQuestion } from '../utils';
import styles from './QuestionNode.module.css';

function QuestionNode({ question, number, depth, onChange, onDelete }) {
  const isRoot = depth === 0;
  const isTF = question.type === 'tf';
  const showAddChild = isTF && question.tfAnswer === 'true';

  const update = (field, value) => onChange({ ...question, [field]: value });

  const handleTypeChange = (e) => {
    const newType = e.target.value;
    onChange({ ...question, type: newType, tfAnswer: null, children: [] });
  };

  const handleTFAnswer = (val) => {
    const next = question.tfAnswer === val ? null : val;
    // If switching away from true, drop children
    onChange({
      ...question,
      tfAnswer: next,
      children: next === 'true' ? question.children : [],
    });
  };

  const addChild = () =>
    onChange({ ...question, children: [...question.children, createQuestion()] });

  const updateChild = (id, updated) =>
    onChange({
      ...question,
      children: question.children.map((c) => (c.id === id ? updated : c)),
    });

  const deleteChild = (id) =>
    onChange({
      ...question,
      children: question.children.filter((c) => c.id !== id),
    });

  return (
    <div
      className={`${styles.card} ${isRoot ? styles.root : styles.child}`}
      style={{ '--depth': depth }}
    >
      {/* Header row */}
      <div className={styles.header}>
        <span className={styles.number}>{number}</span>

        <input
          className={styles.textInput}
          type="text"
          placeholder="Type your question..."
          value={question.text}
          onChange={(e) => update('text', e.target.value)}
          aria-label={`Question ${number} text`}
        />

        <select
          className={styles.select}
          value={question.type}
          onChange={handleTypeChange}
          aria-label={`Question ${number} type`}
        >
          <option value="short">Short Answer</option>
          <option value="tf">True / False</option>
        </select>

        <button
          className={styles.deleteBtn}
          onClick={onDelete}
          title={`Delete ${number}`}
          aria-label={`Delete question ${number}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
      </div>

      {/* True/False answer selector */}
      {isTF && (
        <div className={styles.tfRow}>
          <span className={styles.tfLabel}>Answer:</span>
          <button
            className={`${styles.tfBtn} ${question.tfAnswer === 'true' ? styles.tfTrue : ''}`}
            onClick={() => handleTFAnswer('true')}
          >
            ✓ True
          </button>
          <button
            className={`${styles.tfBtn} ${question.tfAnswer === 'false' ? styles.tfFalse : ''}`}
            onClick={() => handleTFAnswer('false')}
          >
            ✗ False
          </button>
        </div>
      )}

      {/* Children */}
      {question.children.length > 0 && (
        <div className={styles.children}>
          {question.children.map((child, i) => (
            <QuestionNode
              key={child.id}
              question={child}
              number={`${number}.${i + 1}`}
              depth={depth + 1}
              onChange={(updated) => updateChild(child.id, updated)}
              onDelete={() => deleteChild(child.id)}
            />
          ))}
        </div>
      )}

      {/* Add child button */}
      {showAddChild && (
        <button className={styles.addChildBtn} onClick={addChild}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add sub-question to {number}
        </button>
      )}
    </div>
  );
}

export default QuestionNode;
