import { useState } from "react";
import { Newspaper, Zap, Languages } from "lucide-react";

function App() {

  const [incident, setIncident] = useState("");
  const [language, setLanguage] = useState("te");
  const [news, setNews] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateNews = async () => {

    if (incident.trim().length < 5) {
      setError("Please enter an incident with at least 5 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setNews("");

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/api/generate-news",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            incident: incident,
            language: language
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong");
      }

      setNews(data.news);

    } catch (err) {

      setError(err.message || "Unable to connect to server.");

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Navbar */}

      <nav className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-zinc-800">

        <h1 className="text-2xl font-black text-red-500">
          <Newspaper className="inline mr-2" />
          GULLY NEWS
        </h1>

        <span className="text-sm text-zinc-400">
          AI Comedy Newsroom
        </span>

      </nav>


      {/* Hero section */}

      <main className="max-w-4xl mx-auto px-5 py-16">

        <div className="text-center mb-12">

          <span className="bg-red-600 px-4 py-2 rounded-full text-xs font-bold">
            <Zap className="inline w-4 mr-1" />
            BREAKING NEWS GENERATOR
          </span>

          <h2 className="text-4xl md:text-6xl font-black mt-8 leading-tight">
            మీ కథే మా
            <span className="text-red-500"> BREAKING NEWS!</span>
          </h2>

          <p className="text-zinc-400 mt-5">
            Turn your everyday incidents into hilarious news reports.
          </p>

        </div>


        {/* Input card */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <label className="block font-bold mb-3">
            What's happening?
          </label>

          <textarea
            value={incident}
            onChange={(e) => setIncident(e.target.value)}
            placeholder="Example: My roommate ate my biryani without asking me..."
            className="w-full h-36 bg-zinc-800 rounded-xl p-4 outline-none focus:ring-2 focus:ring-red-500 resize-none"
          />


          {/* Language */}

          <div className="mt-6">

            <label className="block mb-3 font-semibold">
              <Languages className="inline mr-2" />
              Select language
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-zinc-800 p-3 rounded-lg outline-none"
            >

              <option value="te">తెలుగు (Telugu)</option>
              <option value="en">English</option>

            </select>

          </div>


          {/* Generate button */}

          <button
            onClick={generateNews}
            disabled={loading}
            className="w-full mt-7 bg-red-600 hover:bg-red-700 disabled:opacity-50 py-4 rounded-xl font-bold text-lg transition"
          >

            {loading
              ? "Generating your breaking news..."
              : "🚨 Generate Breaking News"
            }

          </button>


          {error && (
            <p className="text-red-400 mt-4">
              {error}
            </p>
          )}

        </div>


        {/* Generated news */}

        {news && (

          <div className="mt-10 bg-zinc-900 border border-red-600 rounded-2xl overflow-hidden">

            <div className="bg-red-600 p-4 font-black tracking-wider">
              🚨 BREAKING NEWS
              <span className="float-right text-xs">
                GULLY NEWS LIVE
              </span>
            </div>

            <div className="p-6">

              <h3 className="text-xl font-bold mb-5">
                Your AI-generated comedy report
              </h3>

              <div className="whitespace-pre-wrap leading-8 text-zinc-200">
                {news}
              </div>

              <p className="mt-6 text-xs text-zinc-500">
                AI-generated fictional comedy content.
              </p>

              <button
                onClick={() => navigator.clipboard.writeText(news)}
                className="mt-5 bg-zinc-700 hover:bg-zinc-600 px-5 py-3 rounded-lg"
              >
                Copy News
              </button>

            </div>

          </div>

        )}

      </main>


      <footer className="text-center text-zinc-500 text-sm py-8">
        Gully News © 2026 | Powered by Sarvam AI
      </footer>

    </div>

  );

}

export default App;