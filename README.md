# LinkedIn Post Creator

An AI-powered tool that generates high-quality, engaging LinkedIn posts based on your chosen voice, target audience, and topic.

## ✨ Features

- **7 Voice/Tone Options** - Professional, Thought Leader, Conversational, Inspirational, Educational, Bold & Provocative, Storytelling
- **Audience Targeting** - Customize content for your specific target persona
- **Topic-Based Generation** - Enter any industry trend or topic
- **Length Control** - Short (80-120 words), Medium (150-200 words), Long (280-350 words)
- **One-Click Copy** - Copy generated posts to clipboard instantly
- **Regenerate** - Generate new variations with one click
- **Modern UI** - Clean interface with loading states and animations

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| AI | Google Gemini 2.5 Flash |
| Icons | Lucide React |

## 📋 Prerequisites

- **Node.js 18+** installed
- **Gemini API key** (free tier available)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Deepak0yadav/linkedin-post-creator.git
cd linkedin-post-creator
```

### 2. Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated key

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
```

Create a file named `.env` with:

```
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

### 4. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd ../client
npm install
```

### 5. Run the Application

Open **two terminal windows**:

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```

Open http://localhost:5173 in your browser.

## 📁 Project Structure

```
linkedin-post-creator/
├── client/                    # React frontend
│   ├── src/
│   │   ├── App.jsx           # Main application
│   │   ├── index.css         # Tailwind styles
│   │   └── main.jsx          # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Express backend
│   ├── routes/
│   │   └── generate.js       # API endpoint
│   ├── utils/
│   │   └── promptBuilder.js  # Prompt engineering
│   ├── index.js              # Server entry
│   ├── package.json
│   └── .env                  # Environment variables
│
└── README.md
```

## 🎯 API Endpoint

### POST /api/generate

**Request:**
```json
{
  "tone": "professional",
  "audience": "startup founders",
  "topic": "The future of AI",
  "length": "medium"
}
```

**Response:**
```json
{
  "success": true,
  "post": "Generated LinkedIn post...",
  "metadata": {
    "tone": "professional",
    "audience": "startup founders",
    "topic": "The future of AI",
    "length": "medium"
  }
}
```

## 🎨 Available Options

**Tones:**
- Professional - Polished & business-focused
- Thought Leader - Expert insights & data-driven
- Conversational - Warm, relatable & engaging
- Inspirational - Motivating & empowering
- Educational - Informative & actionable
- Bold & Provocative - Challenges conventional thinking
- Storytelling - Personal narratives & lessons

**Lengths:**
- Short (80-120 words)
- Medium (150-200 words)
- Long (280-350 words)

## 📝 License

MIT License
