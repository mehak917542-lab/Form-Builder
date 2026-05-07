# Dynamic Form Builder

A React app for building nested question forms with drag-and-drop reordering and local storage persistence.
<img width="1906" height="954" alt="image" src="https://github.com/user-attachments/assets/1ee3b797-a9e4-4bcf-ae39-47f98d07ab62" />

## Features

- **Add parent questions** dynamically
- **Question types**: Short Answer or True / False
- **Nested sub-questions**: True/False questions answered "True" reveal an option to add child questions — recursively to any depth
- **Auto-numbering**: hierarchical format — Q1, Q1.1, Q1.1.1, Q2, etc.
- **Delete**: remove any question (and all its children) with one click
- **Drag-and-drop reordering** of parent questions (using `@hello-pangea/dnd`)
- **Local storage persistence**: form state is auto-saved and restored on reload
- **Submission review**: displays all questions in a hierarchical view on submit

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Install & Run

```bash
# 1. Clone or download the repo
cd dynamic-form-builder

# 2. Install dependencies
npm install

# 3. Start dev server
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
```

Output is in the `build/` folder — ready to serve statically.

## Project Structure

```
src/
├── App.jsx                        # Root component, drag-and-drop, toolbar
├── App.module.css                 # App-level styles
├── index.js                       # React entry point
├── index.css                      # Global CSS variables & resets
├── utils.js                       # uid(), createQuestion(), storage helpers, tree utils
└── components/
    ├── QuestionNode.jsx            # Recursive question component
    ├── QuestionNode.module.css
    ├── SubmissionView.jsx          # Hierarchical result panel
    └── SubmissionView.module.css
```

## How Nesting Works

1. Add a question and set its type to **True / False**
2. Click the **True** button to set the answer
3. An **Add sub-question** button appears — click it to add a child
4. Child questions support the same types and can have their own children

## Local Storage

State is stored under the key `dynamic_form_builder_v1`. To clear it, click **Clear All** in the app or run `localStorage.removeItem('dynamic_form_builder_v1')` in the browser console.
