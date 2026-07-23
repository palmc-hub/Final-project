# Project 4: Express Integration & Cloud Deployment

## Project Overview

This full-stack dashboard uses an Express.js back end and a responsive HTML, CSS, and JavaScript front end. The front end retrieves project items from a live RESTful API and allows users to add new items through a form.

## Features

- Express.js server
- `GET /api/items` route
- `POST /api/items` route
- JSON parsing with `express.json()`
- Request-logging middleware
- Environment variable integration with `process.env`
- Responsive data cards
- Loading messages
- User-friendly error handling
- Form validation
- Hover effects and subtle animations
- Health-check route at `GET /api/health`

## Project Structure

```text
final_project/
├── package.json
├── server.js
├── README.md
├── .gitignore
├── .env.example
└── public/
    ├── index.html
    ├── styles.css
    └── dashboard_project.js
```

## Run the Project Locally

1. Open Terminal.
2. Navigate to the project folder:

```bash
cd final_project
```

3. Install the dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

5. Open this address in a browser:

```text
http://localhost:3000
```

## API Endpoints

### GET `/api/items`

Returns the application message, number of items, and all stored items.

Example response:

```json
{
  "message": "Welcome to my Express-powered dashboard!",
  "count": 3,
  "items": []
}
```

### POST `/api/items`

Adds a new item.

Example request body:

```json
{
  "name": "Test the application",
  "category": "Testing",
  "description": "Confirm the deployed application works correctly."
}
```

### GET `/api/health`

Returns the server status and current environment.

## Environment Variable Setup

The project uses the `APP_MESSAGE` environment variable.

Local example:

```bash
APP_MESSAGE="Hello from my local environment!" npm start
```

The application also uses the platform-provided `PORT` variable. If `PORT` is not provided, the server uses port `3000`.

## Render Deployment Steps

1. Create a GitHub repository.
2. Upload all project files to the repository.
3. Sign in to Render.
4. Select **New +** and choose **Web Service**.
5. Connect the GitHub repository.
6. Use these settings:

```text
Runtime: Node
Build Command: npm install
Start Command: npm start
```

7. Add the following environment variable in Render:

```text
Key: APP_MESSAGE
Value: Welcome to my deployed Express dashboard!
```

8. Select **Create Web Service**.
9. Wait for the deployment to complete.
10. Open the public Render URL and test the application.
11. Change the `APP_MESSAGE` value in Render and redeploy.
12. Confirm the new message appears at the top of the dashboard.

## Required Screenshots

Add the following screenshots to your submission:

1. The live application open in a browser with the public URL visible.
2. The Render deployment page showing a successful deployment.
3. The Render environment variable settings or deployment logs.

## Special Configuration

- Data is stored temporarily in memory.
- Newly added items reset when the server restarts or redeploys.
- No database is required for this assignment.
- Do not upload a real `.env` file or sensitive credentials to GitHub.

## Deployment URL

Replace the placeholder below after deployment:

```text
Live Application: ADD_YOUR_PUBLIC_URL_HERE
```
