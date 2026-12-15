# Freelancer Time Tracker

A full-stack application that helps freelancers manage projects, track working hours, generate time reports, and analyze productivity through a dashboard.

## Features

- **Authentication:** User authentication using Kinde.
- **Project Management:** Create, view, update, and delete projects.
- **Time Tracking:** Record working hours against individual projects.
- **Dashboard:** View total projects, tracked time, and project-wise summaries.
- **Date Filtering:** Filter reports by date ranges.
- **Reports:** Generate project-wise and overall time reports.
- **CSV Export:** Download time reports in CSV format.
- **PDF Export:** Generate downloadable PDF reports.
- **Input Validation:** Validate API request data using Express Validator.
- **Error Handling:** Centralized backend error handling.

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Recharts
- Kinde Authentication

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Validator
- PDFKit

## Project Structure

```text
Freelancer-Time-Tracker/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
└── server/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── index.js
    └── package.json
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/HUMAIDV/freelancer-time-tracker.git
cd freelancer-time-tracker
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Add your required Kinde configuration variables to the `.env` file.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000

VITE_KINDE_CLIENT_ID=your_kinde_client_id
VITE_KINDE_DOMAIN=your_kinde_domain
VITE_KINDE_REDIRECT_URL=http://localhost:5173
VITE_KINDE_LOGOUT_URL=http://localhost:5173
```

Start the frontend:

```bash
npm run dev
```

## API Functionality

| Module | Operations |
|---|---|
| Users | Create and retrieve users |
| Projects | Create, read, update, delete |
| Time Entries | Create, read, update, delete |
| Reports | Generate project-wise time summaries |
| CSV Export | Download reports as CSV |
| PDF Export | Download reports as PDF |

## Deployment

- **Frontend:** Deployed on Netlify.
- **Backend:** Deployed on Render.
- **Database:** MongoDB Atlas.

## Future Improvements

- Timer-based automatic time tracking.
- Advanced productivity analytics.
- Improved report filtering.
- Additional dashboard visualizations.

## Author

**Humaid Valsadwala**