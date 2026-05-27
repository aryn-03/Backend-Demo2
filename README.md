# Backend API Server

A Node.js Express backend server with User and Product management APIs, featuring JWT authentication, MongoDB integration, and secure password handling.

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js v5.2.1
- **Database**: MongoDB with Mongoose v9.1.5
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: bcryptjs for password hashing
- **Middleware**: Cookie Parser

## Project Structure

```
Backend/
├── server.js                 # Main server entry point
├── package.json             # Project dependencies and metadata
├── test.http                # HTTP test requests
├── APIs/
│   ├── userapi.js          # User authentication and management endpoints
│   └── productapi.js       # Product management endpoints
├── middleWares/
│   └── verifyToken.js      # JWT token verification middleware
└── module/
    ├── usermodel.js        # User database schema and model
    └── productmodule.js    # Product database schema and model
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Update the MongoDB connection string in `server.js`:
- Default: `mongodb://localhost:27017/anuragdb`
- Modify the database URL if using a different MongoDB instance

## Running the Server

Start the development server:
```bash
npm start
# or
node server.js
```

The server will listen on **http://localhost:4000**

### Console Output
```
Connected successfully
server listening on port 4000...
```

## API Endpoints

### User API (`/user-api`)
- User authentication
- User registration
- User profile management

### Product API (`/product-api`)
- Product listing
- Product creation
- Product updates
- Product deletion

## Features

- ✅ JWT-based authentication
- ✅ Secure password hashing with bcryptjs
- ✅ Token verification middleware
- ✅ Cookie-based session management
- ✅ MongoDB persistence
- ✅ Error handling middleware
- ✅ JSON request/response support

## Middleware

- **express.json()** - Parse JSON request bodies
- **cookieParser** - Parse and handle cookies
- **verifyToken** - Authenticate JWT tokens
- **Error Handler** - Global error handling

## Development

Use `test.http` to test API endpoints with REST client extensions in VS Code.

## Error Handling

The server includes a global error handler that returns error responses in the following format:
```json
{
  "message": "error",
  "reason": "error description"
}
```
