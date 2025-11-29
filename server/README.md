# CrisisCred Backend API

Complete backend API for the CrisisCred misinformation verification platform built with Node.js, Express, TypeScript, and MongoDB.

## 🚀 Features

- **User Authentication** - JWT-based authentication with secure password hashing
- **Claim Verification** - AI-powered misinformation detection and verification
- **Analytics** - Comprehensive analytics and reporting
- **Trends Tracking** - Real-time misinformation trend monitoring
- **Batch Processing** - Upload and verify multiple claims at once
- **Report Generation** - Create and download verification reports
- **Role-Based Access** - User, Admin, and Authority roles
- **Security** - Helmet, CORS, Rate Limiting, Input Validation

## 📋 Prerequisites

- Node.js >= 18.x
- MongoDB >= 6.x
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
cd server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and update with your values:

```bash
cp .env.example .env
```

### 4. Configure MongoDB

Make sure MongoDB is running locally or update `MONGODB_URI` in `.env` with your connection string.

### 5. Start the development server

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## 📁 Project Structure

```
server/
├── src/
│   ├── controllers/      # Request handlers
│   │   ├── auth.controller.ts
│   │   ├── claim.controller.ts
│   │   ├── analytics.controller.ts
│   │   ├── trend.controller.ts
│   │   ├── report.controller.ts
│   │   └── user.controller.ts
│   ├── models/          # Database models
│   │   ├── User.model.ts
│   │   ├── Claim.model.ts
│   │   ├── Trend.model.ts
│   │   └── Report.model.ts
│   ├── routes/          # API routes
│   │   ├── auth.routes.ts
│   │   ├── claim.routes.ts
│   │   ├── analytics.routes.ts
│   │   ├── trend.routes.ts
│   │   ├── report.routes.ts
│   │   └── user.routes.ts
│   ├── middleware/      # Custom middleware
│   │   ├── auth.middleware.ts
│   │   ├── errorHandler.ts
│   │   └── notFound.ts
│   └── server.ts        # Entry point
├── .env                 # Environment variables
├── .env.example         # Example environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| POST | `/api/auth/logout` | Logout user | Private |

### Claims

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/claims` | Create new claim | Private |
| GET | `/api/claims` | Get all user claims | Private |
| GET | `/api/claims/:id` | Get single claim | Private |
| DELETE | `/api/claims/:id` | Delete claim | Private |
| POST | `/api/claims/batch` | Batch create claims | Private |

### Analytics

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/analytics/overview` | Get analytics overview | Private |
| GET | `/api/analytics/categories` | Get category breakdown | Private |
| GET | `/api/analytics/regions` | Get regional distribution | Private |
| GET | `/api/analytics/platforms` | Get platform analysis | Private |
| GET | `/api/analytics/timeseries` | Get time series data | Private |

### Trends

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/trends` | Get trending topics | Public |
| GET | `/api/trends/:id` | Get single trend | Public |
| GET | `/api/trends/emerging` | Get emerging threats | Public |
| POST | `/api/trends` | Create/update trend | Admin |
| PATCH | `/api/trends/:id/false-rate` | Update false rate | Admin |

### Reports

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/reports` | Generate report | Private |
| GET | `/api/reports` | Get all reports | Private |
| GET | `/api/reports/:id` | Get single report | Private |
| DELETE | `/api/reports/:id` | Delete report | Private |

### Users

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/users/profile` | Get user profile | Private |
| PUT | `/api/users/profile` | Update profile | Private |
| PUT | `/api/users/change-password` | Change password | Private |
| DELETE | `/api/users/account` | Delete account | Private |

## 📝 Request/Response Examples

### Register User

**Request:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "65abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Create Claim

**Request:**
```json
POST /api/claims
Headers: { "Authorization": "Bearer <token>" }
{
  "claimText": "COVID-19 vaccine contains microchips",
  "claimType": "text",
  "category": "Health"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "claim": {
      "id": "65abc456...",
      "claimText": "COVID-19 vaccine contains microchips",
      "truthScore": 15,
      "confidence": 92,
      "verdict": "false",
      "sources": [...],
      "verificationSteps": [...]
    }
  }
}
```

### Get Analytics Overview

**Request:**
```json
GET /api/analytics/overview
Headers: { "Authorization": "Bearer <token>" }
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "totalClaims": 156,
    "verdictStats": [
      { "verdict": "false", "count": 89 },
      { "verdict": "true", "count": 45 },
      { "verdict": "misleading", "count": 22 }
    ],
    "averageTruthScore": 62.5,
    "falseDetectionRate": "57.1",
    "categoryStats": [...],
    "recentClaims": [...]
  }
}
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🛡️ Security Features

- **Password Hashing** - bcrypt with 10 salt rounds
- **JWT Authentication** - Secure token-based auth
- **Rate Limiting** - 100 requests per 15 minutes
- **CORS** - Configured for frontend URL
- **Helmet** - Security headers
- **Input Validation** - express-validator
- **Error Handling** - Centralized error handling

## 🗄️ Database Models

### User
- name, email, password (hashed)
- role (user, admin, authority)
- avatar, isVerified
- timestamps

### Claim
- userId, claimText, claimType
- category, truthScore, confidence
- verdict, status, sources
- evidenceRetrieved, sentimentAnalysis
- manipulationDetection, spreadAnalysis
- verificationSteps, timestamps

### Trend
- topic, claimCount, falseRate
- velocity, status, severity
- affectedRegions, platforms
- category, relatedClaims, timestamps

### Report
- userId, title, description
- reportType, claims, format
- metadata, fileUrl, timestamps

## 🚀 Deployment

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

## 🧪 Testing

```bash
npm test
```

## 📦 NPM Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/crisis-cred |
| JWT_SECRET | JWT secret key | (required) |
| JWT_EXPIRE | JWT expiration time | 7d |
| CLIENT_URL | Frontend URL for CORS | http://localhost:8080 |
| MAX_FILE_SIZE | Max upload size in bytes | 5242880 (5MB) |
| RATE_LIMIT_WINDOW_MS | Rate limit window | 900000 (15min) |
| RATE_LIMIT_MAX_REQUESTS | Max requests per window | 100 |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT

## 👥 Authors

CrisisCred Team

## 🆘 Support

For support, email support@crisiscred.com or open an issue on GitHub.

---

**Built with ❤️ for fighting misinformation**
