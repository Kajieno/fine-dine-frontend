# Fine Dine Frontend

Production-ready React frontend for Fine Dine restaurant ordering SaaS platform built with Vite, React Router, and modern UI patterns.

## Features

- **Public QR Menu App**: Browse menu by category, add items to cart with choices/addons/sizes, checkout with guest info
- **Admin Dashboard**: Login, view analytics, manage menus and categories
- **Captain/Staff Panel**: Login, view pending orders, accept orders with estimated time
- **Cart Management**: Add/remove/update items, persistent cart storage
- **Responsive Design**: Mobile-first approach, works on all devices
- **Real-time Auth**: Protected routes, JWT token management, role-based access control
- **Error Handling**: Loading states, empty states, user-friendly error messages

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
cd frontend
npm install
```

### Environment Setup

Create `.env` file in the frontend directory:

```env
VITE_API_URL=https://fine-dine-backend-production.up.railway.app
```

For local development against local backend:

```env
VITE_API_URL=http://localhost:3000
```

### Running Locally

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

## Folder Structure

```
src/
├── api/
│   └── client.js              # API client with request handling
├── components/
│   ├── cart/
│   │   └── CartDrawer.jsx     # Side drawer for shopping cart
│   ├── layout/
│   │   ├── PublicHeader.jsx   # Header for QR menu app
│   │   ├── AdminHeader.jsx    # Header for admin dashboard
│   │   └── CaptainHeader.jsx  # Header for captain panel
│   ├── menu/
│   │   └── MenuItemCard.jsx   # Menu item card with options
│   └── ui/
│       ├── Button.jsx         # Reusable button component
│       ├── Card.jsx           # Reusable card component
│       ├── LoadingSpinner.jsx # Loading indicator
│       └── EmptyState.jsx     # Empty state component
├── contexts/
│   ├── AuthContext.jsx        # Auth state management
│   └── CartContext.jsx        # Cart state management
├── pages/
│   ├── PublicMenuPage.jsx     # QR menu display
│   ├── CartPage.jsx           # Checkout page
│   ├── AdminLoginPage.jsx     # Admin login
│   ├── AdminDashboardPage.jsx # Admin overview
│   ├── AdminMenusPage.jsx     # Admin menu management
│   ├── CaptainLoginPage.jsx   # Captain login
│   └── CaptainOrdersPage.jsx  # Captain order management
├── routes/
│   └── ProtectedRoute.jsx     # Protected route wrapper
├── App.jsx                    # Main routing component
├── main.jsx                   # React entry point
└── index.css                  # Global styles
```

## API Integration

The frontend connects to the production backend at `https://fine-dine-backend-production.up.railway.app`

### Supported Endpoints

- `POST /api/admin/login` - Admin authentication
- `POST /api/captain/login` - Captain authentication
- `GET /api/menu/:brand_slug/:location_id/:table_id` - Fetch public menu
- `POST /api/orders` - Create order
- `GET /api/menus` - List menus (admin)
- `POST /api/menus` - Create menu (admin)
- `DELETE /api/menus/:id` - Delete menu (admin)
- `GET /api/menus/:id/categories` - List categories (admin)
- `GET /api/analytics/*` - Analytics endpoints (admin)
- `GET /api/orders` - List orders (captain)
- `PATCH /api/orders/:id/accept` - Accept order (captain)

## Deployment to Railway

### Via GitHub

1. Push the frontend folder to a new GitHub repository or branch
2. Create a new Railway project
3. Deploy from GitHub
4. Set root directory to `frontend`
5. Configure environment variable: `VITE_API_URL=<backend-url>`
6. Build command: `npm run build`
7. Start command: `npm run preview`

### Environment Variables on Railway

- `VITE_API_URL`: Backend API URL (production value shown in .env)

The build output (`dist/`) will be automatically served as a static site.

## Production Checklist

- [x] API client with error handling
- [x] Auth context with token persistence
- [x] Protected routes for admin and captain
- [x] Public menu browsing experience
- [x] Cart management with persistent storage
- [x] Checkout with guest information
- [x] Admin dashboard and analytics
- [x] Captain order management
- [x] Responsive design
- [x] Loading and error states
- [x] Role-based access control

## Notes

- Cart data is stored in localStorage
- Auth tokens are stored in localStorage and validated on protected routes
- All API requests include Bearer token authentication when required
- Frontend gracefully handles API errors and network issues
