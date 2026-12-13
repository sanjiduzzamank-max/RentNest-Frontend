# RentNest — Rental Property Marketplace

RentNest is a full-stack rental property marketplace built with Next.js 14+ (App Router) and TypeScript. The platform allows Tenants to discover properties, submit rental requests, and make payments, while Landlords can manage properties and rental requests. Admins can manage users and platform content.

## Live Links & Resources

- Live Frontend: https://rentnest-frontend-three.vercel.app/
- Backend API: https://restnestbackend-nine.vercel.app/ 
- API Documentation: `API_INTEGRATION.MD`

## Features

### Tenant

- Browse and search rental properties
- Filter properties by price, location, type, and amenities
- View property details
- Submit rental requests
- Track rental request status
- Make payments through Stripe Checkout
- View rental and payment history

### Landlord

- Create and manage property listings
- Upload property images
- View incoming rental requests
- Approve or reject rental requests
- Manage active rentals
- View property and rental statistics

### Admin

- View and manage platform users
- Ban or unban users
- Moderate property listings
- View platform statistics

## Authentication

RentNest uses JWT-based authentication with HttpOnly cookies.

Login Flow:

    Login
      ↓
    Backend Authentication
      ↓
    JWT Access + Refresh Tokens
      ↓
    HttpOnly Cookies
      ↓
    Role Verification
      ↓
    Role-Based Dashboard

Supported roles:

- `TENANT`
- `LANDLORD`
- `ADMIN`

## Payment Flow

Rental payments are handled using Stripe Checkout.

    Rental Request
          ↓
    Landlord Approval
          ↓
    Stripe Checkout
          ↓
    Payment
          ↓
    Stripe Webhook
          ↓
    Backend Verification
          ↓
    Rental Activated

The backend handles Stripe webhook events and updates payment and rental status securely.

## Tech Stack

### Frontend

- Next.js 14+
- TypeScript
- App Router
- Server Actions
- Tailwind CSS
- shadcn/ui
- Native `fetch()`

### Backend

- Node.js
- Express.js
- REST API
- PostgreSQL
- Prisma

### Authentication & Payments

- JWT
- HttpOnly Cookies
- Stripe Checkout
- Stripe Webhooks

### Deployment

- Vercel

## Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| Tenant | `tenant@rentnest.com` | `123456` |
| Landlord | `landlord@rentnest.com` | `123456` |
| Admin | `admin@rentnest.com` | `123456` |

> Demo credentials are provided for testing and project evaluation.

## Environment Variables

Create a `.env.local` file in the root of the project.

    BACKEND_API_URL=http://localhost:5000
    NEXT_PUBLIC_API_URL=http://localhost:5000

    JWT_ACCESS_SECRET=access-secret
    JWT_REFRESH_SECRET=refresh-secret

For production, use strong randomly generated JWT secrets and never commit `.env.local` to the repository.

## Getting Started

### 1. Clone the repository

    git clone https://github.com/sanjiduzzamank-max/RentNest-Frontend.git
    cd RentNest-Frontend

### 2. Install dependencies

    npm install

### 3. Configure environment variables

Create a `.env.local` file and add the required environment variables.

### 4. Start the development server

    npm run dev

### 5. Open the application

    http://localhost:3000

## Project Architecture

    Next.js Frontend
           ↓
    Server Actions
           ↓
    Backend REST API
           ↓
       PostgreSQL

### Authentication

    JWT
     ↓
    HttpOnly Cookies
     ↓
    Server Actions
     ↓
    Backend API

### Payments

    Tenant
      ↓
    Stripe Checkout
      ↓
    Stripe Webhook
      ↓
    Backend
      ↓
    Rental Status Update


## API Documentation

Detailed API integration and architecture information is available in:

`API_INTEGRATION.MD`

The documentation covers:

- Authentication APIs
- Property APIs
- Tenant APIs
- Landlord APIs
- Admin APIs
- Rental request lifecycle
- Stripe payment flow
- Authentication cookies
- Backend API communication

## Project Goal

RentNest was built as a production-oriented full-stack project to demonstrate modern Next.js architecture, secure JWT authentication, role-based authorization, REST API integration, property management, rental workflows, and Stripe payment processing.