import { useRef, useState, useEffect } from "react";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Great+Vibes&family=Montserrat:wght@300;400&display=swap');

  * { box-sizing: border-box; }
  .font-script { font-family: 'Great Vibes', cursive; }
  .font-serif  { font-family: 'Cormorant Garamond', serif; }
  .font-sans   { font-family: 'Montserrat', sans-serif; }

  .envelope-screen {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    overflow: hidden;
    background-image: url('https://img.freepik.com/vecteurs-libre/impression-fond-plat-arabe_79603-1826.jpg');
    background-size: cover;
    background-position: center;
  }

  .envelope-screen-overlay {
    position: absolute;
    inset: 0;
    background: rgba(20, 15, 10, 0.45);
    pointer-events: none;
  }

  .env-wrapper {
    position: relative;
    width: min(88vw, 380px);
    aspect-ratio: 1 / 1.08;
    z-index: 10;
    perspective: 1000px;
  }

  .env-body {
    position: absolute;
    inset: 0;
    background: linear-gradient(170deg, #f5ede6 0%, #ede0d4 50%, #e4d0c0 100%);
    border-radius: 6px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.2);
  }

  .env-bottom-tri {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 55%;
    clip-path: polygon(0% 100%, 50% 10%, 100% 100%);
    background: linear-gradient(180deg, #ddc8b8 0%, #cdb8a4 100%);
    border-radius: 0 0 6px 6px;
  }

  .env-left-tri {
    position: absolute;
    top: 0; left: 0; bottom: 0;
    width: 52%;
    clip-path: polygon(0% 0%, 100% 50%, 0% 100%);
    background: linear-gradient(90deg, #e8d8cc 0%, #ddc8b8 100%);
  }
  .env-right-tri {
    position: absolute;
    top: 0; right: 0; bottom: 0;
    width: 52%;
    clip-path: polygon(100% 0%, 0% 50%, 100% 100%);
    background: linear-gradient(270deg, #e8d8cc 0%, #ddc8b8 100%);
  }

  .env-flap {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 48%;
    transform-origin: top center;
    transform: rotateX(0deg);
    transition: transform 0.9s cubic-bezier(0.4, 0, 0.15, 1);
    z-index: 30;
    backface-visibility: hidden;
  }
  .env-flap-face {
    width: 100%;
    height: 100%;
    clip-path: polygon(0% 0%, 50% 100%, 100% 0%);
    background: linear-gradient(175deg, #f0e4da 0%, #ddc8b8 70%, #cdb8a4 100%);
  }
  .env-flap-face::after {
    content: '';
    position: absolute;
    inset: 0;
    clip-path: polygon(0% 0%, 50% 100%, 100% 0%);
    background: linear-gradient(175deg, rgba(255,255,255,0.30) 0%, transparent 55%);
  }

  .env-wrapper.opening .env-flap {
    transform: rotateX(-185deg);
  }

  .env-card {
    position: absolute;
    left: 6%; right: 6%;
    top: 30%;
    background: #faf6f2;
    border-radius: 4px;
    padding: 28px 20px 24px;
    text-align: center;
    z-index: 20;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06);
    transform: translateY(30px);
    opacity: 0;
    transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.4s, opacity 0.5s ease 0.4s;
    pointer-events: none;
    border: 1px solid rgba(180,155,135,0.15);
  }
  .env-wrapper.opening .env-card {
    transform: translateY(-52%);
    opacity: 1;
  }

  .env-cta {
    position: absolute;
    bottom: 22px;
    left: 0; right: 0;
    text-align: center;
    font-family: 'Great Vibes', cursive;
    font-size: clamp(18px, 4.5vw, 24px);
    color: #8a6a50;
    opacity: 0.85;
    letter-spacing: 0.5px;
    animation: ctaFloat 2.6s ease-in-out infinite;
    z-index: 25;
    pointer-events: none;
  }
  @keyframes ctaFloat {
    0%, 100% { opacity: 0.65; transform: translateY(0); }
    50%       { opacity: 1;   transform: translateY(-5px); }
  }
  .env-wrapper.opening .env-cta {
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .invite-appear {
    animation: inviteIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes inviteIn {
    from { opacity: 0; transform: translateY(28px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .invite-container {
    margin: 24px auto;
    max-width: 480px;
    padding: 40px 24px 64px;
    background: rgba(255,255,255,0.84);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border-radius: 28px;
    text-align: center;
  }

  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 20px auto;
    width: 80%;
    color: #b8a99a;
  }
  .divider::before, .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, transparent, #c9b99a, transparent);
  }

  .color-swatch {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: transform 0.2s ease;
  }
  .color-swatch:hover { transform: scale(1.12); }

  .timeline-card {
    border-left: 2px solid #c9b99a;
    padding-left: 16px;
    margin-left: 8px;
    text-align: left;
  }

  .btn-primary {
    background: linear-gradient(135deg, #2a3a5e 0%, #1a2840 100%);
    color: #fff;
    border-radius: 14px;
    padding: 14px 0;
    width: 100%;
    font-family: 'Montserrat', sans-serif;
    font-size: 13px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    transition: opacity 0.2s;
    border: none;
    cursor: pointer;
    display: block;
    text-decoration: none;
    box-sizing: border-box;
  }
  .btn-primary:hover { opacity: 0.85; }

  .btn-maps {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: linear-gradient(135deg, #c0392b 0%, #8c1a12 100%);
    color: #fff;
    border-radius: 14px;
    padding: 14px 24px;
    width: 100%;
    font-family: 'Montserrat', sans-serif;
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    transition: opacity 0.2s;
    border: none;
    cursor: pointer;
    text-decoration: none;
    box-sizing: border-box;
    margin-top: 14px;
  }
  .btn-maps:hover { opacity: 0.85; }

  .music-btn {
    font-family: 'Montserrat', sans-serif;
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border: 1px solid #c9b99a;
    color: #7a6a5a;
    background: transparent;
    border-radius: 50px;
    padding: 8px 22px;
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
  }
  .music-btn:hover { background: #c9b99a; color: #fff; }

  .countdown-grid {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;
    flex-wrap: wrap;
  }
  .countdown-cell {
    background: linear-gradient(135deg, #2a3a5e 0%, #1e2f5e 100%);
    border-radius: 16px;
    padding: 14px 10px 10px;
    min-width: 64px;
    text-align: center;
    box-shadow: 0 6px 20px rgba(30,47,94,0.18);
  }
  .countdown-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 34px;
    font-weight: 300;
    color: #fff;
    line-height: 1;
  }
  .countdown-label {
    font-family: 'Montserrat', sans-serif;
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #c9b99a;
    margin-top: 6px;
  }

  /* ── Bloc localisation ── */
  .location-card {
    background: linear-gradient(135deg, #faf6f0 0%, #f4ece2 100%);
    border: 1px solid rgba(180,148,100,0.22);
    border-radius: 18px;
    padding: 24px 20px 20px;
    margin-top: 8px;
  }
  .location-pin {
    font-size: 32px;
    margin-bottom: 8px;
  }
  .location-name {
    font-family: 'Great Vibes', cursive;
    font-size: 26px;
    color: #3a2e28;
    margin-bottom: 6px;
  }
  .location-address {
    font-family: 'Cormorant Garamond', serif;
    font-size: 14px;
    color: #7a6a5a;
    line-height: 1.7;
    font-style: italic;
  }
  .location-arabic {
    font-size: 13px;
    color: #b8a99a;
    direction: rtl;
    margin-top: 6px;
    font-family: 'Cormorant Garamond', serif;
  }
`;

const DRESS_CODE_COLORS = [
  { hex: "#c5d4e8", label: "Bleu ciel" },
  { hex: "#3b72c0", label: "Bleu roi" },
  { hex: "#1e2f5e", label: "Marine" },
  { hex: "#d9c8b4", label: "Nude" },
];

const PROGRAMME = [
  {
    time: "16H00",
    title: "Arrivée des invités",
    desc: "Accueil, installation et premiers échanges dans une ambiance douce et chaleureuse.",
  },
  {
    time: "16H30",
    title: "Entrée des mariés",
    desc: "Le moment que nous attendons le plus : notre arrivée entourés de ceux que nous aimons.",
  },
  {
    time: "17H00",
    title: "Danse & discours",
    desc: "Quelques pas de danse, puis la parole sera ouverte à celles et ceux qui souhaitent partager quelques mots.",
  },
  {
    time: "18H30",
    title: "Dîner",
    desc: "Un temps pour savourer, discuter, rire et profiter pleinement de la soirée ensemble.",
  },
  {
    time: "19H30",
    title: "Danse des mariés",
    desc: "Notre premier moment sur la piste… avant de vous y retrouver très vite.",
  },
  {
    time: "20H00",
    title: "Découpe du dessert",
    desc: "Une touche gourmande et symbolique pour continuer la fête sur une note sucrée.",
  },
  {
    time: "21H00",
    title: "Let the party begin 🎉",
    desc: "Place à la musique, à la danse et à une soirée que nous espérons inoubliable.",
  },
];

function useCountdown(targetDate: string) {
  const calc = () => {
    const diff = new Date(targetDate).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function WeddingInvitePage() {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const countdown = useCountdown("2026-07-05T16:00:00");

  const handleOpen = async () => {
    if (phase !== "closed") return;
    setPhase("opening");
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch (_) {}
    }
    setTimeout(() => setPhase("open"), 2000);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      await audioRef.current.play();
      setMusicOn(true);
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <audio ref={audioRef} loop src="https://files.catbox.moe/x0inqj.mp3" />

      {/* ══════════ ÉCRAN ENVELOPPE ══════════ */}
      {phase !== "open" && (
        <div className="envelope-screen" onClick={handleOpen}>
          <div className="envelope-screen-overlay" />
          <div
            className={`env-wrapper ${phase === "opening" ? "opening" : ""}`}
          >
            <div className="env-body" />
            <div className="env-left-tri" />
            <div className="env-right-tri" />
            <div className="env-bottom-tri" />

            {/* Carte prénoms */}
            <div className="env-card">
              <p
                className="font-script"
                style={{
                  fontSize: "clamp(28px,7vw,38px)",
                  color: "#4a3a30",
                  lineHeight: 1.3,
                }}
              >
                Mohamed
              </p>
              <p
                className="font-serif"
                style={{
                  fontSize: "clamp(18px,4vw,24px)",
                  color: "#8a7a6a",
                  margin: "6px 0",
                  fontStyle: "italic",
                }}
              >
                &
              </p>
              <p
                className="font-script"
                style={{
                  fontSize: "clamp(28px,7vw,38px)",
                  color: "#4a3a30",
                  lineHeight: 1.3,
                }}
              >
                Marine
              </p>
              <div
                style={{
                  width: 40,
                  height: 1,
                  background: "#c9b99a",
                  margin: "14px auto 12px",
                }}
              />
              <p
                className="font-sans"
                style={{
                  fontSize: 9,
                  letterSpacing: "2.5px",
                  color: "#b8a99a",
                  textTransform: "uppercase",
                }}
              >
                05 · 07 · 2026
              </p>
            </div>

            {/* Rabat */}
            <div className="env-flap">
              <div className="env-flap-face" />
            </div>

            <div className="env-cta">Touchez pour ouvrir</div>
          </div>
        </div>
      )}

      {/* ══════════ INVITATION COMPLÈTE ══════════ */}
      {phase === "open" && (
        <div
          className="min-h-screen py-6 px-4"
          style={{
            backgroundImage:
              "url('https://img.freepik.com/vecteurs-libre/impression-fond-plat-arabe_79603-1826.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="invite-container invite-appear">
            {/* Musique */}
            <div className="mb-6">
              <button className="music-btn" onClick={toggleMusic}>
                {musicOn ? "♪ Couper la musique" : "♪ Mettre la musique"}
              </button>
            </div>

            {/* En-tête */}
            <div>
              <p
                className="font-sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "3px",
                  color: "#b8a99a",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Nous vous invitons à notre mariage
              </p>
              <h1
                className="font-script"
                style={{ fontSize: 52, color: "#3a2e28", lineHeight: 1.1 }}
              >
                Mohamed & Marine
              </h1>
              <div className="divider">✦</div>
              <p
                className="font-serif"
                style={{ fontSize: 19, color: "#5a4a3a", fontStyle: "italic" }}
              >
                Le 05 juillet 2026
              </p>
              <p
                className="font-sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "2.5px",
                  color: "#b8a99a",
                  marginTop: 4,
                }}
              >
                HURGHADA · ÉGYPTE
              </p>
            </div>

            {/* Photo */}
            <div
              className="mt-8"
              style={{
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              }}
            >
              <img
                src="https://i.ibb.co/B2qZgwYs/Whats-App-Image-2026-04-21-at-11-25-35.jpg"
                alt="Mohamed & Marine"
                style={{ width: "100%", display: "block" }}
              />
            </div>

            {/* RSVP */}
            <div className="mt-6">
              <p
                className="font-serif"
                style={{
                  fontSize: 15,
                  color: "#7a6a5a",
                  marginBottom: 14,
                  fontStyle: "italic",
                }}
              >
                Confirme ta présence en cliquant ci-dessous.
              </p>
              <a
                href="https://tally.so/r/xXyYAG"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Répondre à l'invitation
              </a>
            </div>

            {/* Notre histoire */}
            <section className="mt-10">
              <div className="divider">✦</div>
              <h2
                className="font-script"
                style={{ fontSize: 36, color: "#3a2e28", marginBottom: 12 }}
              >
                Notre histoire
              </h2>
              {[
                "Tout a commencé en Égypte, lors de vacances que nous ne savions pas encore si décisives. Une simple excursion snorkeling pour l'un, une journée de travail pour l'autre. L'un derrière son appareil photo, à capturer des souvenirs. L'autre en train de profiter de l'instant présent. Et pourtant…",
                "À la fin de la journée, les photos ont créé un prétexte. Un simple échange, presque anodin. Puis une phrase, dite avec légèreté : « Au moins, comme ça, j'aurai ton numéro… pour pouvoir t'inviter à boire un café. »",
                "Ce qui devait être un simple souvenir de vacances est devenu le début de notre histoire. Une histoire faite de hasard… ou peut-être de destin. Une histoire née entre mer et soleil, qui nous a menés aujourd'hui jusqu'à vous.",
                "C'est donc tout naturellement que nous avons choisi de revenir là où tout a commencé, pour célébrer ce nouveau chapitre de notre vie entourés de ceux qui comptent le plus pour nous.",
              ].map((p, i) => (
                <p
                  key={i}
                  className="font-serif"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.9,
                    color: "#5a4a3a",
                    marginTop: i > 0 ? 12 : 0,
                  }}
                >
                  {p}
                </p>
              ))}
            </section>

            {/* Dress Code */}
            <section className="mt-10">
              <div className="divider">✦</div>
              <h2
                className="font-script"
                style={{ fontSize: 36, color: "#3a2e28", marginBottom: 20 }}
              >
                Dress Code
              </h2>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 20,
                  marginBottom: 16,
                }}
              >
                {DRESS_CODE_COLORS.map((c) => (
                  <div key={c.hex} style={{ textAlign: "center" }}>
                    <div
                      className="color-swatch"
                      style={{ background: c.hex, margin: "0 auto 6px" }}
                    />
                    <span
                      className="font-sans"
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.5px",
                        color: "#9a8a7a",
                      }}
                    >
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
              <p
                className="font-serif"
                style={{ fontSize: 16, color: "#5a4a3a", fontStyle: "italic" }}
              >
                Tenue élégante dans des tons bleu, beige et nude.
              </p>
            </section>

            {/* Programme */}
            <section className="mt-10">
              <div className="divider">✦</div>
              <p
                className="font-sans"
                style={{
                  fontSize: 10,
                  letterSpacing: "4px",
                  color: "#b8a99a",
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Dimanche 5 juillet
              </p>
              <h2
                className="font-script"
                style={{ fontSize: 36, color: "#3a2e28", marginBottom: 8 }}
              >
                Le programme
              </h2>
              <p
                className="font-serif"
                style={{
                  fontSize: 15,
                  color: "#7a6a5a",
                  fontStyle: "italic",
                  marginBottom: 24,
                }}
              >
                Une soirée imaginée comme une montée en douceur vers la fête :
                des retrouvailles, de l'émotion, un dîner, puis la piste de
                danse jusqu'au bout de la nuit.
              </p>
              {PROGRAMME.map((item) => (
                <div key={item.time} className="timeline-card mb-6">
                  <p
                    className="font-sans"
                    style={{
                      fontSize: 11,
                      letterSpacing: "2px",
                      color: "#b8a99a",
                      marginBottom: 2,
                    }}
                  >
                    {item.time}
                  </p>
                  <p
                    className="font-serif"
                    style={{ fontSize: 18, color: "#3a2e28" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="font-serif"
                    style={{ fontSize: 14, color: "#7a6a5a", marginTop: 2 }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </section>

            {/* Compte à rebours */}
            <section className="mt-10">
              <div className="divider">✦</div>
              <p
                className="font-sans"
                style={{
                  fontSize: 10,
                  letterSpacing: "4px",
                  color: "#b8a99a",
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Plus que
              </p>
              <h2
                className="font-script"
                style={{ fontSize: 36, color: "#3a2e28", marginBottom: 4 }}
              >
                Le grand jour approche
              </h2>
              <div className="countdown-grid">
                {[
                  { value: countdown.days, label: "Jours" },
                  { value: countdown.hours, label: "Heures" },
                  { value: countdown.minutes, label: "Minutes" },
                  { value: countdown.seconds, label: "Secondes" },
                ].map((unit) => (
                  <div key={unit.label} className="countdown-cell">
                    <div className="countdown-num">
                      {String(unit.value).padStart(2, "0")}
                    </div>
                    <div className="countdown-label">{unit.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Localisation ── */}
            <section className="mt-10">
              <div className="divider">✦</div>
              <h2
                className="font-script"
                style={{ fontSize: 36, color: "#3a2e28", marginBottom: 6 }}
              >
                Le lieu
              </h2>
              <p
                className="font-serif"
                style={{
                  fontSize: 15,
                  color: "#7a6a5a",
                  fontStyle: "italic",
                  marginBottom: 16,
                }}
              >
                Nous vous accueillons dans ce cadre exceptionnel au bord de la
                mer Rouge.
              </p>

              <div className="location-card">
                <div className="location-pin">📍</div>
                <div className="location-name">Holiday Hurghada Beach</div>
                <div className="location-arabic">
                  الغردقة - الاسماعيلية - اول طريق الاحياء
                </div>
                <div className="location-address">
                  Red Sea Governorate, Égypte
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/hkgaaFccP4s4LNUT6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maps"
              >
                🗺️ &nbsp;Ouvrir dans Google Maps
              </a>
            </section>

            {/* Footer */}
            <div className="mt-12">
              <div className="divider">✦</div>
              <p
                className="font-script"
                style={{ fontSize: 28, color: "#b8a99a" }}
              >
                Avec tout notre amour ♡
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}