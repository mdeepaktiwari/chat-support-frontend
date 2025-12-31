# AI Support Chat - Frontend

React-based chat widget for AI-powered customer support.

## Architecture Overview

**Component Structure:**

```
App.tsx → ChatWidget.tsx → API Service
```

- **ChatWidget.tsx**: Main chat UI component with state management
- **api.ts**: HTTP client for backend communication
- **React State**: Manages messages, sessions, loading states

**Key Features:**

- Auto-scroll to latest messages
- Typing indicators
- Error handling with user-friendly messages
- Mobile-responsive design
- Minimize/maximize functionality

## Prerequisites

- Node.js 18+
- Backend API running (see backend README)

## Local Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

Create `.env` file in frontend root:

```bash
REACT_APP_API_URL=http://localhost:8000
```

**Note:** Make sure backend is running on port 8000.

### 3. Start Development Server

```bash
npm start
```

Frontend runs at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── ChatWidget.tsx      # Main chat UI component
│   ├── services/
│   │   └── message.ts          # Backend API integration
│   ├── App.tsx                 # Root component
│   ├── App.css                 # Global styles
│   └── index.tsx               # Entry point
├── public/
├── .env
└── package.json
```

## How It Works

**Flow:**

1. User types message in chat widget
2. Frontend sends POST request to `/api/chat/message`
3. Backend processes with LLM and returns response
4. Frontend displays response and updates UI
5. Session ID persisted for context in follow-up messages

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

```

## Production Build

```bash
npm run build
```

Creates optimized production build in `build/` folder. Deploy to:

- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **Static hosting**: Upload `build/` folder

**Update .env for production:**

```bash
REACT_APP_API_URL=https://your-backend-api.com/api
``
```
