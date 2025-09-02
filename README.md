# NikZ Identity - Digital Business Card Platform

## Overview

NikZ Identity is a modern, premium, and responsive mobile-first web application that allows users to create and share personal business QR codes that save directly to contacts on Android and iOS devices.

## Features

### 🔐 Authentication
- Microsoft SSO integration with MSAL
- Enterprise branding and professional design
- Secure sign-in with Azure Active Directory

### 👤 Profile Management  
- Clean digital business card interface
- Profile fields: name, photo, phone, email, LinkedIn, company, address
- Secure profile editor with field-level protection
- Real-time profile updates with offline caching

### 📱 QR Code Generation
- Large, scannable QR codes with vCard format
- Download, Share, and Save Contact options
- Cross-platform compatibility (iOS/Android)
- High-quality QR code generation

### 🔒 Security & Privacy
- Token-based API authentication
- Secure data encryption
- Offline data caching with PWA support
- Privacy-first design

### 📱 Mobile-First Design
- Native iOS/Android feel
- Responsive glassmorphism UI
- Smooth animations and transitions
- Touch-optimized interactions

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Authentication**: Azure MSAL (Microsoft Authentication Library)
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **QR Generation**: QRCode.js
- **PWA**: next-pwa for offline capabilities
- **Icons**: React Icons (Feather Icons)
- **TypeScript**: Full type safety

## Design System

### Colors
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Secondary**: Green palette for accents
- **Accent**: Purple/teal gradients for highlights

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300-800 range for hierarchy

### Components
- **Glass morphism**: Frosted glass effects with backdrop blur
- **Neumorphism**: Subtle depth with soft shadows
- **Rounded design**: Consistent 16-32px border radius
- **Micro-interactions**: Hover states and loading animations

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd nikz_identity
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env.local` file:
```env
NEXT_PUBLIC_AZURE_CLIENT_ID=your_azure_client_id
NEXT_PUBLIC_AZURE_AUTHORITY=https://login.microsoftonline.com/your_tenant_id
```

4. **Run development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main page component
├── components/
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Main app screens
│   └── ui/                # Reusable UI components
├── contexts/              # React Context providers
│   ├── AuthContext.tsx   # Authentication state
│   └── ProfileContext.tsx # Profile management
├── lib/                   # Utilities and configurations
└── styles/               # Global styles and Tailwind config
```

## Key Features Implementation

### PWA Capabilities
- **Offline Support**: Service worker caches API responses
- **App-like Experience**: Standalone display mode
- **Install Prompt**: Add to home screen functionality
- **Background Sync**: Offline changes sync when online

### QR Code Integration
- **vCard Format**: Standard contact format for universal compatibility
- **High Resolution**: 300x300px with error correction
- **Multiple Actions**: Download PNG, Share via Web Share API, Save as .vcf

### Responsive Design
- **Mobile-first**: Optimized for 320px+ screens
- **Touch Friendly**: 44px minimum touch targets
- **Adaptive Layout**: Fluid typography and spacing
- **Performance**: Optimized images and lazy loading

## Deployment

### Vercel (Recommended)
1. Connect repository to Vercel
2. Set environment variables
3. Deploy with automatic SSL and CDN

### Azure Static Web Apps
1. Configure Azure Static Web Apps
2. Set up CI/CD pipeline
3. Configure custom domain and SSL

## Browser Support

- **iOS Safari**: 14.0+
- **Chrome**: 90+
- **Firefox**: 88+
- **Edge**: 90+
- **Samsung Internet**: 15.0+

## Security Considerations

- HTTPS enforced in production
- CSP headers for XSS protection
- Secure cookie handling
- Token refresh handling
- Input validation and sanitization

## Performance

- Lighthouse Score: 95+ on mobile
- Core Web Vitals optimized
- Image optimization with Next.js
- Code splitting and lazy loading
- Efficient bundle size (~200KB gzipped)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes following the design system
4. Test on mobile devices
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ for modern digital networking