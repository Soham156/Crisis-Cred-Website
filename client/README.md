# Crisis Cred - Frontend Client

React-based frontend application for the Crisis Cred AI-powered misinformation verification platform.

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: Shadcn/ui with Radix UI
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or bun package manager

## 🚀 Getting Started

### Installation

1. Install dependencies:

```bash
npm install
# or
bun install
```

2. Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:3000/api
```

### Development

Start the development server:

```bash
npm run dev
# or
bun dev
```

The application will be available at `http://localhost:8080` or `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
# or
bun run build
```

Build for development (with source maps):

```bash
npm run build:dev
```

### Preview

Preview the production build:

```bash
npm run preview
```

### Lint

Run ESLint:

```bash
npm run lint
```

## 📁 Project Structure

```
client/
├── public/                    # Static assets
│   └── robots.txt
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── AnimatedCounter.tsx
│   │   ├── DashboardLayout.tsx
│   │   ├── FactCheckCard.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── ImpactNumbers.tsx
│   │   ├── ReasoningTrace.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── Testimonials.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   ├── pages/               # Page components
│   │   ├── About.tsx
│   │   ├── Advisories.tsx
│   │   ├── Analytics.tsx
│   │   ├── Authorities.tsx
│   │   ├── BatchUpload.tsx
│   │   ├── Dashboard.tsx
│   │   ├── History.tsx
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── NotFound.tsx
│   │   ├── Reports.tsx
│   │   ├── SignUp.tsx
│   │   ├── Trends.tsx
│   │   └── VerifyClaim.tsx
│   ├── services/            # API services
│   │   └── factCheckApi.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/                 # Utilities
│   │   └── utils.ts
│   ├── App.tsx              # Main App component
│   ├── main.tsx             # Entry point
│   ├── App.css              # Global styles
│   └── index.css            # Tailwind imports
├── components.json          # Shadcn UI configuration
├── tailwind.config.ts       # Tailwind configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── eslint.config.js         # ESLint configuration
├── postcss.config.js        # PostCSS configuration
└── vercel.json              # Vercel deployment config
```

## 🎨 Key Features

### Pages

- **Home**: Landing page with features and statistics
- **Verify Claim**: Submit claims for verification
- **Dashboard**: User dashboard with verification history
- **Analytics**: Platform statistics and insights
- **Trends**: Misinformation trends and patterns
- **Batch Upload**: Upload multiple claims at once
- **Reports**: Submit and manage reports
- **History**: View verification history
- **Authorities**: Tools for fact-checkers
- **Advisories**: Public advisories and alerts
- **About**: About the platform
- **Login/SignUp**: Authentication pages

### Components

- **Shadcn/ui Components**: Full suite of accessible UI components
- **Theme Support**: Light/dark mode toggle
- **Animations**: Smooth animations with Framer Motion
- **Responsive Design**: Mobile-first responsive layout
- **Custom Hooks**: Reusable logic with custom hooks

## 🔌 API Integration

The client communicates with the backend API through the `factCheckApi` service. Configure the API URL in the `.env` file:

```typescript
// src/services/factCheckApi.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const factCheckApi = {
  // API methods
};
```

## 🎨 Styling

### TailwindCSS

The project uses TailwindCSS for styling with a custom configuration in `tailwind.config.ts`.

### CSS Variables

Theme colors and styles are defined using CSS variables in `index.css`:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    /* ... */
  }
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy:

```bash
vercel --prod
```

The `vercel.json` file is already configured for optimal deployment.

### Other Platforms

Build the production bundle:

```bash
npm run build
```

Deploy the `dist/` folder to your hosting platform of choice.

## 🔧 Configuration Files

### Vite Configuration (`vite.config.ts`)

- Path aliases (`@/`)
- Server configuration
- Build optimization

### TypeScript Configuration

- `tsconfig.json`: Base TypeScript config
- `tsconfig.app.json`: App-specific config
- `tsconfig.node.json`: Node-specific config

### ESLint Configuration (`eslint.config.js`)

- TypeScript rules
- React rules
- Code quality standards

## 📦 Adding UI Components

Add Shadcn UI components using the CLI:

```bash
npx shadcn-ui@latest add [component-name]
```

Example:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
```

## 🎯 Environment Variables

| Variable       | Description     | Default                     |
| -------------- | --------------- | --------------------------- |
| `VITE_API_URL` | Backend API URL | `http://localhost:3000/api` |

## 🐛 Troubleshooting

### Port Already in Use

If port 8080 is in use, Vite will automatically try other ports (5173, etc.)

### Build Errors

Clear cache and rebuild:

```bash
rm -rf node_modules dist
npm install
npm run build
```

### TypeScript Errors

Check TypeScript configuration:

```bash
npx tsc --noEmit
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Shadcn/ui Documentation](https://ui.shadcn.com)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)

## 🤝 Contributing

When contributing to the frontend:

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Follow the ESLint rules
4. Write meaningful component names
5. Keep components small and focused
6. Use Shadcn/ui components when possible

## 📄 License

MIT License - See the root LICENSE file for details.
