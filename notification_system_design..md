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
## System Workflow (Evaluation Stages)

The application is architected to follow a strict 6-stage lifecycle to ensure secure and optimized data processing:

1. **Stage 1: Registration** The system initially performs a one-time handshake with the evaluation server to register the developer's identity and retrieve unique credentials.

2. **Stage 2: Authentication** Using the `CLIENT_ID` and `CLIENT_SECRET`, the service authenticates with the `/auth` endpoint to obtain a time-limited **Bearer Access Token**.

3. **Stage 3: Data Retrieval** The service uses the authorized token to fetch raw data from two distinct streams: `/depots` (available mechanic hours) and `/vehicles` (repair task details).

4. **Stage 4: Core Logic (Optimization)** The application implements a **0/1 Knapsack Algorithm** using Dynamic Programming. It calculates the most efficient combination of tasks to maximize "Total Impact" while staying within the specific "Mechanic Hour" constraint of each depot.

5. **Stage 5: Mandatory Internal Logging** A custom **Logging Middleware** is integrated into the core services. It sends real-time status updates (Auth status, Fetch success, Algorithm completion) back to the evaluation server to track the system's internal lifecycle.

6. **Stage 6: API Delivery** The optimized data is bundled into a clean JSON response and served via the `/api/schedule` endpoint, providing the final maintenance plan. 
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
