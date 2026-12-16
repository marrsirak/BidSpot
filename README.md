# BidSpot

BidSpot is a full-stack online bidding platform built with the MERN stack. Users can list items and place bids on auctions.

**Live demo:** https://bidspott.netlify.app

## Features

- List items for auction
- Place bids on items
- Image uploads with Cloudinary

## Tech Stack

- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **File storage:** Cloudinary

## Project Structure

```
BidSpot/
├── FrontEnd/   # React app
└── Backend/    # Express API
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local or Atlas)
- A Cloudinary account

### Installation

```bash
git clone https://github.com/marrsirak/BidSpot.git
cd BidSpot

cd Backend
npm install

cd ../FrontEnd
npm install
```

### Environment Variables

Create a `.env` file in `Backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Run Locally

Use two terminals, both starting from the `BidSpot` folder:

```bash
# Terminal 1
cd Backend
npm start
```

```bash
# Terminal 2
cd FrontEnd
npm start
```

## Team

BidSpot was built as a graduation project by a team of four.

- _Sirak G._ ([GitHub](https://github.com/marrsirak))
- _Adobias A._
- _Dagem B._
- _Yared Y._

## My Contribution

I worked mostly on the backend, built with Node.js, Express and MongoDB.
