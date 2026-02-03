# Payment Flow UI

A modern 2-screen payment flow application built with **Astro**, **SolidJS**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Live Demo

**Deployment Link:** [To be added after deployment]

## 📋 Overview

This application demonstrates a secure payment flow with two screens:

1. **Payment Form** - Collects payment details with comprehensive validation
2. **Transaction Receipt** - Displays transaction confirmation with masked card details

## 🛠 Tech Stack

- **[Astro](https://astro.build/)** - Modern web framework for building fast, content-focused websites
- **[SolidJS](https://www.solidjs.com/)** - Reactive JavaScript library for building user interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework

## 🏗 Architecture

### Framework Integration

- **Astro** serves as the main framework, handling routing and page generation
- **SolidJS** components are integrated using Astro's `client:load` directive for client-side reactivity
- This hybrid approach provides optimal performance with selective hydration

### Component Structure

```
src/
├── components/
│   ├── PaymentForm.tsx    # SolidJS payment form with validation
│   └── Receipt.tsx         # SolidJS receipt display component
├── pages/
│   ├── index.astro         # Landing page with PaymentForm
│   └── receipt.astro       # Receipt page with transaction details
├── types/
│   └── PaymentTypes.ts     # TypeScript interfaces
├── utils/
│   └── validation.ts       # Validation and formatting utilities
└── styles/
    └── global.css          # Tailwind CSS imports
```

### State Management

- Transaction data is passed between screens using **URL parameters**
- This approach ensures data persistence on page refresh
- Simple and effective for a 2-screen flow without requiring complex state management

### Validation Features

- **Luhn Algorithm** - Validates credit card numbers mathematically
- **Date Validation** - Ensures expiry dates are in MM/YY format and in the future
- **Real-time Feedback** - Error messages appear as users interact with fields
- **Smart Formatting** - Auto-formats card numbers (4-digit groups) and expiry dates

## 📦 Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** or **yarn** package manager

## 🚀 Getting Started

### Installation

```bash
# Navigate to project directory
cd payment-flow

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:4321`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## ✨ Features

### Payment Form Screen

- ✅ All required fields with validation:
  - **Name on Card** - Alphabetic characters only
  - **Card Number** - 16 digits, Luhn algorithm validation
  - **Expiry Date** - MM/YY format, future date required
  - **CVV** - 3-4 digits
  - **Payment Amount** - Minimum $1
- ✅ Real-time error messages
- ✅ Auto-formatting for card number and expiry date
- ✅ Disabled submit button until form is valid
- ✅ Smooth, modern UI with Tailwind CSS

### Transaction Receipt Screen

- ✅ Transaction ID generation (unique mock ID)
- ✅ Success status with visual confirmation
- ✅ Masked card number (e.g., \***\* \*\*** \*\*\*\* 1234)
- ✅ Formatted transaction timestamp
- ✅ "New Payment" button to start over
- ✅ Print receipt functionality

## 🧪 Testing

### Manual Testing Checklist

1. **Form Validation**

   - Try invalid names (numbers/special chars) → Should show error
   - Try invalid card numbers → Should show error
   - Try past expiry dates → Should show error
   - Try invalid CVV → Should show error
   - Try amounts less than $1 → Should show error

2. **Payment Flow**

   - Fill valid data → Submit → Should navigate to receipt
   - Verify all data displays correctly on receipt
   - Check card masking works (only last 4 digits visible)
   - Click "New Payment" → Should return to form

3. **TypeScript**
   - Run `npm run build` → Should complete without type errors

## 🤖 AI Tool Used

This project was built with the assistance of **Google Gemini (Antigravity)**, an advanced AI coding assistant. The AI helped with:

- Project architecture design
- Component implementation with SolidJS best practices
- Luhn algorithm implementation for card validation
- TypeScript type safety
- Modern UI design with Tailwind CSS
- Comprehensive documentation

## 📂 Project Structure

```
payment-flow/
├── public/              # Static assets
├── src/
│   ├── components/      # SolidJS components
│   ├── pages/          # Astro pages (routes)
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   └── styles/         # Global styles
├── astro.config.mjs    # Astro configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## 🔒 Security Notes

- This is a **demonstration project** with simulated payments
- No real payment processing or API integration
- Card data is **not stored or transmitted** anywhere
- Validation is client-side only (real apps need server-side validation)

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🎨 Design Highlights

- **Gradient backgrounds** - Modern blue-to-indigo for payment, green-to-emerald for success
- **Smooth animations** - Bouncing checkmark, hover effects
- **Responsive design** - Works on mobile, tablet, and desktop
- **Accessibility** - Proper labels, focus states, and semantic HTML

## 📄 License

This is an educational project created for assignment purposes.

---

**Built with ❤️ using Astro + SolidJS + TypeScript + Tailwind CSS**
