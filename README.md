# Hello Backend Service

A simple Node.js backend service with Express.js that provides a "hello" endpoint.

## Features

- Express.js server
- CORS enabled
- Environment variable support
- Health check endpoint
- Error handling
- JSON responses

## API Endpoints

### GET /
Returns a welcome message.

**Response:**
```json
{
  "message": "Welcome to Hello Backend Service",
  "status": "success",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /hello
Returns a hello message. Optionally accepts a `name` query parameter.

**Query Parameters:**
- `name` (optional): Name to greet

**Example:** `GET /hello?name=John`

**Response:**
```json
{
  "message": "Hello, John!",
  "status": "success",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### POST /hello
Returns a hello message. Accepts a `name` in the request body.

**Request Body:**
```json
{
  "name": "John"
}
```

**Response:**
```json
{
  "message": "Hello, John!",
  "status": "success",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "uptime": 123.456,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```bash
cp .env.example .env
```

3. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## Scripts

- `npm start`: Start the server in production mode
- `npm run dev`: Start the server in development mode with auto-restart
- `npm test`: Run tests (placeholder)

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Enable CORS for cross-origin requests
- **dotenv**: Load environment variables from .env file

## Dev Dependencies

- **nodemon**: Auto-restart server during development
