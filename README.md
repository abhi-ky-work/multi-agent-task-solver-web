# Multi-Agent Task Solver - Frontend

This is the Next.js frontend for the Multi-Agent Task Solver system.

See the main [README.md](../README.md) in the project root for complete documentation.

## Quick Start

```bash
# Install dependencies
npm install

# Create environment file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **Zustand** - State management
- **Framer Motion** - Animations
- **Recharts** - Data visualization

## Project Structure

```
src/
├── app/
│   ├── page.tsx        # Main page
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── components/
│   ├── TaskInput.tsx   # Input form
│   ├── AgentCard.tsx   # Agent status card
│   ├── AgentTimeline.tsx # Timeline view
│   ├── ChartDisplay.tsx  # Chart component
│   └── ResultsPanel.tsx  # Results display
├── hooks/
│   └── useSSE.ts       # SSE client hook
└── lib/
    ├── store.ts        # Zustand store
    └── types.ts        # TypeScript types
```
