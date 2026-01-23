# Barnabas Michael - Portfolio Website

A modern, professional portfolio website showcasing Product Strategy, AI Operations, and Data Governance expertise. Built with React, TypeScript, and Vite for optimal performance and developer experience.

## 🚀 Features

- **Interactive Case Studies**: Detailed project showcases with modal views and dedicated detail pages
- **AI-Powered Assistant**: Integrated Gemini AI assistant for interactive engagement
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Performance Optimized**: Fast loading times with Vite's build optimization
- **Type-Safe**: Full TypeScript implementation for robust code quality

## 🛠️ Tech Stack

- **Framework**: React 19.2.3
- **Language**: TypeScript 5.8.2
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Integration**: Google Gemini AI (@google/genai)
- **Routing**: Client-side routing for multi-page navigation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd barnabas-michael-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   > **Note**: The AI Assistant feature requires a valid Gemini API key. You can obtain one from [Google AI Studio](https://makersuite.google.com/app/apikey).

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## 📁 Project Structure

```
barnabas-michael-portfolio/
├── components/          # React components
│   ├── About.tsx       # About section component
│   ├── AIAssistant.tsx # AI chat assistant
│   ├── Contact.tsx     # Contact section
│   ├── Footer.tsx      # Footer component
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero/landing section
│   ├── Projects.tsx    # Projects showcase
│   └── Skills.tsx      # Skills section
├── pages/              # Page components
│   ├── AboutPage.tsx
│   ├── CaseStudiesPage.tsx
│   ├── ContactPage.tsx
│   ├── Home.tsx
│   └── ProjectDetailPage.tsx
├── services/           # Service modules
│   └── geminiService.ts # Gemini AI integration
├── images/             # Static images
├── constants.tsx       # Project data and constants
├── types.ts           # TypeScript type definitions
├── App.tsx            # Main application component
├── index.tsx          # Application entry point
└── vite.config.ts     # Vite configuration
```

## 🎨 Key Sections

- **Hero**: Introduction and call-to-action
- **About**: Professional background and expertise
- **Projects**: Detailed case studies with metrics and outcomes
- **Skills**: Professional stack and competencies
- **Contact**: Contact information and social links
- **AI Assistant**: Interactive AI-powered assistant

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key for AI Assistant | Yes (for AI features) |

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The production build will be generated in the `dist/` directory.

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your `GEMINI_API_KEY` in the environment variables section
4. Deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to Netlify
3. Add `GEMINI_API_KEY` in Netlify's environment variables

## 🎯 Project Highlights

This portfolio showcases:

- **AI Operations**: Case studies on AI-driven compliance and automation
- **Master Data Management**: Data governance and integrity solutions
- **Product Strategy**: Strategic consulting and product development
- **B2B Solutions**: Enterprise-level system implementations

## 📝 License

This project is private and proprietary.

## 👤 Author

**Barnabas Michael**

- Portfolio: [barnabasmichael.com](https://barnabasmichael.com)
- LinkedIn: [barnabas-michael](https://www.linkedin.com/in/barnabas-michael/)
- Email: barnee@zohomail.eu

---

Built with ❤️ using React, TypeScript, and Vite
