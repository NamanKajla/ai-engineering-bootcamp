# Assignment 01 — AI Customer Support Assistant

Backend REST API built with Node.js, Express, Zod, and the native Google Gemini SDK (`@google/genai`) to generate empathetic, policy-grounded customer support replies.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from template and add your keys:
   ```bash
   cp .env.example .env
   ```
   Configure `PORT=3000`, `GEMINI_API_KEY`, and `GEMINI_MODEL`.

## Run Commands

- **Start server:** `npm start`
- **Development (watch mode):** `npm run dev`

## API Documentation

### `POST /support/reply`

Generates a customer support reply grounded strictly in company policies.

#### Request Body
```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

- `customerName` (string, required, non-empty)
- `complaint` (string, required, non-empty)
- `tone` (string, required): `"professional"` | `"friendly"` | `"apologetic"`

#### Responses
- **200 OK:** `{ "response": "Dear Rahul, ..." }`
- **400 Bad Request:** Invalid/blank fields or unsupported `tone`
- **502 Bad Gateway:** Upstream Gemini API error or empty response

## Acceptance Test Results

### 1. Damaged Product (200 OK — Professional Tone)
![Damaged Product Test](./screenshots/test-1-damaged-product.png)

### 2. Return After 15 Days (200 OK — Apologetic Tone)
![Return After 15 Days Test](./screenshots/test-2-return-15-days.png)

### 3. Refund Pending 2 Days (200 OK — Friendly Tone)
![Refund Pending Test](./screenshots/test-3-refund-pending.png)

### 4. Compensation Demand (200 OK — Professional Tone)
![Compensation Demand Test](./screenshots/test-4-compensation.png)

### 5. Cancel Shipped Order (200 OK — Apologetic Tone)
![Cancel Shipped Order Test](./screenshots/test-5-cancel-order.png)

### 6. Invalid Input Validation (400 Bad Request)
![Validation Error Test](./screenshots/test-6-validation-400.png)
