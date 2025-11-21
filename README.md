# E-Commerce Frontend

A simple React e-commerce application with product listing and detail pages.

## Features

- **Product Listing Page**: Displays all products fetched from API
- **Product Detail Page**: Shows detailed information about a product including:
  - Multiple variants with specifications
  - Image gallery
  - EMI options
  - Stock availability
  - Pricing information

## Installation

The project is already set up with all dependencies installed.

## Running the Application

```bash
npm start
```

This will start the development server at `http://localhost:3001` (or another port if 3000 is taken by the backend).

## API Endpoints Used

### 1. GET /api/products
Fetches all products for the listing page.

**URL**: `http://localhost:3000/api/products`

### 2. GET /api/products/:id
Fetches detailed information for a specific product.

**URL**: `http://localhost:3000/api/products/{id}`

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── ProductList.js
│   │   ├── ProductList.css
│   │   ├── ProductDetail.js
│   │   └── ProductDetail.css
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Usage

1. Make sure your backend API is running at `http://localhost:3000`
2. Run `npm start` to start the React app
3. Browse products on the home page
4. Click any product to view its details
5. Select different variants to see their specifications and pricing

## Note

Ensure your backend API server is running before starting the frontend application.
