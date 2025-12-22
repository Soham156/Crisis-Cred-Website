# Crisis Cred - Backend Server

Express-based backend API for the Crisis Cred AI-powered misinformation verification platform.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **AI Services**:
  - Google Generative AI (Gemini)
  - OpenAI GPT
  - Tavily Search API
  - SerpAPI
- **Authentication**: JWT with bcryptjs
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston, Morgan
- **File Upload**: Multer
- **Web Scraping**: Cheerio
- **Communication**: Twilio (SMS)
- **Utilities**: RSS Parser

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm package manager
- API keys for AI services (Google AI, OpenAI, Tavily, SerpAPI)
- Twilio account (for SMS features)

## 🚀 Getting Started

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the server directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Client URL
CLIENT_URL=http://localhost:8080

# Database Configuration (if applicable)
# DATABASE_URL=your_database_url
# DB_NAME=crisis_cred
# DB_HOST=localhost
# DB_PORT=5432

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10

# AI Services
GOOGLE_API_KEY=your_google_generative_ai_api_key
OPENAI_API_KEY=your_openai_api_key
TAVILY_API_KEY=your_tavily_api_key
SERPAPI_KEY=your_serpapi_key

# Twilio Configuration (SMS)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# Logging
LOG_LEVEL=info
```

### Development

Start the development server with hot reload:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Build

Compile TypeScript to JavaScript:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

### Testing

Run tests:

```bash
npm test
```

### Linting

Run ESLint:

```bash
npm run lint
```

## 📁 Project Structure

```
server/
├── src/
│   ├── controllers/              # Route controllers
│   │   ├── analytics.controller.ts
│   │   ├── auth.controller.ts
│   │   ├── claim.controller.ts
│   │   ├── factcheck.controller.js
│   │   ├── report.controller.ts
│   │   ├── trend.controller.ts
│   │   └── user.controller.ts
│   ├── models/                   # Data models
│   │   ├── Claim.model.ts
│   │   ├── Report.model.ts
│   │   ├── Trend.model.ts
│   │   └── User.model.ts
│   ├── routes/                   # API routes
│   │   ├── analytics.routes.ts
│   │   ├── auth.routes.ts
│   │   ├── claim.routes.ts
│   │   ├── factcheck.routes.js
│   │   ├── report.routes.ts
│   │   ├── trend.routes.ts
│   │   └── user.routes.ts
│   ├── services/                 # Business logic
│   │   ├── fact-check.service.js
│   │   ├── llm.service.js
│   │   └── claim-extraction.service.js
│   ├── middleware/               # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error-handler.js
│   │   ├── errorHandler.ts
│   │   └── notFound.ts
│   ├── utils/                    # Utility functions
│   │   └── logger.js
│   ├── config.js                 # Configuration
│   └── server.ts                 # Entry point
├── uploads/                      # File upload directory
├── dist/                         # Compiled JavaScript (gitignored)
├── package.json
├── tsconfig.json
└── vercel.json                   # Vercel deployment config
```

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register      Register new user
POST   /api/auth/login         Login user
POST   /api/auth/logout        Logout user
GET    /api/auth/me            Get current user info
POST   /api/auth/refresh       Refresh access token
```

### Fact Checking

```
POST   /api/factcheck          Submit claim for verification
GET    /api/factcheck/:id      Get verification result
POST   /api/factcheck/batch    Batch verification
POST   /api/factcheck/voice    Voice claim verification
POST   /api/factcheck/image    Image claim verification
```

### Claims

```
GET    /api/claims             Get all claims (paginated)
GET    /api/claims/:id         Get specific claim
POST   /api/claims             Create new claim
PUT    /api/claims/:id         Update claim
DELETE /api/claims/:id         Delete claim
GET    /api/claims/user/:id    Get user's claims
```

### Analytics

```
GET    /api/analytics/stats    Get platform statistics
GET    /api/analytics/trends   Get trending topics
GET    /api/analytics/reports  Get analytics reports
```

### Trends

```
GET    /api/trends             Get misinformation trends
GET    /api/trends/:id         Get specific trend
POST   /api/trends             Create new trend
PUT    /api/trends/:id         Update trend
```

### Reports

```
GET    /api/reports            Get all reports
GET    /api/reports/:id        Get specific report
POST   /api/reports            Submit new report
PUT    /api/reports/:id        Update report status
DELETE /api/reports/:id        Delete report
```

### Users

```
GET    /api/users/profile      Get user profile
PUT    /api/users/profile      Update user profile
GET    /api/users/:id          Get user by ID
PUT    /api/users/:id          Update user
DELETE /api/users/:id          Delete user
```

## 🤖 AI Services

### Fact Check Service

The core fact-checking logic using multiple AI models:

```javascript
// src/services/fact-check.service.js
- Multi-agent verification system
- Source credibility analysis
- Evidence gathering
- Confidence scoring
```

### LLM Service

Manages interactions with AI language models:

```javascript
// src/services/llm.service.js
- Google Generative AI (Gemini)
- OpenAI GPT integration
- Prompt engineering
- Response parsing
```

### Claim Extraction Service

Extracts claims from various input formats:

```javascript
// src/services/claim-extraction.service.js
- Text extraction
- Image OCR
- Voice transcription
- Batch processing
```

## 🔐 Security Features

### Implemented Security Measures

- **Helmet.js**: Security headers
- **CORS**: Configured for specific origins
- **Rate Limiting**: Prevent API abuse
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Express validator
- **File Upload Limits**: Size and type restrictions
- **Environment Variables**: Sensitive data protection

### Rate Limiting Configuration

```typescript
const limiter = rateLimit({
  windowMs: process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000,
  max: process.env.RATE_LIMIT_MAX_REQUESTS || 100,
  message: 'Too many requests from this IP'
});
```

## 📝 Logging

Winston logger with different levels:

- **error**: Error messages
- **warn**: Warning messages
- **info**: Info messages (default)
- **debug**: Debug messages

Configure log level in `.env`:

```env
LOG_LEVEL=info
```

## 🗄️ File Uploads

Multer configuration for file uploads:

- **Max file size**: 10MB (configurable)
- **Upload directory**: `./uploads`
- **Supported formats**: Images, audio, documents

## 🚢 Deployment

### Vercel

1. Configure environment variables in Vercel dashboard
2. Deploy:

```bash
vercel --prod
```

The `vercel.json` file includes:

- Build configuration
- Environment variables
- Route rewrites

### Traditional Hosting

1. Build the project:

```bash
npm run build
```

2. Set environment variables on your server

3. Start the server:

```bash
NODE_ENV=production node dist/server.js
```

### Docker (Optional)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Test Coverage

```bash
npm run test:coverage
```

## 🔧 Environment Variables

| Variable             | Description    | Required | Default     |
| -------------------- | -------------- | -------- | ----------- |
| `PORT`               | Server port    | No       | 3000        |
| `NODE_ENV`           | Environment    | No       | development |
| `CLIENT_URL`         | Frontend URL   | Yes      | -           |
| `JWT_SECRET`         | JWT secret key | Yes      | -           |
| `JWT_EXPIRES_IN`     | Token expiry   | No       | 7d          |
| `GOOGLE_API_KEY`     | Google AI key  | Yes      | -           |
| `OPENAI_API_KEY`     | OpenAI key     | Yes      | -           |
| `TAVILY_API_KEY`     | Tavily key     | Yes      | -           |
| `SERPAPI_KEY`        | SerpAPI key    | Yes      | -           |
| `TWILIO_ACCOUNT_SID` | Twilio SID     | No       | -           |
| `TWILIO_AUTH_TOKEN`  | Twilio token   | No       | -           |

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000
# Kill the process
kill -9 <PID>
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Compilation Errors

```bash
# Check TypeScript errors
npx tsc --noEmit
```

### API Key Errors

- Ensure all required API keys are set in `.env`
- Verify API keys are valid and have proper permissions
- Check API rate limits and quotas

## 📊 Performance Optimization

- **Compression**: Gzip compression enabled
- **Caching**: Response caching where appropriate
- **Database Indexing**: Optimize queries with indexes
- **Load Balancing**: Use PM2 or clustering for production

## 📚 Resources

- [Express.js Documentation](https://expressjs.com)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Google AI Documentation](https://ai.google.dev)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Tavily API Documentation](https://tavily.com/docs)

## 🤝 Contributing

When contributing to the backend:

1. Follow TypeScript best practices
2. Add proper error handling
3. Write unit tests for new features
4. Document API endpoints
5. Use proper HTTP status codes
6. Add input validation
7. Follow the existing code structure

## 📄 License

MIT License - See the root LICENSE file for details.

## 🔗 Related

- [Frontend Client README](../client/README.md)
- [Main Project README](../README.md)
