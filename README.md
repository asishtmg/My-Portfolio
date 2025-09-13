# Portfolio Website - Lhachhen Wanjyu Lama

A modern, responsive portfolio website built with React.js and Tailwind CSS, featuring dark/light mode toggle, smooth animations, and a comprehensive project showcase.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent localStorage
- **Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Project Showcase**: Detailed project pages with multiple images and descriptions
- **Contact Form**: EmailJS integration for direct email communication
- **Smooth Animations**: Framer Motion for engaging user interactions
- **SEO Optimized**: Semantic HTML and proper meta tags
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠️ Tech Stack

- **Frontend**: React.js, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Email Service**: EmailJS
- **Build Tool**: Vite

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/lhachhen/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### EmailJS Setup

1. **Create EmailJS Account**
   - Go to [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account

2. **Configure Email Service**
   - Add your email service (Gmail, Outlook, etc.)
   - Create an email template
   - Get your Service ID, Template ID, and Public Key

3. **Update Contact Component**
   Replace the placeholder values in `src/components/Contact.jsx`:
   ```javascript
   const SERVICE_ID = 'your_service_id';
   const TEMPLATE_ID = 'your_template_id';
   const PUBLIC_KEY = 'your_public_key';
   ```

### Serverless Function Alternative

If you prefer using a serverless function instead of EmailJS:

1. **Create API endpoint** (example using Vercel):
   ```javascript
   // api/contact.js
   import nodemailer from 'nodemailer';
   
   export default async function handler(req, res) {
     if (req.method === 'POST') {
       const { name, email, phone, message } = req.body;
       
       // Configure nodemailer with your email service
       const transporter = nodemailer.createTransporter({
         // Your email configuration
       });
       
       try {
         await transporter.sendMail({
           from: email,
           to: 'shreejanlama0@gmail.com',
           subject: `Portfolio Contact from ${name}`,
           html: `
             <h2>New Contact Form Submission</h2>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Message:</strong> ${message}</p>
             <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
           `
         });
         
         res.status(200).json({ message: 'Email sent successfully' });
       } catch (error) {
         res.status(500).json({ error: 'Failed to send email' });
       }
     }
   }
   ```

## 🎨 Customization

### Personal Information

Update your details in the following files:

1. **About Information**: `src/data/about.json`
2. **Education**: `src/data/education.json`
3. **Skills**: `src/data/skills.json`
4. **Projects**: `src/data/projects.json`

### Theme Colors

Modify theme colors in `tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          // Your custom colors
        }
      }
    }
  }
}
```

### CV Download

Replace `public/cv-lhachhen-lama.pdf` with your actual CV file.

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure build settings (auto-detected)
   - Deploy

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `dist` folder to [netlify.com](https://netlify.com)
   - Or connect your GitHub repository

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

## 📱 Responsive Design

The website is optimized for:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Optimized images with alt text
- Clean URLs with React Router
- Fast loading with Vite optimization

## ♿ Accessibility Features

- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast color schemes
- Screen reader compatible
- Focus indicators for all interactive elements

## 🧪 Testing

Run tests with:
```bash
npm run test
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

**Lhachhen Wanjyu Lama**
- Email: shreejanlama0@gmail.com
- Phone: +977-9701276020
- Location: Sindhupalchok, Nepal

---

⭐ If you found this project helpful, please consider giving it a star on GitHub!# My-Portfolio
# My-Portfolio
