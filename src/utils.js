export const uid = () => Math.random().toString(36).slice(2, 9);

export const createQuestion = () => ({
  id: uid(),
  text: '',
  type: 'short', // 'short' | 'tf'
  tfAnswer: null, // null | 'true' | 'false'
  children: [],
});

export const STORAGE_KEY = 'dynamic_form_builder_v1';

export const saveToStorage = (questions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    return true;
  } catch {
    return false;
  }
};

export const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
};

// Deep update a question anywhere in the tree by id
export const updateQuestionById = (questions, id, updater) =>
  questions.map((q) => {
    if (q.id === id) return updater(q);
    if (q.children.length > 0)
      return { ...q, children: updateQuestionById(q.children, id, updater) };
    return q;
  });

// Deep delete a question anywhere in the tree by id
export const deleteQuestionById = (questions, id) =>
  questions
    .filter((q) => q.id !== id)
    .map((q) => ({
      ...q,
      children: deleteQuestionById(q.children, id),
    }));
