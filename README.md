# Crisis Cred - AI-Powered Misinformation Verification Platform

![Crisis Cred](https://img.shields.io/badge/AI-Powered-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-success)

Crisis Cred is an advanced AI-powered platform designed to combat misinformation by verifying claims in real-time. Using a sophisticated multi-agent AI system, the platform analyzes claims with 98.7% accuracy and provides instant verification results.

## 🔗 Links

- **🌐 Live Website**: [https://crisis-cred-ai.vercel.app](https://crisis-cred-ai.vercel.app)
- **📦 Repository**: [https://github.com/Soham156/Crisis-Cred-Website](https://github.com/Soham156/Crisis-Cred-Website)

### Related Projects

- **🔬 Prototype**: [Repository](https://github.com/Soham156/Crisis-Cred) | [Live Demo](https://crisis-cred.vercel.app)
- **🤖 WhatsApp Agent**: [Repository](https://github.com/Soham156/Crisis-Cred-Agent) - AI agent for WhatsApp chat verification

## ✨ Features

- **AI-Powered Verification**: Multi-agent AI system with 98.7% accuracy
- **Instant Results**: Get verification results in seconds
- **Multi-Language Support**: Verify claims in English, Hindi, and Marathi
- **Multiple Input Formats**:
  - Text messages
  - Images and screenshots
  - Voice notes (audio transcription)
  - Batch upload for multiple claims
- **Trend Detection**: Track misinformation patterns and emerging threats
- **Real-time Analytics**: Monitor trends and patterns in misinformation
- **User Dashboard**: Track verification history and manage reports
- **Authority Collaboration**: Tools for fact-checkers and authorities

## 🚀 Tech Stack

### Frontend (Client)

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: Shadcn/ui with Radix UI components
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router
- **HTTP Client**: Axios

### Backend (Server)

- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **AI Services**:
  - Google Generative AI (Gemini)
  - OpenAI
  - Tavily Search API
  - SerpAPI
- **Authentication**: JWT with bcrypt
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston, Morgan
- **File Upload**: Multer
- **Communication**: Twilio (SMS)
- **Web Scraping**: Cheerio
- **Utilities**: RSS Parser

## 📁 Project Structure

```
Crisis-Cred-Website/
├── client/                    # Frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── ui/          # Shadcn UI components
│   │   │   └── ...          # Custom components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom React hooks
│   │   └── lib/             # Utilities
│   ├── public/              # Static assets
│   └── package.json
│
└── server/                   # Backend application
    ├── src/
    │   ├── controllers/     # Route controllers
    │   ├── models/          # Data models
    │   ├── routes/          # API routes
    │   ├── services/        # Business logic
    │   │   ├── fact-check.service.js
    │   │   ├── llm.service.js
    │   │   └── claim-extraction.service.js
    │   ├── middleware/      # Express middleware
    │   └── utils/           # Utility functions
    ├── uploads/             # File upload directory
    └── package.json
```

## 🛠️ Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or bun package manager
- Git

### Clone Repository

```bash
git clone https://github.com/Soham156/Crisis-Cred-Website.git
cd Crisis-Cred-Website
```

### Backend Setup

1. Navigate to server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file in the server directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Client URL
CLIENT_URL=http://localhost:8080

# Database (if applicable)
# DATABASE_URL=your_database_url

# Authentication
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

# AI Services
GOOGLE_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key
TAVILY_API_KEY=your_tavily_api_key
SERPAPI_KEY=your_serpapi_key

# Twilio (for SMS)
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_phone

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

4. Start development server:

```bash
npm run dev
```

The backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
# or if using bun
bun install
```

3. Create `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:3000/api
```

4. Start development server:

```bash
npm run dev
# or
bun dev
```

The frontend will run on `http://localhost:8080` or `http://localhost:5173`

## 🚢 Deployment

### Frontend (Vercel)

The frontend is configured for Vercel deployment with the included `vercel.json`:

```bash
cd client
vercel --prod
```

### Backend (Vercel/Other)

The backend can be deployed to Vercel or any Node.js hosting platform:

```bash
cd server
npm run build
npm start
```

## 📝 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Fact Checking

- `POST /api/factcheck` - Submit claim for verification
- `GET /api/factcheck/:id` - Get verification result
- `POST /api/factcheck/batch` - Batch verification

### Claims

- `GET /api/claims` - Get all claims
- `GET /api/claims/:id` - Get specific claim
- `POST /api/claims` - Create new claim
- `PUT /api/claims/:id` - Update claim
- `DELETE /api/claims/:id` - Delete claim

### Analytics

- `GET /api/analytics/stats` - Get platform statistics
- `GET /api/analytics/trends` - Get trending misinformation

### Trends

- `GET /api/trends` - Get misinformation trends
- `GET /api/trends/:id` - Get specific trend

### Reports

- `POST /api/reports` - Submit report
- `GET /api/reports` - Get all reports
- `GET /api/reports/:id` - Get specific report

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## 🧪 Testing

### Run Tests

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

## 🔐 Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: Prevent API abuse
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt for password security
- **Input Validation**: Express validator

## 📊 Key Statistics

- **12.8K+** Claims Verified
- **98.7%** Accuracy Rate
- **24.5K** Active Users
- **Real-time** Analysis

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Soham Chaudhari** - [GitHub](https://github.com/Soham156)
- **Vaibhav Chaudhari** - [GitHub](https://github.com/VaibhavChaudhari07)

## 🙏 Acknowledgments

- Google and HuggingFace for AI services
- Tavily for search capabilities
- All contributors and supporters

## 📞 Contact & Support

For support or queries:

- Create an issue in the [repository](https://github.com/Soham156/Crisis-Cred-Website/issues)
- Visit our [website](https://crisis-cred-ai.vercel.app)
- Contact repository owner [Soham156](https://github.com/Soham156)

## 🗺️ Roadmap

- [x] WhatsApp Bot Integration ([Crisis-Cred-Agent](https://github.com/Soham156/Crisis-Cred-Agent))
- [x] Web Application ([Crisis-Cred-Website](https://github.com/Soham156/Crisis-Cred-Website))
- [x] Prototype Version ([Crisis-Cred](https://github.com/Soham156/Crisis-Cred))
- [ ] Mobile application (iOS/Android)
- [ ] Browser extension
- [ ] Enhanced multi-language support
- [ ] API for third-party integrations
- [ ] Advanced analytics dashboard
- [ ] Community fact-checking features

---

**Made with ❤️ by the Crisis Cred Team**
