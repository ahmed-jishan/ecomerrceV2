# LuxeStore - Premium E-commerce Platform

A production-ready, scalable e-commerce platform built with Next.js 14, Firebase, and Tailwind CSS.

## Features

### User Panel
- Beautiful, responsive homepage with hero section, categories, featured products, new arrivals, bestsellers
- Product listing with advanced filtering (category, price range, sorting)
- Product detail page with image gallery, reviews, specifications
- Shopping cart with quantity management and fly-to-cart animation
- Checkout with multiple payment options (COD, Online)
- Order success page with order tracking
- Dark mode support
- Mobile responsive design

### Admin Panel
- Secure authentication with Firebase Auth
- Dashboard with sales statistics and recent orders
- Product management (CRUD operations)
- Order management with status updates
- Category management
- Customer management
- Analytics (coming soon)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Framer Motion animations
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Auth**: Firebase Authentication
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/my-ecommerce.git
cd my-ecommerce
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database, Authentication, and Storage
4. Get your Firebase config and add to `.env.local`

### 3. Environment Variables

Create `.env.local` file:

```bash
cp .env.local.example .env.local
```

Fill in your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 4. Firebase Database Structure

Create the following collections in Firestore:

#### Products Collection
```
products/{productId}
- name: string
- slug: string
- description: string
- price: number
- originalPrice: number (optional)
- images: array<string>
- category: string
- subcategory: string (optional)
- tags: array<string>
- stock: number
- rating: number
- reviewCount: number
- features: array<string>
- specifications: map<string, string>
- isFeatured: boolean
- isNew: boolean
- isBestseller: boolean
- createdAt: timestamp
- updatedAt: timestamp
```

#### Orders Collection
```
orders/{orderId}
- customerName: string
- customerEmail: string
- customerPhone: string
- customerAddress: string
- items: array (cart items)
- subtotal: number
- shipping: number
- tax: number
- total: number
- status: string (pending/processing/shipped/delivered/cancelled)
- paymentMethod: string (cod/online)
- createdAt: timestamp
- updatedAt: timestamp
```

#### Categories Collection
```
categories/{categoryId}
- name: string
- slug: string
- image: string
- productCount: number
```

### 5. Admin Setup

1. Enable Email/Password authentication in Firebase
2. Create an admin user in Firebase Authentication
3. Add the admin email to `ADMIN_EMAILS` in `.env.local`

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

### 7. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Project Structure

```
my-ecommerce/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── shop/              # Shop pages
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── order-success/     # Order success page
│   └── admin/             # Admin panel
│       ├── login/         # Admin login
│       ├── dashboard/     # Dashboard
│       ├── products/      # Product management
│       ├── orders/        # Order management
│       └── ...
├── components/            # React components
│   ├── ui/               # UI components (Button, Input, Modal, etc.)
│   ├── shop/             # Shop components
│   ├── admin/            # Admin components
│   ├── Navbar.tsx        # Navigation
│   ├── FloatingCartButton.tsx
│   └── QuickCartDrawer.tsx
├── context/              # React Context
│   ├── CartContext.tsx   # Shopping cart state
│   └── AdminAuthContext.tsx
├── lib/                  # Utilities
│   ├── utils.ts          # Helper functions
│   └── firebase/         # Firebase config & API
│       ├── config.ts
│       ├── products.ts
│       ├── orders.ts
│       └── categories.ts
├── types/                # TypeScript types
├── public/               # Static assets
└── styles/              # Global styles
```

## Customization

### Change Brand Name
Edit `app/layout.tsx` and `components/Navbar.tsx` to change "LuxeStore" to your brand name.

### Change Colors
Edit `tailwind.config.ts` to customize the color palette.

### Add Payment Gateway
Integrate Stripe, PayPal, or other payment providers in the checkout page.

## License

MIT License
