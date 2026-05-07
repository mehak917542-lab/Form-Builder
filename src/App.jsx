import React, { useState, useEffect, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import QuestionNode from './components/QuestionNode';
import SubmissionView from './components/SubmissionView';
import {
  createQuestion,
  saveToStorage,
  loadFromStorage,
  clearStorage,
  updateQuestionById,
  deleteQuestionById,
} from './utils';
import styles from './App.module.css';

function App() {
  const [questions, setQuestions] = useState(() => loadFromStorage() || []);
  const [submitted, setSubmitted] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  // Auto-save whenever questions change
  useEffect(() => {
    saveToStorage(questions);
    setSavedAt(new Date());
  }, [questions]);

  const addQuestion = () => {
    setQuestions((prev) => [...prev, createQuestion()]);
    setSubmitted(false);
  };

  const updateQuestion = useCallback((id, updated) => {
    setQuestions((prev) => updateQuestionById(prev, id, () => updated));
  }, []);

  const deleteQuestion = useCallback((id) => {
    setQuestions((prev) => deleteQuestionById(prev, id));
    setSubmitted(false);
  }, []);

  const handleClearAll = () => {
    if (window.confirm('Clear all questions? This cannot be undone.')) {
      setQuestions([]);
      clearStorage();
      setSubmitted(false);
    }
  };

  const handleSubmit = () => setSubmitted(true);

  // Drag-and-drop reorder (parent questions only)
  const onDragEnd = (result) => {
    if (!result.destination) return;
    const src = result.source.index;
    const dst = result.destination.index;
    if (src === dst) return;
    const list = Array.from(questions);
    const [moved] = list.splice(src, 1);
    list.splice(dst, 0, moved);
    setQuestions(list);
  };

  const formatTime = (d) =>
    d
      ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : null;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Dynamic Form Builder</h1>
            <p className={styles.subtitle}>
              Build nested question trees. Select <strong>True / False</strong> and answer{' '}
              <strong>True</strong> to reveal sub-questions. Drag to reorder.
            </p>
          </div>
          {questions.length > 0 && savedAt && (
            <span className={styles.savedBadge}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
              </svg>
              Saved {formatTime(savedAt)}
            </span>
          )}
        </header>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <button className={styles.btnPrimary} onClick={addQuestion}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Question
          </button>

          {questions.length > 0 && (
            <>
              <button className={styles.btnSuccess} onClick={handleSubmit}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 11 12 14 22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
                Submit Form
              </button>
              <button className={styles.btnDanger} onClick={handleClearAll}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                </svg>
                Clear All
              </button>
            </>
          )}

          {questions.length > 0 && (
            <span className={styles.countBadge}>
              {questions.length} parent question{questions.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Empty state */}
        {questions.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <p className={styles.emptyTitle}>No questions yet</p>
            <p className={styles.emptyText}>Click "Add Question" to get started</p>
          </div>
        )}

        {/* Drag-and-drop question list */}
        {questions.length > 0 && (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="questions">
              {(provided, snapshot) => (
                <div
                  className={`${styles.list} ${snapshot.isDraggingOver ? styles.listDragging : ''}`}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  {questions.map((q, i) => (
                    <Draggable key={q.id} draggableId={q.id} index={i}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`${styles.draggable} ${snapshot.isDragging ? styles.dragging : ''}`}
                        >
                          {/* Drag handle */}
                          <div
                            className={styles.dragHandle}
                            {...provided.dragHandleProps}
                            title="Drag to reorder"
                            aria-label="Drag handle"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <circle cx="9" cy="5" r="1" fill="currentColor"/>
                              <circle cx="9" cy="12" r="1" fill="currentColor"/>
                              <circle cx="9" cy="19" r="1" fill="currentColor"/>
                              <circle cx="15" cy="5" r="1" fill="currentColor"/>
                              <circle cx="15" cy="12" r="1" fill="currentColor"/>
                              <circle cx="15" cy="19" r="1" fill="currentColor"/>
                            </svg>
                          </div>

                          <div className={styles.questionWrap}>
                            <QuestionNode
                              question={q}
                              number={`Q${i + 1}`}
                              depth={0}
                              onChange={(updated) => updateQuestion(q.id, updated)}
                              onDelete={() => deleteQuestion(q.id)}
                            />
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}

        {/* Submission view */}
        {submitted && questions.length > 0 && (
          <SubmissionView questions={questions} onClose={() => setSubmitted(false)} />
        )}
      </div>
    </div>
  );
}

export default App;
