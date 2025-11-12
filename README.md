# The What If...? Simulator 🔮

An immersive web application that takes two potential life choices and shows you detailed, realistic simulations of what your life would be like five years down the road with each choice.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38bdf8)

## ✨ Features

- **Interactive Choice Input**: Enter two different life paths you're considering
- **AI-Powered Scenario Generation**: Simulates realistic outcomes based on your choices
- **Immersive Presentation**: Experience your futures through cinematic, video-like timelines
- **Life Metrics Visualization**: See how different choices affect happiness, career, relationships, health, wealth, and fulfillment
- **Timeline Exploration**: Watch key life events unfold over a 5-year period
- **Side-by-Side Comparison**: Compare both scenarios to make informed decisions
- **Smooth Animations**: Powered by Framer Motion for a polished, engaging experience

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/IamWheelze/The-What-If...-Simulator.git
cd The-What-If...-Simulator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎮 How to Use

1. **Start**: Click "Start Your Simulation" on the home page
2. **Enter Choices**: Describe two different life paths you're considering
   - Example: "Take the corporate job" vs "Start my own business"
3. **Watch Scenarios**: Experience immersive simulations of both futures
4. **Compare Results**: Review metrics and timelines side-by-side
5. **Make Your Decision**: Use the insights to inform your real-life choice

## 🏗️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Deployment**: Optimized for [Vercel](https://vercel.com)

## 📁 Project Structure

```
The-What-If...-Simulator/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles
│   └── simulator/
│       └── page.tsx        # Main simulator interface
├── components/
│   ├── ChoiceInput.tsx     # Choice input form
│   ├── ScenarioPlayer.tsx  # Scenario presentation component
│   └── LoadingScreen.tsx   # Loading animation
├── lib/
│   └── scenarioGenerator.ts # Scenario generation logic
├── types/
│   └── index.ts            # TypeScript type definitions
└── public/                 # Static assets
```

## 🔧 Configuration

### Environment Variables (Optional)

For production use with real AI APIs, create a `.env.local` file:

```env
# OpenAI API (for enhanced scenario generation)
OPENAI_API_KEY=your_openai_api_key

# Anthropic Claude API (alternative)
ANTHROPIC_API_KEY=your_anthropic_api_key
```

## 🎨 Customization

### Modify Scenario Generation

Edit `lib/scenarioGenerator.ts` to:
- Integrate real AI APIs (OpenAI GPT-4, Anthropic Claude)
- Adjust timeline event generation
- Customize metrics calculation
- Add more life categories

### Update Styling

- Modify `tailwind.config.ts` for theme customization
- Edit `app/globals.css` for global styles
- Adjust component-level styles in individual files

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Configure environment variables (if using AI APIs)
4. Deploy!

### Build for Production

```bash
npm run build
npm run start
```

## 🛠️ Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Integration with real AI APIs (OpenAI, Anthropic)
- [ ] Image generation for visual storytelling (DALL-E, Midjourney)
- [ ] User accounts to save simulations
- [ ] Share scenarios on social media
- [ ] More detailed life categories and metrics
- [ ] Export scenarios as PDF reports
- [ ] Mobile app version
- [ ] Multi-language support

## ⚠️ Disclaimer

This application is designed for entertainment and reflection purposes only. The scenarios generated are simulations based on general patterns and should not be considered as predictions or professional advice. Always consult with qualified professionals (career counselors, financial advisors, therapists, etc.) when making important life decisions.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by the concept of multiverse decision-making
- Built with modern web technologies
- Designed to help people make more thoughtful life choices

## 📧 Contact

Project Link: [https://github.com/IamWheelze/The-What-If...-Simulator](https://github.com/IamWheelze/The-What-If...-Simulator)

---

Made with ❤️ to help you explore the paths not taken
