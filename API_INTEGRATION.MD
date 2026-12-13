# RentNest Frontend — API Integration & Architecture Mapping

> **Project:** RentNest — Rental Property Marketplace
> **Framework:** Next.js 14+ (App Router + Server Actions)
> **Language:** TypeScript
> **Data Fetching:** Server Actions + Native `fetch()`
> **Authentication:** JWT + HttpOnly Cookies
> **Payment:** Stripe Checkout + Webhooks
> **Backend:** REST API (`process.env.BACKEND_API_URL`)

---

## 1. Basic Architecture

RentNest uses Next.js Server Actions to communicate with the backend REST API.

    Client Component / Form
            │
            ▼
       Server Action
       ("use server")
            │
            ▼
          fetch()
            │
            ▼
     Backend REST API
            │
            ▼
         Database

Authentication is handled on the server using Next.js `cookies()` and JWT tokens.

---

## 2. Authentication APIs

| Server Action | HTTP | Backend Endpoint | Purpose |
| :--- | :---: | :--- | :--- |
| `registerAction` | `POST` | `/api/auth/register` | Register a new user |
| `loginAction` | `POST` | `/api/auth/login` | Authenticate user |
| `getMeAction` | `GET` | `/api/user/me` | Get current user profile |
| `logoutAction` | — | N/A (Internal) | Clear authentication cookies |

### Login Flow

    Login Form
        │
        ▼
    loginAction()
        │
        ▼
    POST /api/auth/login
        │
        ▼
    accessToken + refreshToken
        │
        ▼
    HttpOnly Cookies
        │
        ▼
    GET /api/user/me
        │
        ▼
    Check User Role
        │
        ▼
    Dashboard Redirect

### Role-Based Redirects

- `TENANT` → `/tenant/dashboard`
- `LANDLORD` → `/landlord/dashboard`
- `ADMIN` → `/admin/dashboard`

---

## 3. Property and Category APIs

| Server Action | HTTP | Backend Endpoint | Purpose |
| :--- | :---: | :--- | :--- |
| `getPropertiesAction` | `GET` | `/api/properties` | Get properties with search and filters |
| `getPropertyByIdAction` | `GET` | `/api/properties/:id` | Get property details |
| `getCategoriesAction` | `GET` | `/api/categories` | Get property categories |

### Property Search Parameters

`getPropertiesAction()` supports query parameters such as:

- `search`
- `type`
- `category`
- `minPrice`
- `maxPrice`
- `location`
- `amenities`
- `page`
- `limit`
- `sort`

Example:

`GET /api/properties?search=dhaka&type=APARTMENT&page=1&limit=12`

---

## 4. Tenant APIs

| Server Action | HTTP | Backend Endpoint | Purpose |
| :--- | :---: | :--- | :--- |
| `createRentalRequestAction` | `POST` | `/api/rentals` | Create a rental request |
| `getTenantRequestsAction` | `GET` | `/api/rentals/my-requests` | Get tenant rental requests |
| `createCheckoutSessionAction` | `POST` | `/api/payments/create-checkout-session` | Create Stripe Checkout session |

---

## 5. Landlord APIs

| Server Action | HTTP | Backend Endpoint | Purpose |
| :--- | :---: | :--- | :--- |
| `getLandlordPropertiesAction` | `GET` | `/api/landlord/properties` | Get landlord properties |
| `createPropertyAction` | `POST` | `/api/landlord/properties` | Create a property listing |
| `updateRequestStatusAction` | `PATCH` | `/api/landlord/requests/:id` | Approve or reject rental request |

---

## 6. Admin APIs

| Server Action | HTTP | Backend Endpoint | Purpose |
| :--- | :---: | :--- | :--- |
| `getAdminUsersAction` | `GET` | `/api/admin/users` | Get all users |
| `toggleUserBanAction` | `PATCH` | `/api/admin/users/:id/status` | Ban or unban a user |

---

## 7. Rental Request Flow

    Tenant
      │
      ▼
    Create Rental Request
      │
      ▼
    PENDING
      │
      ├───────────────► REJECTED
      │
      ▼
    APPROVED
      │
      ▼
    Pay Now
      │
      ▼
    Stripe Checkout
      │
      ├───────────────► FAILED
      │
      ▼
    ACTIVE
      │
      ▼
    Review

### Rental Status Definitions

| Status | Meaning |
| :--- | :--- |
| `PENDING` | Waiting for landlord approval |
| `APPROVED` | Rental request approved and "Pay Now" is available |
| `REJECTED` | Rental request rejected |
| `FAILED` | Payment failed or expired |
| `ACTIVE` | Payment completed and rental activated |

---

## 8. Stripe Payment Flow

RentNest uses Stripe Checkout for rental payments.

    Tenant
      │
      ▼
    Approved Rental
      │
      ▼
    Pay Now
      │
      ▼
    createCheckoutSessionAction()
      │
      ▼
    Backend
      │
      ▼
    Stripe Checkout
      │
      ▼
    Payment
      │
      ▼
    Stripe Webhook
      │
      ▼
    Backend
      │
      ▼
    Rental → ACTIVE

### Payment Redirects

**Success:**

`/payment/success?session_id={CHECKOUT_SESSION_ID}`

**Cancel:**

`/payment/cancel?rental_request_id={RENTAL_REQUEST_ID}`

---

## 9. Stripe Webhooks

Payment status is updated through Stripe webhooks on the backend.

- `checkout.session.completed` → Payment `COMPLETED`, Rental `ACTIVE`
- `checkout.session.expired` → Payment `FAILED`
- `payment_intent.payment_failed` → Payment `FAILED`

> **Note:** The frontend does not directly change payment or rental status. The backend verifies payments through Stripe webhooks and updates the database.

---

## 10. Authentication Cookies

After a successful login, the backend returns:

- `accessToken`
- `refreshToken`

These tokens are stored as **HttpOnly cookies**.

    Browser
      │
      ├── accessToken
      │
      └── refreshToken

During logout, both cookies are removed using Next.js `cookies().delete()`.

---

## 11. Error Handling

Server Actions check backend responses and return or throw appropriate errors.

### Common HTTP Status Codes

| Status | Meaning |
| :---: | :--- |
| `200` | Success |
| `201` | Created |
| `400` | Bad Request |
| `401` | Unauthorized |
| `403` | Forbidden |
| `404` | Not Found |
| `500` | Internal Server Error |

---

## 12. Current API Integration Summary

- **Authentication:** Register, Login, Get Current User, Logout
- **Properties:** Get Properties, Get Property Details, Get Categories
- **Tenant:** Create Rental Request, Get My Requests, Stripe Checkout
- **Landlord:** Get Properties, Create Property, Manage Rental Requests
- **Admin:** Get Users, Ban / Unban Users
- **Payment:** Stripe Checkout, Stripe Webhooks

---

## 13. Architecture Summary

### Frontend & Backend Communication

    Next.js Server Actions
              │
              ▼
            fetch()
              │
              ▼
      Backend REST API
              │
              ▼
           Database

### Authentication

    JWT
     │
     ▼
    HttpOnly Cookies
     │
     ▼
    Server Actions
     │
     ▼
    Backend API

### Payment

    Tenant
      │
      ▼
    Backend
      │
      ▼
    Stripe Checkout
      │
      ▼
    Stripe Webhook
      │
      ▼
    Backend
      │
      ▼
    Rental → ACTIVE