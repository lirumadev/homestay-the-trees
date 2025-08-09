# The Trees Damansara - Luxury Homestay Website

A modern, elegant website for The Trees Damansara luxury homestay in Malaysia, built with React.js, Next.js, and Tailwind CSS.

## 🌟 Features

- **Modern Design**: Elegant and luxurious design with earthy color palette
- **Responsive Layout**: Fully responsive across desktop, tablet, and mobile devices
- **Performance Optimized**: Lazy loading images, smooth transitions, and optimized bundle size
- **Interactive Components**: 
  - Sticky navigation header
  - Image gallery with lightbox
  - Contact form with WhatsApp integration
  - Smooth scroll animations
- **SEO Optimized**: Meta tags, structured data, and semantic HTML

## 🎨 Design System

### Color Palette
- **Primary**: Soft brown tones (#b07f4a, #9d6c3c, #835634)
- **Accent**: Beige and earth tones (#a4825a, #97724e, #7e5d43)
- **Earth**: Natural background colors (#afa084, #9b8c6f, #827560)

### Typography
- **Headers**: Playfair Display (serif)
- **Display**: DM Serif Display (serif)
- **Body**: Inter & Lato (sans-serif)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd homestay-the-trees
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
homestay-the-trees/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main homepage
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Rooms.tsx            # Room showcase
│   ├── Amenities.tsx        # Amenities display
│   ├── Gallery.tsx          # Image gallery
│   ├── Contact.tsx          # Contact form & info
│   ├── Footer.tsx           # Footer component
│   ├── LazyImage.tsx        # Optimized image component
│   └── LoadingSpinner.tsx   # Loading component
├── public/                  # Static assets
├── package.json
├── tailwind.config.js       # Tailwind CSS configuration
├── next.config.js           # Next.js configuration
└── tsconfig.json           # TypeScript configuration
```

## 🔧 Configuration

### WhatsApp Integration
Update the phone number in the following files:
- `components/Header.tsx`
- `components/Hero.tsx`
- `components/Rooms.tsx`
- `components/Contact.tsx`

Replace `+60123456789` with your actual WhatsApp business number.

### Contact Information
Update contact details in:
- `components/Footer.tsx`
- `components/Contact.tsx`

### Images
Replace placeholder images with actual property photos:
- Hero background image
- Room images
- Amenity photos
- Gallery images

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎯 SEO Features

- Meta tags for social media sharing
- Structured data markup
- Semantic HTML elements
- Optimized images with alt tags
- Fast loading times

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🔄 Future Enhancements

- **CMS Integration**: Add Sanity or Contentful for content management
- **Booking System**: Integrate with booking platforms
- **Multi-language**: Support for multiple languages
- **Reviews Integration**: Connect with Google Reviews or TripAdvisor
- **Analytics**: Add Google Analytics or similar

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Language**: TypeScript
- **Deployment**: Vercel

## 📞 Support

For technical support or customization requests, please contact the development team.

## 📄 License

This project is proprietary and confidential. All rights reserved.