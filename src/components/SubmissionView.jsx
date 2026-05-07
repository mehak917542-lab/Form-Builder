import React from 'react';
import styles from './SubmissionView.module.css';

function QuestionResult({ question, number }) {
  const typeLabel = question.type === 'tf' ? 'True / False' : 'Short Answer';
  const answerLabel =
    question.tfAnswer === 'true'
      ? '✓ True'
      : question.tfAnswer === 'false'
      ? '✗ False'
      : null;

  return (
    <div className={styles.item}>
      <div className={styles.itemHeader}>
        <span className={styles.num}>{number}</span>
        <div className={styles.meta}>
          <span className={styles.typeTag}>{typeLabel}</span>
          {answerLabel && (
            <span
              className={`${styles.answerTag} ${
                question.tfAnswer === 'true' ? styles.answerTrue : styles.answerFalse
              }`}
            >
              {answerLabel}
            </span>
          )}
        </div>
      </div>
      <p className={styles.questionText}>
        {question.text || <em className={styles.empty}>No question text entered</em>}
      </p>
      {question.children.length > 0 && (
        <div className={styles.children}>
          {question.children.map((child, i) => (
            <QuestionResult
              key={child.id}
              question={child}
              number={`${number}.${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SubmissionView({ questions, onClose }) {
  const totalCount = (qs) =>
    qs.reduce((acc, q) => acc + 1 + totalCount(q.children), 0);

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2 className={styles.title}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: '-3px', marginRight: '8px'}}>
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            Submission Review
          </h2>
          <p className={styles.subtitle}>
            {questions.length} parent question{questions.length !== 1 ? 's' : ''} ·{' '}
            {totalCount(questions)} total
          </p>
        </div>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close review">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div className={styles.body}>
        {questions.map((q, i) => (
          <QuestionResult key={q.id} question={q} number={`Q${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

export default SubmissionView;
