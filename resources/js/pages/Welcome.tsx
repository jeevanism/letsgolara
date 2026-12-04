import { router } from "@inertiajs/react";
import { FormEvent, useState } from "react";

import laravel from "../../images/laravel.svg";

interface GitHubProfile {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  nice_badge: string;
}

interface Props {
  laravelVersion: string;
  searchedUser: string;
  github: GitHubProfile | null;
  githubError: string;
}

const docs = "https://laravel.com/go/docs";

const snowflakes = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 0.45) % 9}s`,
  duration: `${7 + (i % 6)}s`,
  size: 3 + (i % 5),
  opacity: 0.45 + (i % 4) * 0.15,
}));

const stars = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 23 + 7) % 100}%`,
  top: `${(i * 19 + 5) % 62}%`,
  size: 1.5 + (i % 3),
  delay: `${(i * 0.3) % 4}s`,
}));

export default function Welcome({
  laravelVersion,
  searchedUser,
  github,
  githubError,
}: Props) {
  const [username, setUsername] = useState(searchedUser || "");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = username.trim().replace(/^@/, "");
    router.get("/", cleaned ? { user: cleaned } : {}, {
      preserveScroll: true,
      onStart: () => setLoading(true),
      onFinish: () => setLoading(false),
    });
  }

  function copyShareLink() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#071126] via-[#0f2447] to-[#1a3a5c] px-4 py-10 text-slate-100">
      <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-10vh) translateX(0px); }
          50% { transform: translateY(50vh) translateX(16px); }
          100% { transform: translateY(110vh) translateX(-12px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .snowflake {
          animation: snowfall linear infinite;
        }
        .star {
          animation: twinkle 3.2s ease-in-out infinite;
        }
      `}</style>

      <WinterNightSky />

      {/* Crisp White Falling Snow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
      </div>

      {/* Main Festive Card */}
      <main className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-3xl border border-white/20 bg-white/90 px-6 py-8 text-center text-slate-700 shadow-2xl shadow-black/40 backdrop-blur-md sm:px-8 sm:py-10">
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold tracking-wide text-red-600 ring-1 ring-red-200/70">
          <span>🎄</span> Season&apos;s Greetings from London
        </span>

        {/* Avatar + Gopher Header */}
        <div className="mb-4 flex items-center justify-center gap-4">
          <FestiveGopher className="h-28 w-28 drop-shadow-md transition-transform duration-300 hover:-translate-y-1 sm:h-32 sm:w-32" />
          {github && (
            <a
              href={github.html_url}
              target="_blank"
              rel="noreferrer"
              className="group relative"
            >
              <img
                src={github.avatar_url}
                alt={github.name}
                className="h-24 w-24 rounded-full border-4 border-red-500/80 object-cover shadow-lg ring-4 ring-amber-200/70 transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28"
              />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                {github.nice_badge}
              </span>
            </a>
          )}
        </div>

        <h1 className="bg-gradient-to-r from-red-600 via-rose-500 to-sky-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
          {github
            ? `Merry Christmas, ${github.name}!`
            : "Merry Christmas, Laravel Go!"}
        </h1>

        {github ? (
          <div className="mt-3 w-full rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-left">
            <p className="text-center text-sm leading-relaxed text-slate-600">
              Wishing your{" "}
              <strong className="text-slate-800">
                {github.public_repos} public repos
              </strong>{" "}
              zero merge conflicts and fast compiles in 2027!
            </p>
            {github.bio && (
              <p className="mt-2 text-center text-xs italic text-slate-500">
                &ldquo;{github.bio}&rdquo;
              </p>
            )}
            <div className="mt-3 flex items-center justify-center gap-4 border-t border-sky-100 pt-3 text-xs font-semibold text-slate-600">
              <span>@{github.login}</span>
              <span>•</span>
              <span>{github.public_repos} Repos</span>
              <span>•</span>
              <span>{github.followers} Followers</span>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Running on Go&apos;s{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-sky-700">
              net/http
            </code>
            , Inertia + React, and SQLite. Enter your GitHub username below for
            a personalized Christmas Developer Card!
          </p>
        )}

        {/* GitHub Username Form */}
        <form onSubmit={handleSubmit} className="mt-5 flex w-full gap-2">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g. torvalds)"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          <button
            type="submit"
            disabled={loading}
            className="shrink-0 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Checking..." : "Generate 🎁"}
          </button>
        </form>

        {githubError && (
          <p className="mt-2.5 text-xs font-medium text-red-600">
            {githubError}
          </p>
        )}

        {/* Action Links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {github && (
            <button
              type="button"
              onClick={copyShareLink}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              {copied ? "Link Copied! ✓" : "Copy Share Link"}
            </button>
          )}
          <a
            href={docs}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Laravel Go Docs →
          </a>
        </div>
      </main>

      <footer className="relative z-10 mt-8 flex items-center justify-center gap-4 pb-6">
        <img
          src={laravel}
          alt="Laravel"
          title={`Laravel for Go v${laravelVersion}`}
          className="h-6 w-auto brightness-0 invert opacity-85"
        />
        <span className="text-xs font-medium text-sky-200/80">
          v{laravelVersion}
        </span>
      </footer>
    </div>
  );
}

/** Starry Christmas night sky with aurora glow, moon, and snowy pine hills */
function WinterNightSky() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 left-1/4 h-80 w-[36rem] rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="absolute top-8 right-1/4 h-72 w-[32rem] rounded-full bg-sky-400/15 blur-3xl" />
      <div className="absolute top-12 right-12 h-16 w-16 rounded-full bg-amber-100 shadow-[0_0_50px_14px_rgba(254,243,199,0.35)] sm:top-16 sm:right-24 sm:h-20 sm:w-20" />

      {stars.map((star) => (
        <span
          key={star.id}
          className="star absolute rounded-full bg-amber-50"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}

      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-44 w-full sm:h-56"
      >
        <path
          fill="#163252"
          d="M0,224L80,208C160,192,320,160,480,170.7C640,181,800,235,960,240C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
        />
        <g fill="#0c223a">
          <polygon points="110,230 130,170 150,230" />
          <polygon points="145,235 168,160 191,235" />
          <polygon points="280,240 296,190 312,240" />
          <polygon points="1140,235 1162,165 1184,235" />
          <polygon points="1195,230 1222,145 1249,230" />
          <polygon points="1265,235 1285,175 1305,235" />
        </g>
        <path
          fill="#e2f1fb"
          fillOpacity="0.92"
          d="M0,272L96,261.3C192,251,384,229,576,240C768,251,960,293,1152,293.3C1344,293,1440,251,1440,251L1440,320L0,320Z"
        />
      </svg>
    </div>
  );
}

/** Festive Go Gopher wearing a Santa hat */
function FestiveGopher({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 210"
      fill="none"
      className={className}
      aria-label="Festive Go Gopher"
    >
      <circle
        cx="52"
        cy="76"
        r="16"
        fill="#00ADD8"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <circle cx="52" cy="76" r="7" fill="#7DD3FC" />
      <circle
        cx="148"
        cy="76"
        r="16"
        fill="#00ADD8"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <circle cx="148" cy="76" r="7" fill="#7DD3FC" />
      <rect
        x="44"
        y="64"
        width="112"
        height="124"
        rx="56"
        fill="#00ADD8"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <ellipse cx="100" cy="148" rx="34" ry="28" fill="#E0F2FE" />
      <path
        d="M52 132 Q100 148 148 132 L144 146 Q100 162 56 146 Z"
        fill="#DC2626"
        stroke="#1E293B"
        strokeWidth="3"
      />
      <path
        d="M122 142 L134 176 L118 178 L108 144 Z"
        fill="#DC2626"
        stroke="#1E293B"
        strokeWidth="3"
      />
      <line
        x1="76"
        y1="138"
        x2="74"
        y2="151"
        stroke="#FACC15"
        strokeWidth="3"
      />
      <line
        x1="100"
        y1="142"
        x2="100"
        y2="155"
        stroke="#FACC15"
        strokeWidth="3"
      />
      <circle
        cx="78"
        cy="96"
        r="17"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <circle
        cx="122"
        cy="96"
        r="17"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <circle cx="82" cy="95" r="7" fill="#0F172A" />
      <circle cx="118" cy="95" r="7" fill="#0F172A" />
      <circle cx="84" cy="92" r="2.5" fill="#FFFFFF" />
      <circle cx="120" cy="92" r="2.5" fill="#FFFFFF" />
      <rect
        x="92"
        y="118"
        width="8"
        height="11"
        rx="2"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="2.5"
      />
      <rect
        x="100"
        y="118"
        width="8"
        height="11"
        rx="2"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="2.5"
      />
      <ellipse
        cx="100"
        cy="116"
        rx="14"
        ry="8"
        fill="#FDE68A"
        stroke="#1E293B"
        strokeWidth="3"
      />
      <ellipse cx="100" cy="112" rx="7" ry="4.5" fill="#1E293B" />
      <path
        d="M52 68 C58 26, 118 18, 152 44 C138 46, 134 56, 146 66 Z"
        fill="#DC2626"
        stroke="#1E293B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="46"
        y="60"
        width="108"
        height="16"
        rx="8"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="3.5"
      />
      <circle
        cx="154"
        cy="46"
        r="11"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="3.5"
      />
    </svg>
  );
}
