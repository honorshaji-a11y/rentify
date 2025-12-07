# Rentify - Property Rental Platform

A modern web application built with Next.js 15 that connects property owners with tenants, featuring role-based access for Tenants, Property Owners, and Admins.

## 🚀 Features

### For Tenants
- Browse and search rental properties with advanced filters
- View detailed property information with images and amenities
- Book appointments to view properties
- Track appointment status and history
- Internationalization support (English, Spanish, French)

### For Property Owners
- List and manage properties with images and details
- Edit or delete existing listings
- View and manage appointment requests from tenants
- Dashboard to track all properties and bookings

### For Admins
- Verify and manage all property listings
- Manage user accounts (tenants and owners)
- Oversee all appointments
- Remove inappropriate content

## 🛠️ Technology Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Redux Toolkit + React-Redux
- **Backend:** JSON Server (mock API)
- **Internationalization:** next-i18next
- **Testing:** Jest & React Testing Library
- **Image Optimization:** Next.js Image component
- **Rendering:** SSR, SSG, ISR, SWR

## 📁 Project Structure

```
nextjs/
├── src/
│   ├── app/                    # Next.js 15 App Router pages
│   │   ├── page.tsx           # Home page
│   │   ├── layout.tsx         # Root layout
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── properties/        # Property listing & details
│   │   ├── appointments/      # Appointment management
│   │   ├── owners/            # Owner dashboard
│   │   ├── admin/             # Admin panel
│   │   └── api/               # API routes
│   ├── components/            # Reusable components
│   │   ├── common/           # Header, Footer, Navigation
│   │   └── properties/       # Property-related components
│   ├── redux/                 # Redux store and slices
│   │   ├── store.ts          # Redux store configuration
│   │   ├── hooks.ts          # Typed hooks
│   │   ├── provider.tsx      # Redux provider
│   │   └── slices/           # Redux slices
│   ├── lib/                   # Utility functions
│   │   ├── api.ts            # API client
│   │   └── utils.ts          # Helper functions
│   ├── types/                 # TypeScript type definitions
│   ├── styles/                # Global styles
│   ├── i18n/                  # Internationalization files
│   ├── tests/                 # Test files
│   └── middleware.ts          # Auth & logging middleware
├── db.json                    # JSON Server database
├── next.config.js             # Next.js configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── jest.config.js             # Jest configuration
└── package.json               # Dependencies

```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- Download Node.js from: https://nodejs.org/

### Installation

1. **Install Node.js** (if not already installed)
   - Visit https://nodejs.org/
   - Download and install the LTS version
   - Verify installation: `node --version` and `npm --version`

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start JSON Server** (in a separate terminal)
   ```bash
   npm run server
   ```
   JSON Server will run on http://localhost:3001

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   Application will run on http://localhost:3000

5. **Start Both Concurrently** (recommended)
   ```bash
   npm run dev:all
   ```

## 👤 Demo Accounts

Use these credentials to test different user roles:

- **Admin:** 
  - Email: admin@rentify.com
  - Password: admin123

- **Property Owner:**
  - Email: owner@example.com
  - Password: owner123

- **Tenant:**
  - Email: tenant@example.com
  - Password: tenant123

## 📡 API Endpoints

The JSON Server provides the following endpoints:

### Users
- `GET /users` - Fetch all users
- `GET /users/:id` - Fetch user by ID
- `GET /users?email=EMAIL` - Fetch user by email
- `POST /users` - Create new user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Properties
- `GET /properties` - Fetch all properties
- `GET /properties/:id` - Fetch property by ID
- `GET /properties?ownerId=ID` - Get properties by owner
- `GET /properties?city=CITY` - Filter by city
- `GET /properties?highlight=true` - Get featured properties
- `POST /properties` - Create new property
- `PATCH /properties/:id` - Update property
- `DELETE /properties/:id` - Delete property

### Appointments
- `GET /appointments` - Fetch all appointments
- `GET /appointments/:id` - Get appointment by ID
- `GET /appointments?userId=ID` - Get user's appointments
- `GET /appointments?ownerId=ID` - Get owner's appointments
- `POST /appointments` - Create new appointment
- `PATCH /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment

## 🧪 Testing

Run tests with Jest and React Testing Library:

```bash
# Run tests in watch mode
npm test

# Run tests once (CI mode)
npm run test:ci
```

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🌍 Internationalization

The app supports three languages:
- English (en) - Default
- Spanish (es)
- French (fr)

Language selector is available in the header (to be implemented in UI).

## 🎨 Key Features Implementation

### Server-Side Rendering (SSR)
- Home page fetches featured properties server-side
- SEO-friendly with proper metadata

### Static Site Generation (SSG)
- Property detail pages can be pre-rendered
- Optimized for performance

### Image Optimization
- Next.js Image component with lazy loading
- Responsive images with proper sizing

### State Management
- Redux Toolkit for global state
- Typed hooks for type safety
- Slices for auth, properties, and appointments

### Middleware
- Request logging in development
- Authentication guards for protected routes
- Cache control headers

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🐛 Troubleshooting

### JSON Server not starting
- Make sure port 3001 is not in use
- Try: `npx kill-port 3001` then restart

### Next.js dev server issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### TypeScript errors
- Errors about missing dependencies will resolve after running `npm install`
- The project requires Node.js to be installed first

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [JSON Server Documentation](https://github.com/typicode/json-server)

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

---

**Built with ❤️ using Next.js 15**
