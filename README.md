# Premium E-commerce Platform

## Getting Started

### Backend Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file (already created) and update `MONGO_URI` if necessary.
4. Seed the database: `node seed.js`
5. Start the server: `node index.js`

### Frontend Setup
1. Navigate to the `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Daisy UI
- **Backend**: Node.js, Express, MongoDB (Mongoose)

## Features Implemented
- **Landing Page**: Hero slider, featured collections, brand story.
- **Product Management**: Models and API routes for products.
- **Authentication**: JWT-based register and login routes.
- **Layout**: Premium responsive Navbar and Footers.
- **UI Components**: Product cards with hover effects and DaisyUI integration.
