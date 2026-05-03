#!/bin/bash
# Quick Setup Script for Enterprise IT Website

echo "🚀 Setting up Enterprise IT Website..."

# Check Node.js version
node_version=$(node -v)
echo "✓ Node.js version: $node_version"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Show completion
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo ""
echo "1️⃣  Start development server:"
echo "   npm run dev"
echo ""
echo "2️⃣  Open in browser:"
echo "   http://localhost:5173"
echo ""
echo "3️⃣  Access admin panel:"
echo "   Click 'Admin' in navigation or go to #/admin"
echo "   Email: admin@astracore.io"
echo "   Password: demo123"
echo ""
echo "4️⃣  Build for production:"
echo "   npm run build"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Comprehensive guide"
echo "   - QUICK_START.md - 2-minute setup"
echo "   - COMPLETION_CHECKLIST.md - What's included"
echo "   - CHANGES_SUMMARY.md - All improvements"
echo ""
echo "🎉 Ready to impress clients!"
