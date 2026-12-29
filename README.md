# JesterTech

**JesterTech** is a full-stack e-commerce platform for tech products, built in Kosovo. It combines a React + TypeScript frontend with an ASP.NET Core backend and an AI assistant that answers product questions, compares specs, and analyzes purchase history in real time.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Features](#features)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development](#local-development)
  - [Docker Deployment](#docker-deployment)
- [Environment Variables](#environment-variables)
- [License](#license)

---

## Overview

JesterTech lets customers browse and purchase tech products, leave reviews, and compare devices side by side. What sets it apart is a context-aware AI assistant (powered by Groq) that answers questions strictly from the product catalog — not from general knowledge — keeping responses accurate and grounded in actual inventory.

Admins manage the full product catalog through a dedicated dashboard: create, edit, delete products, and update product images.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, TanStack Query, Vanilla CSS |
| Backend | ASP.NET Core Web API (.NET 10), C# |
| Database | PostgreSQL via Npgsql + Entity Framework Core 10 |
| AI | Groq API (`openai/gpt-oss-120b`) |
| Auth | JWT Bearer, HttpOnly cookies |
| Containerization | Docker, Docker Compose, Nginx |
| API Docs | Swagger / OpenAPI |

---

## Architecture

The backend follows a layered architecture with clear separation of concerns:

```
Controllers → Services → Repositories → DbContext (EF Core) → PostgreSQL
```

- **Controllers** handle HTTP routing and input validation.
- **Services** contain business logic.
- **Repositories** abstract all database queries via interfaces, keeping the service layer testable.
- **Middlewares** handle global exception handling (RFC 9457 ProblemDetails), rate limiting, and API-level problem details.

The frontend uses **TanStack Query** for server state management, **React Context** for auth, cart, alert, and UI state, and **lazy-loaded routes** for performance.

---

## Features

### Shopping
- Product catalog with pagination, search, and category filtering
- Product detail pages with full specifications, guarantee info, and average ratings
- Shopping cart (client-side state) with checkout via purchase form
- Order history viewable per user on the profile page

### AI Assistant
Four distinct AI modes, all grounded strictly in catalog data:

| Mode | Endpoint | What it does |
|---|---|---|
| Product Q&A | `POST /api/ai/ask` | Answers questions about a specific product using its specs and reviews |
| General Store Q&A | `POST /api/ai/ask-general` | Recommends products from inventory based on a natural-language query |
| Purchase History | `POST /api/ai/ask-purchases` | Analyzes the user's own purchase history and suggests related products |
| Product Comparison | `POST /api/ai/ask-AiCompare` | Compares up to 3 products and delivers a structured pros/cons verdict |

The AI is explicitly instructed not to hallucinate beyond the provided catalog context and to treat user-submitted reviews as untrusted input.

### Comparison Tool
Users can select up to 3 products from the same category, view a side-by-side specification matrix, and optionally invoke the AI comparison.

### Authentication & Authorization
- Registration and login with bcrypt password hashing (`PasswordHasher<T>` from ASP.NET Core Identity)
- JWT tokens stored as `HttpOnly`, `Secure`, `SameSite` cookies (6-day expiry)
- Two roles: `User` and `Admin`
- Protected routes on both frontend (React `ProtectedRoutes`) and backend (`[Authorize(Roles = "Admin")]`)

### Admin Dashboard
Accessible only to `Admin` role users. Features:
- Paginated product table with stock indicators
- Create new products (with image upload)
- Edit product specifications
- Update product image separately
- Delete products with a confirmation dialog
- Full audit log model (`ProductAuditLog`) for tracking changes

### Reviews
- Authenticated users can submit reviews for products
- Reviews are paginated per product
- Average rating is computed and exposed per product

---

## API Reference

Base path: `/api`

### Auth — `/api/auth`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/register` | — | Register a new user |
| POST | `/login` | — | Login and receive a session cookie |
| GET | `/status` | ✅ | Verify current session and return user claims |
| POST | `/logout` | ✅ | Clear the session cookie |

### Products — `/api/product`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/products` | Admin | List all products |
| GET | `/advanced` | — | Paginated, searchable, filterable product list |
| GET | `/{id}` | — | Single product by ID |
| GET | `/featured` | — | Featured products for the home page |
| GET | `/topProducts` | — | Top 3 products (used in hero section) |
| GET | `/categories` | — | All distinct categories |
| GET | `/brands` | — | All distinct brands |
| GET | `/productsByCategory` | — | Products filtered by category |
| GET | `/DashboardProducts` | Admin | Paginated product list for the admin dashboard |
| POST | `/InsertProduct` | Admin | Create a product (multipart/form-data) |
| PUT | `/UpdateProduct/{id}` | Admin | Update product details |
| PUT | `/UpdateProductImg/{id}` | Admin | Update product image only |
| DELETE | `/DeleteProduct/{id}` | Admin | Delete a product |

### Purchases — `/api/purchase`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/create/{productId}` | ✅ | Place a purchase |
| GET | `/user` | ✅ | Paginated purchase history for the current user |

### Reviews — `/api/review`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/add/{productId}` | ✅ | Submit a review |
| GET | `/product/{productId}` | — | Paginated reviews for a product |

### AI — `/api/ai`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/ask` | ✅ | Ask about a specific product |
| POST | `/ask-general` | ✅ | Ask a general store question |
| POST | `/ask-purchases` | ✅ | Ask about purchase history |
| POST | `/ask-AiCompare` | ✅ | Compare selected products (min. 2) |

---

## Project Structure

```
JesterTech/
├── docker-compose.yml          # Orchestrates api, client, and nginx
├── nginx.conf                  # Reverse proxy: /api → backend, / → frontend
├── JesterTech.slnx
│
├── JesterTech.Server/          # ASP.NET Core Web API
│   ├── Controllers/            # HTTP endpoints (Auth, Product, Purchase, Review, AI)
│   ├── Services/
│   │   ├── Interfaces/         # Service contracts
│   │   └── Service/            # Business logic implementations
│   ├── Repositories/
│   │   ├── Interfaces/         # Repository contracts
│   │   └── Repository/         # EF Core query implementations
│   ├── Models/                 # EF Core entity models
│   ├── Common/
│   │   ├── DTO/                # Request/response data transfer objects
│   │   └── Enums/              # Shared enumerations (e.g. PurchaseStatus)
│   ├── HttpClients/            # Groq AI HTTP client
│   ├── Middlewares/            # Global exception handler, rate limiter, ProblemDetails
│   ├── Migrations/             # EF Core database migrations
│   ├── Data/                   # ApplicationDbContext
│   ├── Helpers/                # FilterBuilder (LinqKit-based dynamic queries)
│   ├── Services/JwtProvider.cs # JWT auth setup and cookie extraction
│   ├── wwwroot/images/         # Uploaded product images (Docker volume in prod)
│   ├── appsettings.json
│   └── Dockerfile
│
└── jestertech.client/          # React + TypeScript SPA
    └── src/
        ├── api/                # Axios/fetch API modules per domain
        ├── components/
        │   ├── ai/             # AiDisplay, AskAiDetails
        │   ├── dashboard/      # CreateProduct, UpdateProductImg
        │   ├── home/           # Featured, Services, Brands
        │   ├── layout/         # NavBar, SideBar, Footer
        │   ├── products/       # ProductDetails, SearchBar, SearchOverlay, SortFilter
        │   ├── purchase/       # PurchaseCard, PurchaseForm
        │   ├── review/         # AddReview, Reviews
        │   └── ui/             # Button, Card, AlertBox, ImageView, DeleteActionPopup, etc.
        ├── context/            # React Contexts: Auth, Cart, Alert, Mode, NavbarUtils
        ├── hooks/
        │   ├── useQueries/     # TanStack Query hooks per domain
        │   └── useToggle/      # UI state toggle hooks
        ├── pages/              # Route-level page components
        │   ├── service/        # About, Categories, Contact, FAQ, Returns, Terms
        │   └── ...             # Home, Products, Cart, Compare, Profile, Dashboard
        ├── routes/             # ProtectedRoutes, ScrollToTop
        └── types/              # TypeScript interfaces (IProduct, IUser, IPurchase, etc.)
```

---

## Getting Started

### Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Docker + Docker Compose](https://docs.docker.com/compose/) *(optional, for containerized deployment)*

---

### Local Development

#### 1. Clone the repository

```bash
git clone https://github.com/Jetmir-Al/JesterTech.git
cd JesterTech
```

#### 2. Configure the backend

Open `JesterTech.Server/appsettings.Development.json` (or use [user secrets](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets)) and set:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=JesterTechDb;Username=your_user;Password=your_password"
  },
  "JwtSettings": {
    "SecretKey": "your-long-secret-key-at-least-32-chars",
    "Issuer": "JesterTechServer",
    "Audience": "JesterTechReactClient"
  },
  "AiSettings": {
    "ApiKey": "your-groq-api-key"
  }
}
```

#### 3. Apply database migrations

```bash
cd JesterTech.Server
dotnet ef database update
```

#### 4. Run the backend

```bash
dotnet run
```

The API starts at `https://localhost:7070` and the SPA proxy runs at `https://localhost:62346`.

#### 5. Run the frontend

In a separate terminal:

```bash
cd jestertech.client
npm install
npm run dev
```

The dev server proxies API requests to the backend automatically via the Vite config.

---

### Docker Deployment

The `docker-compose.yml` spins up three services: `api`, `client`, and `proxy` (Nginx).

#### 1. Create a `.env` file at the project root

```env
DEFAULT_CONNECTION=Host=your_db_host;Database=JesterTechDb;Username=your_user;Password=your_password
JWT_SECRET_KEY=your-long-secret-key-at-least-32-chars
AI_API_KEY=your-groq-api-key
```

#### 2. Build and start

```bash
docker compose up --build
```

The app will be accessible on port `80`. Product images are persisted via a named Docker volume (`product_images`).

---

## Environment Variables

| Variable | Where | Description |
|---|---|---|
| `DEFAULT_CONNECTION` | `.env` / Docker | PostgreSQL connection string |
| `JWT_SECRET_KEY` | `.env` / Docker | Secret used to sign JWT tokens (use 32+ chars in production) |
| `AI_API_KEY` | `.env` / Docker | Groq API key for the AI assistant |
| `ASPNETCORE_ENVIRONMENT` | Docker | Set to `Production` in containers |

> **Never commit real secrets.** The `appsettings.json` in the repo contains only placeholder values. Use environment variables or ASP.NET Core user secrets for local development.

---

## License

This project is open-source and available under the [MIT License](LICENSE).
