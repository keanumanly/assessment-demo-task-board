# Assessment Demo Task Board App

A Demo App Bioler Plate

## Features
- **React** (Caching Data)
- **Next.JS** (Caching Data)
- 🔐 **TypeScript** (register + login)
- 📦 **Items CRUD** (protected endpoints)
- 👤 **User Profile** management
- 🔍 **PostgreSQL** database
- 📄 **Swagger UI** auto-docs (`/docs`)
- ⚡ **Async** SQLAlchemy 

## Project Structure

```
assessment-demo-task-board-api/
├── app/
│   ├── configs/
│   │   ├── __init__.py
│   │   └── config.py
│   │   └── dependencies.py
│   │   └── security.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── models.py
│   └── routes/
│   │   ├── __init__.py
│   │   ├── assignees.py
│   │   ├── auth.py
│   │   ├── labels.py
│   │   └── tasks.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── assignee.py
│   │   ├── auth.py
│   │   ├── label.py
│   │   ├── task.py
│   │   └── task_relations.py
│   ├── utils/
│   │   ├── __init__.py
│   │   └── auth.py
│   │   └── custom_api.py
│   │   └── taskboard_handler.py
│   ├── __init__.py
│   ├── main.py
│   ├── database.py
├── .env
├── requirements.txt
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
