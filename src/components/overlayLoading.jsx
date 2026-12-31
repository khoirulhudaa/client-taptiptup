import { useEffect, useRef, useState } from "react";

const WORDS = ["TAP", "TIP", "TUP"];
const HOLD = 1500; // lama tampil sebelum memudar (ms)
const FADE = 500;  // lama memudar (ms)

export default function LoadingOverlay({ onDone }) {
  const [leaving, setLeaving] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const leave = setTimeout(() => setLeaving(true), HOLD);
    const end = setTimeout(() => done.current?.(), HOLD + FADE);
    return () => {
      clearTimeout(leave);
      clearTimeout(end);
    };
  }, []);

  return (
    <div className={`ttx-load ${leaving ? "is-leaving" : ""}`} role="status" aria-label="Memuat TapTipTup">
      <style>{CSS}</style>
      {/* <img src="/jellyfish.png" alt="" /> */}
      <div className="ttx-load-words" aria-hidden="true">
        {WORDS.map((word, i) => (
          <span key={word} style={{ animationDelay: `${0.15 + i * 0.22}s` }}>{word}</span>
        ))}
      </div>
      <div className="ttx-load-bar"><i /></div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500&display=swap');
.ttx-load{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;pointer-events:none;background-color:#000;background-image:radial-gradient(#ffffff17 1px,transparent 1.5px),linear-gradient(#000000d9,#000000d9),url('/uburlaptop2.png');background-size:18px 18px,cover,cover;background-position:0 0,center,center;background-repeat:repeat,no-repeat,no-repeat;font-family:'Space Grotesk',sans-serif;color:#fff;transition:opacity ${FADE}ms ease}
@media(max-width:768px){.ttx-load{background-image:radial-gradient(#ffffff17 1px,transparent 1.5px),linear-gradient(#000000d9,#000000d9),url('/uburmobile.png')}}
.ttx-load.is-leaving{opacity:0}
.ttx-load img{width:56px;height:56px;object-fit:contain;animation:ttx-load-in .6s ease both}
.ttx-load-words{display:flex;font-size:clamp(44px,9vw,112px);font-weight:500;letter-spacing:-.05em;line-height:1}
.ttx-load-words span{opacity:0;animation:ttx-load-in .5s ease forwards}
.ttx-load-words span:nth-child(2){color:#a5f3fc}
.ttx-load-bar{width:min(60vw,90vw);height:2px;background:#27272a;border-radius:99px;overflow:hidden}
.ttx-load-bar i{display:block;height:100%;background:#a5f3fc;transform-origin:left;animation:ttx-load-fill ${HOLD}ms cubic-bezier(.4,0,.2,1) both}
@keyframes ttx-load-in{from{opacity:0}to{opacity:1}}
@keyframes ttx-load-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
`;