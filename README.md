
# OSS Contribution Tracker

A platform to track, analyze, and manage open-source contributions across GitHub repositories.



## Backend structure

backend/
│
├── src/
│   ├── config/    Application and external service configuration 
│   ├── controllers/   Handle HTTP requests and responses 
│   ├── middleware/    Authentication, validation and error handling
│   ├── models/     Define MongoDB database models
│   ├── routes/    Define API endpoints
│   ├── schemas/   Validate incoming request data 
│   ├── services/   Implement business logic and external API interactions
│   ├── types/     Store reusable TypeScript types and interfaces
│   └── utils/     Store reusable utility functions and custom errors 
│
├── tests/
│   ├── unit/    Test individual functions and components 
│   ├── integration/  Test interactions between multiple components
│   └── helpers/     Shared testing utilities and setup 
│
├── dist/
├── node_modules/
├── package.json
└── tsconfig.json


## Testing

- `npm test` - Run all tests once
- `npm run test:watch` - Run tests in watch mode (re-run on changes)
