# MiniCRM Platform

A modern CRM platform with customer segmentation, personalized campaign delivery, and intelligent insights.

## Features

- Data Ingestion APIs for customers and orders
- Campaign Creation UI with flexible rule logic
- Campaign Delivery & Logging
- Google OAuth 2.0 Authentication
- AI Integration for enhanced features

## Project Structure

```
miniCRM/
├── backend/              # Node.js Express backend
│   ├── src/
│   │   ├── config/      # Configuration files
│   │   ├── controllers/ # Route controllers
│   │   ├── middleware/  # Custom middleware
│   │   ├── models/      # Database models
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   └── server.js    # Main application file
│   └── package.json
│
└── frontend/            # React.js frontend
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   └── App.jsx      # Main application component
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- MongoDB
- Redis (optional, for pub/sub functionality)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd miniCRM
\`\`\`

2. Install backend dependencies:
\`\`\`bash
cd backend
npm install
\`\`\`

3. Install frontend dependencies:
\`\`\`bash
cd ../frontend
npm install
\`\`\`

4. Set up environment variables:
   - Copy `.env.example` to `.env` in both backend and frontend directories
   - Update the variables with your configuration

### Running the Application

1. Start the backend server:
\`\`\`bash
cd backend
npm run dev
\`\`\`

2. Start the frontend development server:
\`\`\`bash
cd frontend
npm run dev
\`\`\`

## API Documentation

API documentation is available via Swagger UI at `/api-docs` when the backend server is running.

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.