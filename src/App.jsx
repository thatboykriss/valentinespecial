import { useState, useRef } from "react";
import emailjs from "emailjs-com";


/* 💖 CONFIG */
const HER_NAME = "Ifunanya";
// const YOUR_EMAIL = "YOUR_EMAIL@gmail.com";
const YOUR_WHATSAPP = "2348167992547"; // no +

const dateOptions = ["Saturday 14th", "Sunday 15th", "Friday 20th"];


const dateTypes = [
  { name: "Movie", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd214aGM4dDZmOTBvbTQwd2diOXZ3ZTE2c2E3a3ZwM3o1OGx1OGFyZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XvZ8PJ4DSqzSM/giphy.gif" },
  { name: "Swimming", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNTQycnE0NmNuaGI5cWlpOWo4Ymp2aXNnd3cyamx1c2xsdW43dzlodSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o72F6KWu2OMBkfkTS/giphy.gif" },
  { name: "Spa Day", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHhpMTJzODVvcjF5YjVhMzlmYnV1a3hva3d0N2J0bW5nMmI3MXl4ZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/FUAy9WDLNhJ4ggHpUF/giphy.gif" },
  { name: "Dinner Date", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcXI5d3dtOTM2Z3c5MmNiaGxyeGp0dTFtZDRyN2dtYXUxNWFmYWF3aiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/H9FfQDDIuX9EuVRVMY/giphy.gif" },
  { name: "Beach Walk", img: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3azBobGcwY3JyYzhmNmV6aGFrdnc0NDBrdXRvMGxwMHNlMHlreGt4OCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PhaIjQ5godVEvftP1X/giphy.gif" },
  { name: "Ice-cream Date", img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaHlndTZsd2FocGp2bjIwNTc2M2QyZTVtY2p2NDd3eTIxcjAxM2JxeiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QFvaMOHT1Nu8XXoAw2/giphy.gif" }
];

const noMessages = [
  "😒 really?",
  "👀 are you sure?",
  "😈 keep clicking, I dare you",
  "😠 I’ll pretend I didn’t see that",
  "😏 you know you want to"
];

export default function App() {
  const [step, setStep] = useState(0);
  const [noClicks, setNoClicks] = useState(0);
  const [noMessage, setNoMessage] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [sent, setSent] = useState(false);

  const handleBack = () => {
  setStep(prev => Math.max(prev - 1, 0));
};


  const audioRef = useRef(null);

  const sendEmail = () => {
  emailjs
    .send(
      "service_gh1vu2l",
      "template_1fogj4w",
      {
        her_name: HER_NAME,
        date: selectedDate,
        outing: selectedType
      },
      "OMAZRdiUjpMV2AKXX"
    )
    .then(() => {
      // stop music
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      setSent(true);
    })
    .catch(err => {
      console.error("Email failed ❌", err);
    });
};



  /* scaling logic */
    const yesScale = 1 + noClicks * 0.18;
  const noScale = Math.max(1 - noClicks * 0.18, 0);

  const startMusic = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.volume = 0.8;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleYes = () => {
    startMusic();
    setStep(1);
  };

  const handleNo = () => {
  startMusic();

  setNoClicks(prev => {
    const next = prev + 1;

    // pick message in order, stop at last one
    const index = Math.min(next - 1, noMessages.length - 1);
    setNoMessage(noMessages[index]);

    return next;
  });
};



  return (
    <div style={styles.page}>
      {/* 🎵 MUSIC – user initiated */}
      <audio
  ref={audioRef}
  loop
  preload="auto"
  src="/music/Video Project.mp3"
/>


      {/* 💕 FLOATING HEARTS */}
      <div style={styles.hearts}>💖 💕 💗 💘 💝</div>

      <div style={styles.card}>
      {/* 🔙 BACK BUTTON */}
{/* 🔙 BACK BUTTON */}
{step !== 0 && !sent && (
  <button style={styles.backBtn} onClick={handleBack}>
    ← Back
  </button>
)}



        {/* STEP 0 – QUESTION */}
        {step === 0 && (
          <>
            <h1 style={styles.title}>
              {HER_NAME}, will you be my Valentine? 💘
            </h1>

            <div style={styles.row}>
              <button
                style={{ ...styles.yes, transform: `scale(${yesScale})` }}
                onClick={handleYes}
              >
                Yes 😍
              </button>

               {noScale > 0.2 && (
                <button
                  style={{
                    ...styles.no,
                    transform: `scale(${noScale})`,
                    opacity: noScale
                  }}
                  onClick={handleNo}
                >
                  No 🙈
                </button>
              )}
            </div>

            {noClicks > 0 && (
              <p style={styles.tease}>{noMessage}</p>
            )}
          </>
        )}

        {/* STEP 1 – YAYYYY */}
        {step === 1 && (
          <>
            <h1 style={styles.title}>YAYYYYY!!! 🎉💖</h1>
            <p style={styles.text}>
              heheheheeee 🤭
            </p>
            <img
              src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OWFudXNuNWl4amZoaGgzdWJrcGVpMWJ5ZzUydnNlZ25kbDJ0MTJ1ciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/DvrKOO5554JhyTnSea/giphy.gif"
              style={styles.gif}
            />
            <button style={styles.next} onClick={() => setStep(2)}>
              Continue 💕
            </button>
          </>
        )}

        {/* STEP 2 – PICK DATE */}
        {step === 2 && (
          <>
            <h2 style={styles.subtitle}>
              Pick a date with me, {HER_NAME} 💕
            </h2>
            <div style={styles.options}>
              {dateOptions.map(d => (
                <div
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  style={{
                    ...styles.optionCard,
                    border:
                      selectedDate === d
                        ? "2px solid #ff5f9e"
                        : "2px solid transparent"
                  }}
                >
                  {d}
                </div>
              ))}
            </div>
            <button
              disabled={!selectedDate}
              style={{ ...styles.next, opacity: selectedDate ? 1 : 0.5 }}
              onClick={() => setStep(3)}
            >
              Next 💌
            </button>
          </>
        )}

        {/* STEP 3 – DATE TYPE */}
        {step === 3 && (
          <>
            <h2 style={styles.subtitle}>
              What kind of date should I plan for you, {HER_NAME}? ✨
            </h2>
            <div style={styles.grid}>
              {dateTypes.map(t => (
                <div
                  key={t.name}
                  onClick={() => setSelectedType(t.name)}
                  style={{
                    ...styles.imageCard,
                    border:
                      selectedType === t.name
                        ? "2px solid #ff5f9e"
                        : "2px solid transparent"
                  }}
                >
                  <img src={t.img} alt="" style={styles.img} />
                  <p style={styles.cardText}>{t.name}</p>
                </div>
              ))}
            </div>
            <button
              disabled={!selectedType}
              style={{ ...styles.next, opacity: selectedType ? 1 : 0.5 }}
              onClick={() => setStep(4)}
            >
              Finish 💖
            </button>
          </>
        )}

        {/* STEP 4 – FINAL + FEEDBACK */}
        {step === 4 && !sent && (
  <>
    <h1 style={styles.title}>It’s a date, {HER_NAME}! 💘</h1>
    <p style={styles.text}>
      We’re going on a <b>{selectedType}</b> on <b>{selectedDate}</b>.
    </p>

    <img
      src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
      style={styles.gif}
    />

        <p style={{ marginTop: 20, fontWeight: 600 }}>
              I can't wait to see you! 💌
            </p>


    <button
      style={styles.feedback}
      onClick={sendEmail}
    >
      Continue 💌
    </button>
  </>
)}

{sent && (
  <div style={styles.sent}>
    <h1>💌 Sent!</h1>
    <p>
      Your date has been locked in.🔒<br />
      Chris will be in touch 😉
    </p>
  </div>
)}


        {step > 0 && <div style={styles.signature}>xoxo Chris</div>}


      </div>


        <style>{`
  @keyframes float {
    from { transform: translateY(100vh); }
    to { transform: translateY(-120vh); }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 0.85;
      transform: translateY(0);
    }
  }
`}</style>


    </div>
  );
}
/* 🎨 STYLES */
const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #ffd1dc, #ff9ebc)",
    overflow: "hidden"
  },
  hearts: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    fontSize: 24,
    opacity: 0.5,
    animation: "float 12s linear infinite"
  },
  card: {
    background: "#fff",
    padding: 28,
    borderRadius: 22,
    width: "92%",
    maxWidth: 420,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    zIndex: 2
  },
  title: { color: "#333" },
  subtitle: { color: "#444" },
  text: { color: "#555" },
  tease: { marginTop: 12, color: "#ff5f9e" },
  row: { display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" },
  yes: {
    background: "#ff5f9e",
    color: "#fff",
    padding: "14px 30px",
    borderRadius: 40,
    border: "none",
    transition: "0.3s"
  },
  no: {
    background: "#ddd",
    padding: "14px 30px",
    borderRadius: 40,
    border: "none",
    transition: "0.3s"
  },
  options: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" },
  optionCard: {
    padding: 14,
    borderRadius: 14,
    cursor: "pointer",
    background: "#fff0f5"
  },
  next: {
    marginTop: 20,
    background: "#ff5f9e",
    color: "#fff",
    padding: "12px 26px",
    borderRadius: 30,
    border: "none"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12
  },
  imageCard: {
    borderRadius: 15,
    overflow: "hidden",
    cursor: "pointer"
  },
  img: { width: "100%", height: 90, objectFit: "cover" },
  cardText: { margin: 8, fontWeight: 600 },
  gif: { width: 220, borderRadius: 16 },
  feedback: {
    background: "#fff0f5",
    padding: "10px 16px",
    borderRadius: 20,
    textDecoration: "none",
    color: "#333",
    fontWeight: 600
  },

  sent: {
  animation: "fadeIn 1s ease forwards",
  padding: 20
},


 signature: {
  position: "fixed",
  bottom: 16,
  right: 20,
  fontFamily: "'Pacifico', cursive",
  fontSize: 18,
  color: "#000",
  opacity: 0,
  animation: "fadeIn 1.2s ease forwards"
},

backBtn: {
  position: "absolute",
  top: 14,
  left: 14,
  background: "transparent",
  border: "none",
  color: "#000",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer"
},

card: {
  background: "#fff",
  padding: 28,
  borderRadius: 22,
  width: "92%",
  maxWidth: 420,
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  zIndex: 2,
  position: "relative" // ✅ ADD THIS
},


};


