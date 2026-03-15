# MemoryLens 🧠✨

> Transform your images and videos into captivating AI-generated stories, captions, tags, and deep analysis — powered by Google Gemini 2.5 Flash.

![MemoryLens Banner](https://img.shields.io/badge/MemoryLens-AI%20Media%20Studio-A259FF?style=for-the-badge&logo=google&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![Gemini](https://img.shields.io/badge/Google-Gemini%202.5%20Flash-4285F4?style=for-the-badge&logo=google)

---

## 🌟 Features

- 📤 **Upload up to 5 images or videos** at once via drag & drop or file browser
- 📖 **Generate Story** — Weaves a creative narrative from your media
- 💬 **Write Caption** — Crafts perfect social media captions with emojis and hashtags
- 🏷️ **Generate Tags** — Extracts relevant keywords and hashtags
- 🔍 **Deep Analyze** — Detailed breakdown of objects, colors, emotions, and scenes
- 📋 **Copy to Clipboard** — Instantly copy any generated output
- 🌙 **Stunning Dark UI** — Glassmorphism design with smooth animations

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey) (free)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SahithyaKedala/MemoeryLens.git
   cd MemoeryLens
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**

   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_api_key_here
   PORT=3000
   ```

4. **Run the application**
   ```bash
   npm start
   ```

5. **Open in browser**

   Navigate to `http://localhost:3000`

---

## 🎮 How to Use

1. **Upload Media** — Drag & drop up to 5 images/videos, or click to browse
2. **Select an AI Action** from the options:
   - 📖 Generate Story
   - 💬 Write Caption
   - 🏷️ Generate Tags
   - 🔍 Deep Analyze
3. Click **"Inspire Me"** and wait for the AI to work its magic!
4. Use the 📋 button to copy the result to your clipboard

---

## 🗂️ Project Structure

```
MemoeryLens/
├── index.html      # Main HTML structure
├── style.css       # Premium dark mode CSS styles
├── script.js       # Frontend JS (upload, preview, API calls)
├── server.js       # Express backend (Gemini API integration)
├── package.json    # Node dependencies
├── .env            # Environment variables (not committed)
└── README.md       # You're reading this!
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| AI Model | Google Gemini 2.5 Flash |
| File Upload | Multer |
| Styling | Custom CSS with Glassmorphism |

---

## ⚙️ Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your Google Gemini API Key |
| `PORT` | Server port (default: 3000) |

---

## 📸 Screenshots

> Upload your media files and watch MemoryLens transform them into stories, captions, and more with the power of Google Gemini AI!

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 📄 License

MIT License — feel free to use and modify.

---

<p align="center">Made with ❤️ by <a href="https://github.com/SahithyaKedala">Sahithya Kedala</a></p>
