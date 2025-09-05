🌐 FlocCare Blog Frontend

This is the frontend for the FlocCare Blog Generator assignment.
It is built with React (Vite) + TailwindCSS and connects to the backend API to generate and display ~1000-word blogs from text prompts using Google Gemini.

🚀 Features

Prompt Input: Enter any topic to generate a blog.

Blog Generation: Displays AI-generated blog (~1000 words, formatted in Markdown).

Blog Viewer: Renders blogs with headings, bullet points, and links in a clean layout.

Blog History: Lists previously generated blogs stored in the backend (click to view).

Responsive Design: Modern, mobile-friendly UI built with TailwindCSS.

Loading State: Visual spinner during blog generation.

🛠️ Tech Stack

React + Vite – frontend framework & bundler

TailwindCSS – styling & responsive layout

Axios – API requests

React Markdown + remark-gfm – Markdown rendering

Node.js backend (Gemini integration) – used via REST API

⚙️ Setup Instructions
1. Clone the repo
git clone https://github.com/yourusername/floccare-blog-frontend.git
cd floccare-blog-frontend

2. Install dependencies
npm install

3. Configure environment variables

Create a .env file in the root:

VITE_API_BASE=http://localhost:8000/api/v1


When deployed, replace with your backend URL:

VITE_API_BASE=https://floccare-backend.onrender.com/api/v1

4. Run the development server
npm run dev


The frontend will start at:
👉 http://localhost:5173

📡 How It Works

User enters a blog prompt in the textbox and clicks Generate.

Frontend calls POST /api/v1/blogs/generate on the backend.

The backend uses Google Gemini API to generate the blog and stores it in MongoDB.

The generated blog is returned and displayed in the Blog Viewer.

The Blog List sidebar fetches from GET /api/v1/blogs so users can view previous blogs.

📸 Screens

Navbar → App branding.

Prompt Form → Enter topic, click Generate.

Blog List → See all previously generated blogs.

Blog Viewer → Full blog rendered in Markdown with clean typography.

🚀 Deployment
1. Deploy Backend

Deploy your backend first (e.g., on Render, Railway, or Fly.io).
Get the deployed API base URL (e.g., https://floccare-backend.onrender.com/api/v1).

2. Deploy Frontend

Vercel:

Push this repo to GitHub.

Import into Vercel
.

Add env var VITE_API_BASE with backend URL.

Deploy → Done.

Netlify:

Push this repo to GitHub.

Import into Netlify
.

Add env var VITE_API_BASE.

Deploy → Done.

📝 Approach & Model

Approach:

Frontend provides a clean UI for prompt entry, blog generation, and viewing blog history.

Integrates with backend REST APIs for generation and storage.

Renders Markdown blogs responsively for better readability.

Model Used:

Google Gemini gemini-1.5-flash, integrated in the backend via free API.

Frontend just consumes the results — it does not call the LLM directly.

✅ Example Usage

Start backend → http://localhost:8000.

Start frontend → http://localhost:5173.

Enter:

The future of Artificial Intelligence in Education


Get a ~1000-word blog with sections, headings, and conclusion.