#!/bin/bash

# Chat App - Complete Project Verification Script
# This script verifies all necessary files have been created

echo "🔍 Verifying Chat App Project Structure..."
echo ""

# Array of critical files that must exist
files=(
  "package.json"
  "README.md"
  "INSTALLATION.md"
  "DEVELOPMENT.md"
  "PROJECT_STRUCTURE.md"
  ".gitignore"
  "setup.sh"
  "setup.bat"
  "electron/main.js"
  "electron/preload.js"
  "electron/README.md"
  "frontend/package.json"
  "frontend/public/index.html"
  "frontend/tailwind.config.js"
  "frontend/postcss.config.js"
  "frontend/electron-builder.json"
  "frontend/src/App.js"
  "frontend/src/App.css"
  "frontend/src/index.js"
  "frontend/src/index.css"
  "frontend/src/services/api.js"
  "frontend/src/pages/Login.js"
  "frontend/src/pages/Register.js"
  "frontend/src/pages/Chat.js"
  "frontend/src/pages/Chat.css"
  "frontend/src/components/ChatWindow.js"
  "frontend/src/components/ChatWindow.css"
  "frontend/src/components/UserList.js"
  "frontend/src/components/UserList.css"
  "frontend/src/components/ConfirmDialog.js"
  "frontend/src/components/ConfirmDialog.css"
  "frontend/src/components/Toast.js"
  "frontend/src/components/Toast.css"
  "backend/package.json"
  "backend/.env.example"
  "backend/src/db.js"
  "backend/src/server.js"
  "backend/src/middleware/auth.js"
  "backend/src/routes/auth.js"
  "backend/src/routes/users.js"
  "backend/src/routes/chats.js"
  "database/schema.sql"
  "database/README.md"
  ".github/workflows/build-release.yml"
)

# Check each file
found=0
missing=0

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "✅ $file"
    ((found++))
  else
    echo "❌ $file"
    ((missing++))
  fi
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Summary: $found files found, $missing missing"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ $missing -eq 0 ]; then
  echo "✅ All files created successfully!"
  echo ""
  echo "📖 Next Steps:"
  echo "1. Run: chmod +x setup.sh"
  echo "2. Run: ./setup.sh"
  echo "3. Edit: backend/.env"
  echo "4. Run: mysql -u root -p < database/schema.sql"
  echo "5. Run: npm run electron-dev"
else
  echo "⚠️  Some files are missing. Please create them manually."
fi
