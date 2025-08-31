#!/bin/bash
# EchoLoom Setup Script

# Install dependencies
npm install next react react-dom tailwindcss postcss autoprefixer framer-motion mongoose next-auth bcrypt jsonwebtoken multer axios zustand

# Initialize TailwindCSS
npx tailwindcss init -p

# Create .env.local with MongoDB connection string
if [ ! -f .env.local ]; then
  echo "MONGODB_URI=mongodb://localhost:27017/echoloom" > .env.local
fi

# Start development server
echo "Starting Next.js dev server..."
npm run dev
