# 🚀 Quick Start Guide - Rentify

## Prerequisites Check
Before starting, verify you have Node.js installed:
```powershell
node --version
npm --version
```

If not installed:
1. Visit https://nodejs.org/
2. Download the **LTS version**
3. Install and restart your terminal
4. Verify again

## Installation Steps

### 1. Open PowerShell in Project Directory
```powershell
cd C:\Users\ASNa102\Downloads\nextjs
```

### 2. Install All Dependencies
```powershell
npm install
```
This will install:
- Next.js 15
- React 18
- Redux Toolkit
- Tailwind CSS
- TypeScript
- json-server
- Jest & Testing Library
- All other dependencies

**Wait for completion** (may take 2-5 minutes)

### 3. Start the Application
```powershell
npm run dev:all
```

This single command starts:
- **Next.js Dev Server** on http://localhost:3000
- **JSON Server API** on http://localhost:3001

## 🌐 Open Your Browser

Navigate to: **http://localhost:3000**

You should see the Rentify home page!

## 👤 Test Login

Click **Login** and use these credentials:

**Admin Account:**
- Email: `admin@rentify.com`
- Password: `admin123`

**Property Owner:**
- Email: `owner@example.com`
- Password: `owner123`

**Tenant:**
- Email: `tenant@example.com`
- Password: `tenant123`

## 🧪 Test the Features

1. **Browse Properties** - Click "Browse Properties" or "Properties" in navigation
2. **Filter Properties** - Use city, type, and price filters
3. **View Details** - Click any property card
4. **Book Appointment** - As a tenant, book a viewing
5. **Register** - Create a new account
6. **Test Responsive** - Resize browser window

## 🔧 Common Commands

```powershell
# Start development (both servers)
npm run dev:all

# Start only Next.js
npm run dev

# Start only JSON Server
npm run server

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

## 🛑 Stop the Servers

Press **Ctrl + C** in the PowerShell terminal

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 3001
npx kill-port 3001
```

### Clear Cache and Reinstall
```powershell
# Remove node_modules and reinstall
rm -r -force node_modules
rm -r -force .next
npm install
```

### TypeScript Errors
- These are **normal** before `npm install`
- They'll disappear after installation
- If they persist, restart VS Code

## 📁 Project Structure

```
Key Files to Know:
├── src/app/              → All pages
│   ├── page.tsx         → Home page
│   ├── login/           → Login page
│   ├── properties/      → Property pages
├── src/components/       → Reusable components
├── src/redux/           → State management
├── db.json              → Database (edit to add data)
└── README.md            → Full documentation
```

## 📝 Editing Data

To add/edit properties, users, or appointments:
1. Open `db.json`
2. Edit the JSON data
3. Save the file
4. JSON Server auto-reloads!

## 🎓 Learn More

- **Full Documentation**: See `README.md`
- **Project Summary**: See `PROJECT_SUMMARY.md`
- **API Docs**: See README.md → API Endpoints section

## ✅ Success Checklist

- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Servers running (`npm run dev:all`)
- [ ] Browser opened to localhost:3000
- [ ] Can see Rentify home page
- [ ] Can login with demo accounts
- [ ] Can browse properties
- [ ] Can view property details

## 🎉 You're All Set!

Your Rentify application is now running. Enjoy exploring the platform!

---

**Need Help?** Check README.md for detailed documentation.
