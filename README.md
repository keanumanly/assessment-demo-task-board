# Assessment Demo Task Board App

A Demo App Bioler Plate

## Project Structure

```
assessment-demo-task-board/
├── src/
│   ├── app/
│   │   └── globals.css
│   │   └── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├───└── board/
│   │   │   └── BoardColumn.tsx
│   │   │   └── KanbanBoard.tsx
│   │   │   └── TaskCard.tsx
│   │   │   └── TaskModal.tsx
│   ├───└── layout/
│   │   │   └── BoardLayout.tsx
│   └── lib/
│   │   ├── MuiRegistry.tsx
│   │   ├── seed.ts
│   │   ├── theme.ts
│   ├── store/
│   │   ├── boardStore.ts
│   ├── types/
│   │   ├── index.ts
│   ├── utils/
│   │   ├── index.ts
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
├── eslint.clonfiog.mjs
├── next-env.d.ts
├── next-config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Quick Start

Instruction of install packages:
```bash
# creating next.js app 
npx create-next-app@latest task-board-app

# add npm packages dependencies
npm install framer-motion 
npm install clsx tailwind-merge
npm install tailwindcss @tailwindcss/postcss @tailwindcss/cli
npm install lucide-react 
npm install zustand
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
npm install uuid
npm install date-fns
npm install @dnd-kit/core
npm install @dnd-kit/sortable
npm install @dnd-kit/utilities

# add npm packages devDependencies
npm install -D tailwindcss@latest postcss autoprefixer
npm install -D @types/uuid
npm install -D jest
npm install -D jest-environment-jsdom
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
npm install -D @ts-jest
npm install -D @types/jest

```
