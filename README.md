# CSR Social Drivers Maturity Assessment

A web application to assess organizational maturity across eight critical social drivers. Users can complete the assessment, view their scores, download reports, and resume previous assessments.

Built with **React + TypeScript** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## Features

- Interactive assessment of social drivers
- Automatic calculation of scores and maturity levels
- Download assessment reports as `.txt`
- Fetch and resume previous assessments
- Responsive UI with Tailwind CSS
- PDF/Report download functionality

---

## Tech Stack

**Frontend**

- React 18
- TypeScript
- Tailwind CSS
- FontAwesome (icons)
- HTML5 & CSS3

**Backend**

- Node.js + Express
- MongoDB with Mongoose
- RESTful API

---
## Installation

### Backend

```bash
cd server
npm install
# Add your MongoDB connection string in server.js or .env
node server.js

cd client
npm install
npm run dev

