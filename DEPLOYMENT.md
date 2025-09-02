# 🚀 NikZ Identity - Deployment Guide

## Quick Start

### Local Development
```bash
# Clone the repository
git clone <your-repo-url>
cd nikz_identity

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Configure Azure SSO (see below)
# Edit .env.local with your Azure credentials

# Start development server
npm run dev

# Visit http://localhost:3000
```

## Environment Configuration

### Required Azure Setup

1. **Create Azure App Registration**:
   - Go to Azure Portal > App Registrations
   - Create new registration
   - Set redirect URI: `http://localhost:3000` (dev) or your production domain
   - Note down Application (client) ID

2. **Configure Authentication**:
   - Enable "Access tokens" and "ID tokens"
   - Add platform configuration for Single-page application
   - Set redirect URIs for all environments

3. **Update Environment Variables**:
```bash
# .env.local
NEXT_PUBLIC_AZURE_CLIENT_ID=your_azure_client_id_here
NEXT_PUBLIC_AZURE_AUTHORITY=https://login.microsoftonline.com/common
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Production Deployment

### Option 1: Vercel (Recommended)

1. **Connect Repository**:
   - Import project in Vercel dashboard
   - Connect your GitHub repository
   - Set build command: `npm run build`

2. **Environment Variables**:
   ```
   NEXT_PUBLIC_AZURE_CLIENT_ID=your_production_client_id
   NEXT_PUBLIC_AZURE_AUTHORITY=https://login.microsoftonline.com/your_tenant_id
   NEXT_PUBLIC_APP_URL=https://your-domain.com
   ```

3. **Domain Configuration**:
   - Add custom domain in Vercel settings
   - Update Azure redirect URIs with production domain
   - Verify SSL certificate is active

### Option 2: Azure Static Web Apps

1. **Create Static Web App**:
   ```bash
   az staticwebapp create \
     --name nikz-identity \
     --resource-group your-rg \
     --source https://github.com/yourusername/nikz_identity \
     --location eastus2 \
     --branch main \
     --app-location "/" \
     --output-location "out"
   ```

2. **Build Configuration** (`.github/workflows/azure-static-web-apps.yml`):
   ```yaml
   name: Azure Static Web Apps CI/CD
   
   on:
     push:
       branches: [ main ]
   
   jobs:
     build_and_deploy_job:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - name: Build and Deploy
           uses: Azure/static-web-apps-deploy@v1
           with:
             azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
             app_location: "/"
             output_location: ".next"
   ```

## Production Checklist

### Security
- [ ] HTTPS enabled and enforced
- [ ] Azure SSO configured for production domain
- [ ] Environment variables secured
- [ ] API endpoints protected
- [ ] CSP headers configured

### Performance
- [ ] Bundle analyzed (`npm run analyze`)
- [ ] Images optimized
- [ ] Fonts preloaded
- [ ] Lighthouse score >90 mobile
- [ ] PWA features tested

### PWA
- [ ] Manifest.json configured
- [ ] Service worker registered
- [ ] Icons generated (192x192, 512x512)
- [ ] Install prompt working
- [ ] Offline functionality tested

### Testing
- [ ] Cross-browser testing (iOS Safari, Chrome, Firefox)
- [ ] Mobile device testing
- [ ] Network conditions (offline, slow 3G)
- [ ] Authentication flow complete
- [ ] QR code generation working

## Monitoring & Analytics

### Performance Monitoring
```javascript
// Add to layout.tsx for production
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Error Tracking
```bash
# Install Sentry (optional)
npm install @sentry/nextjs

# Configure in sentry.config.js
```

## Custom Domain Setup

### DNS Configuration
```dns
# Add CNAME record
www.yourdomaain.com -> your-app.vercel.app

# Add A records for apex domain
@ -> 76.76.19.61
@ -> 76.76.19.62
```

### SSL Certificate
- Automatic with Vercel/Azure
- Verify with SSL checker tools
- Update Azure redirect URIs with HTTPS

## Backup & Recovery

### Database Backup (if using external DB)
```bash
# Automated daily backups
# Store in Azure Blob Storage or AWS S3
```

### Source Code
- GitHub repository as source of truth
- Protected main branch
- Required pull request reviews
- Automated testing on PRs

## Scaling Considerations

### CDN Configuration
- Static assets served from CDN
- Image optimization enabled
- Proper cache headers set
- Geographic distribution

### API Limits
- Rate limiting implemented
- Authentication required
- Monitor usage patterns
- Scale based on demand

## Troubleshooting

### Common Issues

1. **Azure SSO not working**:
   - Check redirect URIs in Azure portal
   - Verify client ID in environment variables
   - Ensure HTTPS in production

2. **PWA not installing**:
   - Verify manifest.json accessibility
   - Check service worker registration
   - Ensure HTTPS enabled

3. **QR codes not generating**:
   - Check browser compatibility
   - Verify vCard format
   - Test different QR scanner apps

4. **Slow loading**:
   - Analyze bundle size
   - Optimize images
   - Enable compression
   - Use CDN for static assets

### Debug Commands
```bash
# Analyze bundle
npm run build
npm run analyze

# Check lighthouse scores
npx lighthouse http://localhost:3000 --view

# PWA audit
npx lighthouse http://localhost:3000 --only-categories=pwa --view

# Performance profiling
npm run build
npm start
# Open DevTools > Performance tab
```

## Support & Maintenance

### Regular Updates
- [ ] Dependencies updated monthly
- [ ] Security patches applied immediately  
- [ ] Performance monitoring weekly
- [ ] User feedback reviewed

### Health Checks
- [ ] Uptime monitoring (99.9% SLA)
- [ ] Performance alerts (<3s load time)
- [ ] Error rate monitoring (<1% error rate)
- [ ] SSL certificate renewal automated

---

## 📞 Support

For deployment issues:
1. Check this deployment guide
2. Review error logs in deployment platform
3. Test locally first
4. Check environment variables
5. Verify Azure SSO configuration

**Happy Deploying! 🎉**

---

*NikZ Identity - Professional Digital Business Cards*
