# Vehicle Scheduler

A Node.js Express service that optimizes vehicle maintenance scheduling using a knapsack-based algorithm. The app authenticates with an external API, retrieves depots and vehicles, and then computes optimal task assignments per depot based on mechanic hours and vehicle impact.

## Project Structure

- `src/server.js` - Express server setup, middleware, and route registration.
- `src/routes/schedulerRoutes.js` - API route definitions.
- `src/controllers/schedulerController.js` - Request handler for schedule optimization.
- `src/services/schedulerService.js` - Business logic: authentication, data fetching, and schedule calculation.
- `src/utils/knapsack.js` - Knapsack algorithm implementation for selecting vehicle tasks.
- `src/utils/logger.js` - HTTP logger utility for sending logs to an external service.

## Features

- Authenticates with an external service using environment credentials.
- Retrieves depots and vehicle task data from remote endpoints.
- Uses a 0/1 knapsack algorithm to maximize impact within available mechanic hours.
- Exposes a single `/api/schedule` endpoint for optimized maintenance schedules.

## Requirements

- Node.js 18+ (recommended)
- npm

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
BASE_URL=<external-api-base-url>
EMAIL=<your-email>
ROLL_NUMBER=<your-roll-number>
ACCESS_CODE=<your-access-code>
CLIENT_ID=<your-client-id>
CLIENT_SECRET=<your-client-secret>
PORT=5000
```

## Running the App

Start the server in production mode:

```bash
npm start
```

Start the server in development mode with auto-reload:

```bash
npm run dev
```

The server listens on `http://localhost:5000` by default.

## API

### GET /api/schedule

Returns an optimized schedule for each depot.

Response format:

```json
{
  "success": true,
  "data": [
    {
      "depotId": "<ID>",
      "totalImpact": <number>,
      "selectedTasks": ["<TaskID>", ...]
    }
  ]
}
```

## Images

### Image 1: Auth request with client ID and secret

![Auth request with client ID and secret](images/img1.png)

### Image 2: Schedule endpoint response

![Schedule endpoint response](images/img2.png)

## Notes

- The knapsack implementation expects vehicle tasks to include `Duration`, `Impact`, and `TaskID` fields.
- The service currently fetches depots from `/depots` and vehicles from `/vehicles` on the configured `BASE_URL`.
- `src/utils/logger.js` is included as a logging utility but is not currently wired into the request flow.

## License

This project is licensed under ISC.
