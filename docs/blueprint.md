# **App Name**: নেতাverse.ai

## Core Features:

- Role-Based Access: User authentication and role management, supporting multiple roles such as MP, MLA, and Data Operator, with Firebase Auth and Firestore.
- Multilingual Support: Enable selection of a preferred language using i18next. Includes voice input using Whisper STT and voice output using ElevenLabs TTS for Assamese, enhancing accessibility.
- Constituency Overview: MyConstituency Dashboard to display key metrics related to schemes, voter sentiment, and development work within a political leader's constituency, pulling data from Firestore and supporting offline viewing.
- Sentiment Analysis: Analyze sentiment using scraped Assamese media and WhatsApp exports, triggering alerts based on defined sentiment thresholds.
- AI Manifesto Generator: Allowing the LLM to tool using GPT-4o, generate 10-page PDF manifesto based on voice input (Whisper), including vision bullets and slogans in Assamese/English, for use in political campaigns.
- BirodhiBot™: The LLM will tool to transcribe uploaded media using Whisper, summarize the content, and generate counterpoints, including draft tweets in Assamese slang, using GPT-4o to empower politicians.
- Subscription System: Subscription system with multiple tiers (Free, ₹499, ₹1499, ₹2999, ₹4999), managed in Firestore, locking advanced modules based on subscription level, and integrated with Razorpay or Stripe for recurring billing.

## Style Guidelines:

- Primary color: Deep indigo (#4B0082) to convey sophistication and trust, reflecting Assam's rich cultural heritage and the gravitas of political leadership.
- Background color: Light lavender (#E6E6FF), a desaturated variant of indigo, for a calming and professional backdrop that ensures readability and focus.
- Accent color: Rich purple (#A020F0), an analogous color to deep indigo, adds vibrancy and highlights key interactive elements without overwhelming the user.
- Headline font: 'Poppins', sans-serif, offering a modern, precise feel for headlines and key UI elements; Body font: 'PT Sans', sans-serif, a humanist typeface that adds a touch of warmth to the design while remaining highly readable; Note: currently only Google Fonts are supported.
- Code font: 'Source Code Pro' for displaying code snippets.
- Clean, modern icons to represent different modules and actions, ensuring ease of navigation and visual clarity.
- Mobile-first layout with a bottom navigation bar for easy access to primary modules, optimized for rural users with limited bandwidth.