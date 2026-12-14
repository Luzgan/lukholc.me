# Łukasz Holc - Personal Portfolio

A modern, responsive personal portfolio website built with Node.js, Express, and Tailwind CSS. Features beautiful animations, excellent UX, and a professional design that showcases my work as a full-stack developer.

Due to the nature of portfolio and rather small scope of project, I have decided to keep it without any js framework.

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Tailwind CSS
- **Animations**: AOS (Animate On Scroll)
- **Fonts**: Inter & Poppins (Google Fonts)

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd lukholc-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Build CSS**

   ```bash
   npm run build:css
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 Customization

### Personal Information

Update the following files with your personal details:

- `public/index.html` - Main content, personal info, contact details
- `server.js` - Server configuration (the contact form is sent by the shared contact-relay service, which nginx forwards `/api/contact` to)

### Styling

- `tailwind.config.js` - Custom colors, fonts, and animations
- `public/css/input.css` - Custom CSS components and utilities

## 🔧 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run build` - Build CSS files
- `npm run build:css` - Build and watch CSS files

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you need help or have questions, create an issue in the repository.

If you find this project useful, consider supporting me:

[![Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/lukaszholc)
