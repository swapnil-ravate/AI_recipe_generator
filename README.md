# IndianBites 🇮🇳

> AI-Powered Recipe Discovery Platform with authentic Indian cuisine focus

A modern **Next.js 15** web app featuring **AI recipe generation**, smart search, dark mode, and seamless recipe management.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

---

## ✨ Features

- **🇮🇳 Indian & Global Recipes** - Browse 1000+ recipes with special Indian cuisine focus
- **🤖 AI Recipe Generator** - Generate custom recipes using OpenAI GPT
- **🔍 Smart Search & Filters** - Search by name, ingredients, or category
- **💾 Recipe Library** - Save and manage your favorite recipes
- **🛒 Grocery Lists** - Auto-generate shopping lists from recipes
- **🌙 Dark Mode** - Toggle themes with localStorage persistence
- **⚡ Professional UX** - Skeleton loading, toast notifications, error boundaries
- **📱 Fully Responsive** - Mobile-first design

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment (optional - works without API keys)
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS with CSS Variables
- **APIs**: TheMealDB (free), OpenAI GPT (optional)
- **Icons**: Lucide React
- **State**: React Context API + Hooks

---

## 📁 Project Structure

```
app/
├── api/              # API routes (TheMealDB & OpenAI)
├── browse/           # Browse recipes page
├── generate/         # AI recipe generator
├── recipe/[id]       # Recipe details page
├── recipes/          # Saved recipes library
├── grocery/          # Grocery list manager
├── planner/          # Meal planner
└── signin/signup/    # Authentication pages

components/
├── Navbar.tsx        # Navigation with theme toggle
├── RecipeCard.tsx    # Recipe display card
├── RecipeSkeleton.tsx # Loading skeleton
├── RatingStars.tsx   # Star ratings
└── Toast.tsx         # Notifications

contexts/
└── ThemeContext.tsx  # Dark mode provider

lib/
├── types.ts          # TypeScript types
└── storage.ts        # LocalStorage utilities
```

---

## 🔑 Environment Variables

```env
# Optional - For AI recipe generation
OPENAI_API_KEY=your_key_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Note**: App works without API keys! TheMealDB is free and requires no authentication.

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Manual
```bash
npm run build
npm start
```

---

## 🎯 Key Features Showcase

- **Dark Mode**: Context-based theme with localStorage
- **API Integration**: TheMealDB + OpenAI with error handling
- **Professional Loading**: Skeleton screens instead of spinners
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first approach

---

## 📄 License

MIT License - Free for learning and portfolio use!

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ using Next.js and AI

</div>
