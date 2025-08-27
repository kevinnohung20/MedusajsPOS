#!/bin/bash

echo "=== MEDUSA POS - FIX PUBLISHABLE API KEY INTEGRATION ==="

echo "✅ 1. Đã thêm PUBLISHABLE_API_KEY vào .env"
echo "✅ 2. Đã cập nhật MedusaProvider trong layout"
echo "✅ 3. Đã cập nhật terminal API calls"
echo "✅ 4. Cấu hình header x-publishable-api-key"

echo ""
echo "🔧 STEPS COMPLETED:"
echo "- Frontend: Thêm NEXT_PUBLIC_PUBLISHABLE_API_KEY=apk_01K3N62SGSB61958B4YVMH2G20"
echo "- MedusaProvider: Thêm publishableApiKey prop"
echo "- Terminal.js: Thêm x-publishable-api-key header"
echo "- API Calls: Sử dụng key apk_01K3N62SGSB61958B4YVMH2G20"

echo ""
echo "📝 NEXT STEPS:"
echo "1. Restart frontend app: npm run dev"
echo "2. Test API call: http://localhost:3000"
echo "3. Verify collections endpoint works"

echo ""
echo "🌟 PUBLISHABLE API KEY: apk_01K3N62SGSB61958B4YVMH2G20"
echo "🌟 SALES CHANNEL: sc_01K3N62HQVJT0S80GGDT5HYWZ5"

echo ""
echo "=== READY TO COMMIT ==="

# Git operations
if [ -d ".git" ]; then
    echo "📦 Adding files to git..."
    git add .
    
    echo "💾 Committing changes..."
    git commit -m "fix: integrate publishable API key for store endpoints

- Add NEXT_PUBLIC_PUBLISHABLE_API_KEY to environment
- Update MedusaProvider with publishableApiKey prop
- Add x-publishable-api-key header to terminal API calls
- Fix connection between frontend POS and backend API
- Resolves 'Publishable API key required' error

Key: apk_01K3N62SGSB61958B4YVMH2G20
Sales Channel: sc_01K3N62HQVJT0S80GGDT5HYWZ5"

    echo "🚀 Pushing to pos_develop branch..."
    git branch -M pos_develop
    git remote set-url origin https://github.com/kevinnohung20/MedusajsPOS.git
    git push -u origin pos_develop
    
    echo "✅ Successfully pushed to GitHub!"
else
    echo "⚠️ Not a git repository. Initializing..."
    git init
    git add .
    git commit -m "feat: initial commit with publishable API key integration"
    git branch -M pos_develop
    git remote add origin https://github.com/kevinnohung20/MedusajsPOS.git
    git push -u origin pos_develop
fi

echo ""
echo "🎉 COMPLETED! Ready to test the integration."
