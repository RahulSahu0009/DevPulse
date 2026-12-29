## Backend Structure

```text
backend/
│
├── src/
│   ├── config/          # Application and external service configuration
│   ├── controllers/     # Handle HTTP requests and responses
│   ├── middleware/      # Authentication, validation and error handling
│   ├── models/          # Define MongoDB database models
│   ├── routes/          # Define API endpoints
│   ├── schemas/         # Validate incoming request data
│   ├── services/        # Business logic and external API interactions
│   ├── types/           # Reusable TypeScript types and interfaces
│   └── utils/           # Utility functions and custom errors
│
├── tests/
│   ├── unit/            # Test individual functions and components
│   ├── integration/     # Test interactions between components
│   └── helpers/         # Shared testing utilities and setup
│
├── dist/                # Compiled JavaScript output
├── node_modules/        # Installed dependencies
├── package.json         # Dependencies and npm scripts
└── tsconfig.json        # TypeScript configuration
```

## Testing

- `npm test` - Run all tests once
- `npm run test:watch` - Run tests in watch mode