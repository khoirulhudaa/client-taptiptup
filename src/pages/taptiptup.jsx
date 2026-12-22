// import { useState, useEffect, useRef, useCallback } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
// import SuggestionForm from "../components/FormSuggestion";
// /* ─────────────────────────────────────────
//    DATA
// ───────────────────────────────────────── */

// /* ─────────────────────────────────────────
//    SCROLL REVEAL HELPERS
// ───────────────────────────────────────── */
// function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.7, style, className }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y, x }}
//       whileInView={{ opacity: 1, y: 0, x: 0 }}
//       viewport={{ once, amount }}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       style={style}
//     >
//       {children}
//     </motion.div>
//   );
// }

// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
// };
// const staggerItemVariant = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
// };

// function StaggerGroup({ children, className, style, once = true, amount = 0.15 }) {
//   return (
//     <motion.div
//       className={className}
//       style={style}
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once, amount }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function StaggerItem({ children, className, style, onClick, ...rest }) {
//   return (
//     <motion.div className={className} style={style} variants={staggerItemVariant}
//      onClick={onClick}
//       {...rest}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ─────────────────────────────────────────
//    THEME TOKENS
// ───────────────────────────────────────── */
// const THEMES = {
//   dark: {
//     bg:    "#0a0b10",
//     bg2:   "#0d2b45",
//     bg3:   "#1b1e2b",
//     line:  "#232736",
//     line2: "#2d334b",
//     text:  "#f8fafc",
//     muted: "white",
//     dim:   "#334155",
//     lime:  "azure",  // teal/toska — dark mode
//     navBg: "rgba(8,8,8,0.92)",
//   },
//   light: {
//     bg:    "#f5f4f0",
//     bg2:   "#eceae3",
//     bg3:   "#e0ddd4",
//     line:  "#d4d0c8",
//     line2: "#b8b4a8",
//     text:  "#0a0b10",
//     muted: "#4a4a55",
//     dim:   "#9a9898",
//     lime:  "azure",  // teal/toska lebih gelap agar kontras di light mode
//     navBg: "rgba(245,244,240,0.92)",
//   },
// };

// /* ─────────────────────────────────────────
//    HOOKS
// ───────────────────────────────────────── */
// function useInView(threshold = 0.3) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// function useCounter(target, duration, start) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     if (!start) return;
//     const t0 = performance.now();
//     const ease = (t) => 1 - Math.pow(1 - t, 3);
//     function tick(now) {
//       const p = Math.min((now - t0) / duration, 1);
//       setCount(Math.round(ease(p) * target));
//       if (p < 1) requestAnimationFrame(tick);
//     }
//     requestAnimationFrame(tick);
//   }, [target, duration, start]);
//   return count;
// }

// /* ─────────────────────────────────────────
//    SUB-COMPONENTS
// ───────────────────────────────────────── */

// function Kicker({ children, C }) {
//   return (
//     <span style={{
//       fontFamily: "'Space Mono', monospace",
//       fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
//       color: C.lime, marginBottom: 16, display: "block",
//     }}>
//       {children}
//     </span>
//   );
// }

// function BigTitle({ children, style, C }) {
//   return (
//     <h2 style={{
//       fontFamily: "'Bebas Neue', sans-serif",
//       fontSize: "clamp(32px,6vw,76px)",
//       lineHeight: 1.2, letterSpacing: "0.01em", color: C.text,
//       ...style,
//     }}>
//       {children}
//     </h2>
//   );
// }

// function BtnMain({ children, href, style, C }) {
//   return (
//     <Link 
//       to={href || "/"} 
//       draggable={false}
//       className="
//       -translate-y-[3px] translate-x-[-3px]
//       [box-shadow:4px_6px_0_#f1f5f9]
//       dark:[box-shadow:4px_4px_0_#99a3b1]
//       bg-blue-950
//       hover:translate-y-0 hover:translate-x-0
//       border border-slate-300
//       hover:[box-shadow:0_0_0_#f1f5f9]
//       dark:hover:[box-shadow:0_0_0_#94a3b8]
//       active:translate-y-[2px] active:translate-x-[2px]
//       active:[box-shadow:none]
//       active:bg-slate-300 dark:active:bg-slate-800
//       rounded-xl hover:bg-blue-800 active:scale-[0.98] opacity-100 text-[azure] select-none w-[90vw] relative flex justify-center items-center md:w-max text-center" // Tambahkan class ini
//       style={{
//         fontFamily: "'Space Grotesk', sans-serif",
//         fontSize: 13, fontWeight: 700, 
//         letterSpacing: "0.05em", 
//         textTransform: "uppercase",
//         padding: "16px 46px", 
//         border: "1px solid azure", 
//         cursor: "pointer", 
//         textDecoration: "none",
//         display: "inline-block", 
//         opacity: 1,
//         boxSizing: "border-box", 
//         ...style,
//       }}
//       onMouseOver={e => e.currentTarget.style.opacity = "1"}
//       onMouseOut={e => e.currentTarget.style.opacity = "1"}
//     >
//       {children}
//     </Link>
//   );
// }

// function BtnGhost({ children, href, style, C }) {
//   return (
//     <Link 
//       draggable={false}
//       to={href || "/"} 
//       className="select-none w-[86vw] md:w-auto text-center"
//       target="__blank" 
//       style={{
//       fontFamily: "'Space Grotesk', sans-serif",
//       fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
//       padding: "14px 24px", border: `1px solid ${C.line2}`,
//       background: "azure", cursor: "pointer",
//       textDecoration: "none", display: "inline-block", transition: "all 0.15s",
//       ...style,
//     }}
//       onMouseOver={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.text; }}
//       onMouseOut={e => { e.currentTarget.style.borderColor = C.line2; e.currentTarget.style.color = C.muted; }}
//     >
//       {children}
//     </Link>
//   );
// }

// function AlertPop({ visible, C }) {
//   return (
//     <div style={{
//       position: "absolute", bottom: 12, right: 12,
//       background: C.bg2,
//       borderLeft: `3px solid ${C.lime}`,
//       padding: "10px 14px", maxWidth: 200,
//       transition: "all 0.5s cubic-bezier(0.34,1.56,0.64,1)",
//       transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
//       opacity: visible ? 1 : 0,
//     }}>
//       <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: C.lime, letterSpacing: "0.05em", marginBottom: 2 }}>@BudiSantoso</div>
//       <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, lineHeight: 1, color: C.text, letterSpacing: "0.02em" }}>Rp 150.000</div>
//       <div style={{ fontSize: 10, color: C.muted, marginTop: 3, lineHeight: 1.4 }}>"Semangat terus ngodingnya bang!"</div>
//     </div>
//   );
// }

// function Hero({ C, isDark }) {
//   const [alertVisible, setAlertVisible] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   const rotate = useMotionValue(0);
//   const smoothRotate = useSpring(rotate, {
//     stiffness: 120,
//     damping: 12,
//   });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;

//     const offset = e.clientX - centerX;

//     rotate.set(offset * 0.01);
//   };

//   const handleMouseLeave = () => {
//     rotate.set(0);
//   };

//   useEffect(() => {
//     const cycle = () => {
//       setAlertVisible(false);
//       setTimeout(() => setAlertVisible(true), 1200);
//     };
//     const id = setInterval(cycle, 5000);
//     setTimeout(() => setAlertVisible(true), 600);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section id="home"
//       className="select-none md:mt-0 bg-blue-900 !border-b border-[azure] hero-wrapper md:py-0 min-h-max md:h-[95vh] overflow-hidden relative"
//       style={{
//         display: "grid",
//         gridTemplateRows: "1fr auto",
//         paddingTop: 70,
//       }}
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>

//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 // stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//                 className="stroke-white/30 md:stroke-white/50"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       <img src="/img7.png" alt="image man" className="absolute select-none md:flex hidden bottom-0 md:bottom-[-40px] left-[4%] 2xl:left-[4%] md:left-[-257px] w-[44%] md:w-[32%] z-[6]" />
//       {/* <img src="/woman1.png" alt="image woman" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] left-[-34px] md:left-[-22px] 2xl:left-[-32px] w-[46%] md:w-[43.5%] z-[6]" /> */}
//       <img src="/img2.png" alt="image woman" className="absolute select-none bottom-0  md:flex hidden md:bottom-[-17px] right-[6%] w-[26%] z-[6]" />
//       {/* <img src="/man1.png" alt="image man" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] right-[-17px] md:right-[-208px] w-[39.5%] md:w-[40%] z-[999]" /> */}
//       <div className="absolute bottom-0 hidden md:flex z-[5]">
//         <Marquee C={C} />
//       </div>
//       {/* Main Content */}
//       <div
//         style={{ zIndex: 4, transition: "border-color 0.4s" }}
//         className="select-none relative top-[-40px] hero-main-grid h-full flex items-center"
//       >
//         <div
//           className="select-none text-center mx-auto w-full flex flex-col !pt-0 md:!pt-[20px] justify-center items-center px-6"
//           style={{ paddingBottom: "0px" }}
//         >

//         <img
//           src="/logttt.png"
//           alt="img"
//           loading="lazy"
//           className="select-none w-[90%] md:hidden 2xl:hidden !mt-[-53px]"
//           onContextMenu={(e) => e.preventDefault()}
//           onDragStart={(e) => e.preventDefault()}
//           draggable={false}
//         />
//         {/* Judul Hero */}
//          <h1 className="select-none hero-title md:!mt-[-10px] 2xl:!mt-[-34px] font-['Bebas_Neue'] leading-[0.85] tracking-[-0.01em] text-white mb-4 text-center hidden md:flex flex-wrap items-center justify-center gap-[0.1em] transition-colors duration-400">
            
//           <span className="relative top-[-10px] text-[2.81rem] lg:text-8xl 2xl:text-[7rem] w-[100vw] md:w-[80vw] select-none hidden md:flex items-center justify-center">
//             <span className="flex md:gap-x-5 flex-wrap w-[100vw] md:w-[80vw] relative mt-10 text-center justify-center items-center">

//               {/* Banner + tali */}
//               <motion.div
//                 style={{
//                   rotate: isMobile ? 0 : smoothRotate,
//                   transformOrigin: "top center",
//                 }}
//                 animate={
//                   isMobile
//                     ? {}
//                     : {
//                         x: [-8, 8, -8],
//                       }
//                 }
//                 transition={{
//                   x: {
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   },
//                 }}
//                 onMouseMove={!isMobile ? handleMouseMove : undefined}
//                 onMouseLeave={!isMobile ? handleMouseLeave : undefined}
//                 className="relative inline-block"
//               >
//                 {/* Tali kiri */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white -rotate-30 top-[-34vh] left-[-64px] md:flex hidden" />

//                 {/* Tali kanan */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white rotate-30 top-[-34vh] right-[-64px] md:flex hidden" />

//                 {/* Banner */}
//                   <span className="md:!inline-block !hidden md:!px-2 2xl:min-w-[68vw] rounded-xl min-w-[100vw] md:min-w-[69vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   STREAMINGNYA JADI LEBIH CUAN
//                 </span>
//                 <span className="!inline-block md:!hidden md:!px-2 2xl:min-w-[70vw] rounded-xl min-w-[100vw] md:min-w-[64vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   POTONGAN HANYA 
//                   <span className="relative w-max">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-0 w-full" />
//                     3.5%
//                   </span>
//                 </span>
//               </motion.div>

//               {/* Tetap diam */}
//               <span className="md:!inline-block !hidden">
//                 POTONGAN HANYA   
//                 <span className="relative w-max !ml-4">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-3 w-full right-0" />
//                     3.5%
//                   </span>
//               </span>
//               <span className="!inline-block md:!hidden">
//                 UNTUK SETIAP DUKUNGAN MASUK
//               </span>

//             </span>
//           </span>

//           </h1>

//           {/* <br className="md:hidden flex" /> */}
//           <br className="hidden 2xl:!flex md:hidden" />

//           {/* Deskripsi */}
//           <p
//             className="select-none md:!mb-[26px] !mb-[20px] w-[86vw] !py-1 md:max-w-[50vw] leading-normal md:!leading-loose"
//             style={{
//               fontFamily: "'Space Grotesk', sans-serif",
//               fontSize: "clamp(13px, 1.5vw, 16px)",
//               color: "rgba(255,255,255,0.8)",
//               // marginBottom: 36,
//               textAlign: "center",
//             }}
//           >
//             Platform Dukungan streamer asal Indonesia dengan potongan terkecil yaitu 3.5%. 
//           </p>

//           {/* Container Tombol */}
//           <div className="select-none mb-20 w-full max-w-md md:max-w-none px-4">
//             <div className="select-none flex flex-col md:flex-row items-center gap-4 w-full justify-center">
//               <BtnMain href="/register" C={C}>
//                 <p draggable={false} className="select-none w-full flex justify-center items-center mx-auto text-center flex items-center gap-2">
//                   Mulai Sekarang - Gratis
//                 </p>
//               </BtnMain>
//             </div>
//           </div>

//           <br />
//           <br />

//           {/* BOUNCING MOUSE */}
//           <div className="select-none hidden md:flex flex-col items-center">
//             <div 
//               style={{
//                 width: "28px",
//                 height: "48px",
//                 border: `2px solid azure`,
//                 borderRadius: "9999px",
//                 position: "relative",
//                 display: "flex",
//                 justifyContent: "center",
//                 opacity: 0.75,
//               }}
//             >
//               <div
//                 style={{
//                   width: "5px",
//                   height: "10px",
//                   background: 'azure',
//                   borderRadius: "9999px",
//                   position: "absolute",
//                   top: "8px",
//                   animation: "mouseScroll 2s infinite ease-in-out",
//                 }}
//               />
//             </div>

//             <p 
//               style={{
//                 marginTop: "14px",
//                 fontSize: "10px",
//                 letterSpacing: "0.12em",
//                 color: 'azure',
//                 fontFamily: "'Space Mono', monospace",
//                 textTransform: "uppercase",
//               }}
//             >
//               Scroll ke bawah
//             </p>
//           <br className="md:hidden flex" />
//         </div>
//         </div>
//       </div>
//       {[
//         { left: "2%", dur: "7s",   delay: "1.2s", emoji: "💰" },
//         { left: "6%", dur: "5s", delay: "0s",   emoji: "🤑" },
//         { left: "10%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "15%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "20%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "27%", dur: "7.5s", delay: "1.5s", emoji: "💵" },
//         { left: "36%", dur: "6s",   delay: "0.2s", emoji: "💰" },
//         { left: "42%", dur: "6s",   delay: "0.2s", emoji: "💵" },
//         { left: "48%", dur: "7s",   delay: "0s",   emoji: "👍" },
//         { left: "55%", dur: "6.5s", delay: "0.8s", emoji: "💵" },

//         { left: "38%", dur: "6s",   delay: "1s", emoji: "💵" },
//         { left: "44%", dur: "6s",   delay: "1s", emoji: "💰" },
//         { left: "50%", dur: "7s",   delay: "1s",   emoji: "👍" },
//         { left: "57%", dur: "6.5s", delay: "1s", emoji: "💵" },

//         { left: "65%", dur: "9s",   delay: "1.8s", emoji: "💰" },
//         { left: "70%", dur: "7.5s", delay: "0.4s", emoji: "🤑" },
//         { left: "76%", dur: "6s",   delay: "1.3s", emoji: "👍" },
//         { left: "82%", dur: "8s",   delay: "0s",   emoji: "💵" },
//         { left: "88%", dur: "7s",   delay: "0.6s", emoji: "💰" },
//         { left: "92%", dur: "6.5s", delay: "1.1s", emoji: "🤑" },
//         { left: "90%", dur: "7s",   delay: "1s", emoji: "💰" },
//         { left: "95%", dur: "6.5s", delay: "1.5s", emoji: "👍" },
//       ].map((item, i) => (
//         <span
//           key={i}
//           className="thumb-float md:flex hidden"
//           style={{
//             left: item.left,
//             "--size": "26px",
//             "--dur": item.dur,
//             "--delay": item.delay,
//             "--rot": `${i % 2 === 0 ? "-" : ""}${6 + (i % 5) * 3}deg`,
//           }}
//         >
//           {item.emoji}
//         </span>
//       ))}
//       {/* Global CSS (tambahkan animasi galaxy) */}
//       <style>{`
//        @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         @keyframes waveLeft {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes waveRight {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(-10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes wavePulse {
//           0% { 
//             transform: scale(1); 
//             opacity: 0.6;
//           }
//           50% { 
//             transform: scale(1.2); 
//             opacity: 1;
//           }
//           100% { 
//             transform: scale(0.9); 
//             opacity: 0.7;
//           }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         {/* Tambahkan di dalam <style> yang sudah ada, setelah animasi lainnya */}
//         @keyframes floatUpHero {
//           0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//           10%  { opacity: 0.7; }
//           85%  { opacity: 0.5; }
//           100% { transform: translateY(-44vh) scale(1.1) rotate(calc(var(--rot) + 15deg)); opacity: 0; }
//         }
          
//         .thumb-float {
//           position: absolute;
//           bottom: -30px;
//           animation: floatUpHero var(--dur) ease-in infinite;
//           animation-delay: var(--delay);
//           pointer-events: none;
//           user-select: none;
//           z-index: 2;
//           font-size: var(--size);
//         }
//       `}</style>
//     </section>
//   );
// }

// const MARQUEE_ITEMS = [
//   { name: "BudiSantoso",    amount: "150.000" },
//   { name: "RizkyGamer",     amount: "50.000"  },
//   { name: "SultanStream",   amount: "500.000" },
//   { name: "AnonymDonatur",  amount: "25.000"  },
//   { name: "FansSetia",    amount: "100.000" },
//   { name: "DeniSetiawan",    amount: "250.000" },
//   { name: "StreamerBro",    amount: "75.000"  },
//   { name: "BudiGamer11",     amount: "1.000.000" },
// ];

// function Marquee({ C }) {
//   const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
//   return (
//     <div style={{ overflow: "hidden", borderBottom: `1px solid ${C.line}`, background: C.bg2, transition: "background 0.4s, border-color 0.4s" }}>
//       <div style={{ display: "flex", animation: "marquee 28s linear infinite", width: "max-content" }}>
//         {items.map((item, i) => (
//           <div key={i} style={{
//             padding: "14px 32px", borderRight: `1px solid ${C.line}`,
//             fontFamily: "'Space Mono',monospace", fontSize: 11,
//             letterSpacing: "0.06em", textTransform: "uppercase", color: C.muted,
//             display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
//             transition: "color 0.4s, border-color 0.4s",
//           }}>
//             <span style={{ width: 4, height: 4, borderRadius: "0%", background: C.lime, display: "inline-block", flexShrink: 0, transition: "background 0.4s" }} />
//             <span style={{ color: C.text, fontWeight: 700 }}>{item.name}</span>
//             <span>mengirim</span>
//             <span style={{ color: C.lime, fontWeight: 700 }}>Rp.{item.amount}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// const PLATFORMS = [
//   { name: "Saweria",    feeDonate: 5.0,  feeWd: 5000,  feeWdLabel: "Rp 5.000", feeMaintenance: "Rp. 10.000",  winner: true },
//   { name: "TapTipTup", feeDonate: 3.5,  feeWd: 4000,  feeWdLabel: "Rp 4.000" },
//   { name: "Sociabuzz",  feeDonate: 5.0,  feeWd: 4500,  feeWdLabel: "Rp 4.500", winner: true },
//   // { name: "TipTap",  feeDonate: 3.0,  feeWd: 6.500,  feeWdLabel: "Rp 6.500" },
// ];

// function OverlayCustom({ C }) {
//   const ITEMS = [
//     { title: "Kustom Tema & Warna", desc: "Pilih 4 tema berbeda. Ubah warna, font, dan animasi sesuai brand stream-mu" },
//     { title: "Suara per Nominal", desc: "Sultan dapat sound kenceng! 16+ preset audio, atur sendiri tiap tier Dukungan" },
//     { title: "Posisi & Ukuran Bebas", desc: "Drag & drop posisi alert, goal bar, dan leaderboard langsung dari dashboard" },
//   ];

//   const TAGS = ["OBS Studio", "Streamlabs OBS", "YouTube Live", "TikTok Live", "Twitch", "Facebook Gaming", "Instagram Live"];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[55px] !py-[64px] !pt-[35px] flex-col justify-center items-center"
//     >
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>

//       <div className="relative w-[90vw] md:w-[83vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-4">
//           <Kicker C={C}>Desain & Akses</Kicker>

//           {/* Judul dengan badge "able" */}
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             lineHeight: 1.05, letterSpacing: "0.01em", color: "white",
//             marginBottom: 16, display: 'flex'
//           }}>
//             KESUKAAN SI<div className="w-4 md:flex hidden"></div>PALING{" "}
//             <span 
//             className="!ml-2 md:!ml-3.5"
//             style={{
//               display: "inline-block",
//               borderRadius: 8,
//             }}>
//               FLEX
//             </span>
//             <span style={{ color: "azure" }}>IBEL</span>
//           </h2>
//         </Reveal>

//         {/* ── CARDS ── */}
//         <StaggerGroup
//           className="grid rounded-xl gap-7 grid-cols-1 md:grid-cols-3 w-full"
//           style={{
//             border: "1px solid rgba(255,255,255,0.08)",
//             alignItems: "start",   // ← TAMBAHKAN INI
//           }}
// >
//           {ITEMS.map((item, i) => {
//             const isLast = i === PLATFORMS.length - 1;
//             return (
//               <StaggerItem
//                 className={'md:!!py-[36px] border border-[azure] md:!px-[28px] !py-[36px] !px-4'}
//                 key={item.num}
//                 style={{
//                   // padding: "36px 28px",
//                   // borderRight: i < ITEMS.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
//                   background: "#0d2b45",
//                   position: "relative",
//                   borderRadius: 14,
//                   // borderRight: !isLast ? `1px solid ${C.line}` : "none",
//                   transition: "background 0.2s",
//                 }}
//               >
//                 <div style={{
//                   fontFamily: "'Bebas Neue', sans-serif",
//                   fontSize: 26, lineHeight: 1.1,
//                   color: "white",
//                   marginBottom: 30,
//                   marginTop: 4
//                 }}>
//                   {item.title}
//                 </div>

//                 <div style={{
//                   height: 1,
//                   background: "azure",
//                   marginBottom: 14,
//                 }} />

//                 <div style={{
//                   fontFamily: "'Space Grotesk', sans-serif",
//                   fontSize: 13.5, lineHeight: 1.65,
//                   color: "white", paddingTop: 2
//                 }}>
//                   {item.desc}
//                 </div>
//               </StaggerItem>
//             )}
//           )}
//         </StaggerGroup>

//         {/* ── TAGS ── */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28, justifyContent: "center" }}>
//           {TAGS.map((t) => (
//             <span key={t} style={{
//               fontFamily: "'Space Mono', monospace", fontSize: 10,
//               letterSpacing: "0.06em", textTransform: "uppercase",
//               padding: "6px 14px",
//               border: "1px solid rgba(173,216,230,0.7)",
//               color: "rgba(173,216,230,1)", borderRadius: 8,
//             }}>
//               {t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// function NominalSection({ C }) {
//   const ITEMS_GIFT = [
//     { emoji: "💎", name: "Diamond",    price: "10.000"  },
//     { emoji: "🍣", name: "Sushi",      price: "5.000"   },
//     { emoji: "🪷", name: "Kembang",    price: "2.000"   },
//     { emoji: "🚀", name: "Roket",      price: "25.000"  },
//     { emoji: "👑", name: "Mahkota",    price: "50.000"  },
//     { emoji: "🎮", name: "Controller", price: "7.500"   },
//     { emoji: "🔥", name: "Fire",       price: "1.000"   },
//     { emoji: "🏆", name: "Trophy",     price: "100.000" },
//   ];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[50px] !py-[20px] !pt-[0px] flex-col justify-center items-center"
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>
      
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="nominal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#nominal-grid)" />
//         </svg>
//       </div>

//       <div className="relative w-[90vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-12">
//           <Kicker C={C}>Cara Kirim Dukungan</Kicker>
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             display: 'flex',
//             lineHeight: 1.05, color: "white", letterSpacing: "0.01em", marginBottom: 16,
//           }}>
//             NOMINAL BISA{" "}
//             <span style={{ color: "azure" }} className="md:flex hidden !mx-3">KIRIM</span>{" "}
//             <span style={{ color: "white" }} className="md:inline"><span className="md:hidden inline">,</span> ITEM <span className="md:inline hidden">JUGA</span> BISA</span>
//           </h2>
//           <p className="!mb-12" style={{
//             fontFamily: "'Space Grotesk', sans-serif",
//             fontSize: "clamp(13px, 1.4vw, 15px)",
//             color: "white", maxWidth: '90vw', lineHeight: 1.7,
//           }}>
//             Kirim nominal <strong style={{ color: "cyan" }}>Rp 10.000</strong> atau <strong style={{ color: "cyan" }}>Rp 150.000</strong>,
//             atau kirim item <strong style={{ color: "cyan" }}>💎 Diamond ×10</strong>, <strong style={{ color: "cyan" }}>🍣 Sushi ×3</strong>, <strong style={{ color: "cyan" }}>🪷 Kembang ×5</strong>
//           </p>
//         </Reveal>

//         {/* ── DUA KOLOM UTAMA ── */}
//         <StaggerGroup className="flex flex-col md:flex-row gap-6 items-stretch mb-10">

//           {/* KIRI — Mode Nominal */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//               className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[14px]"
//               style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>💸</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE NOMINAL</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "white", letterSpacing: "0.06em" }} className="md:flex hidden">KETIK BERAPA SAJA</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">
//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     RizkyGamer99 🎮
//                   </div>
//                 </div>

//                 {/* Input nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NOMINAL — KETIK BEBAS</div>
//                   <div style={{
//                     background: "azure", borderRadius: 8, padding: "12px 16px",
//                     border: '1px solid #0d2b45',
//                     display: "flex", justifyContent: "space-between", alignItems: "center",
//                   }}>
//                     <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "black", lineHeight: 1, position: 'relative', top: 2 }}>Rp 1.275.000</span>
//                   </div>
//                 </div>

//                 {/* Quick pick nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>ATAU PILIH CEPAT</div>
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
//                     {["Rp 1rb", "Rp 5rb", "Rp 10rb", "Rp 25rb", "Rp 50rb", "Rp 100rb"].map((v, i) => (
//                       <div key={v} style={{
//                         padding: "6px 12px", borderRadius: 6,
//                         background: i === 4 ? "#99FFFF" : "#f1f5f9",
//                         border: "1px solid #0d2b45",
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Pesan */}
//                 <div style={{ marginBottom: 20 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>PESAN</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, 
//                     height: '190.5px',
//                     padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: "#000",
//                   }}>
//                     "GG bang, mainnya mantap! 🔥"
//                   </div>
//                 </div>
//               </div>
              
//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Bayar via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>

//           {/* KANAN — Mode Item */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//             className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[20px]"
//             style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>🎁</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE ITEM / GIFT</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em" }} className="md:flex hidden">PILIH ITEM, TENTUKAN JUMLAH</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">

//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     SultanStream 👑
//                   </div>
//                 </div>

//                 {/* Grid item */}
//                 <div style={{ marginBottom: 14 }}>
//                   {/* <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>PILIH ITEM</div> */}
//                   <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
//                     {ITEMS_GIFT.map((item, i) => (
//                       <div
//                         key={item.name}
//                         className={`${(item.name === "Controller" || item.name === "Fire") ? "hidden md:block" : ""} !pt-[4px] !pb-[10px] md:!py-[10px] md!px-[6px]`}
//                         style={{
//                           borderRadius: 8,
//                           background: i === 0 ? "#99FFFF" : "#f8fafc",
//                           border: i === 0 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                           textAlign: "center", cursor: "pointer",
//                         }}>
//                         <div style={{ fontSize: 22, marginBottom: 4 }}>{item.emoji}</div>
//                         <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 10, fontWeight: 700, color: "#000", marginBottom: 2 }}>{item.name}</div>
//                         <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000" }}>{item.price}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Jumlah item */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>JUMLAH</div>
//                   <div style={{ display: "flex", gap: 6 }}>
//                     {["×1", "×3", "×5", "×10", "×20"].map((v, i) => (
//                       <div key={v} style={{
//                         flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 6,
//                         background: i === 2 ? "#99FFFF" : "#f1f5f9",
//                         border: i === 2 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                         fontFamily: "'Bebas Neue',sans-serif", fontSize: 16,
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Total */}
//                 <div style={{
//                   background: "#f0fffe", border: "1px solid #0d2b45",
//                   borderRadius: 8, padding: "21.5px 16px", marginBottom: 16,
//                   display: "flex", justifyContent: "space-between", alignItems: "center",
//                 }}>
//                   <div>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>TOTAL DIKIRIM</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>💎 Diamond ×5</div>
//                   </div>
//                   <div style={{ textAlign: "right" }}>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>NILAI</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>Rp 50.000</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Kirim Item via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>
//         </StaggerGroup>

//         {/* CTA */}
//         <div className="flex justify-center !mt-12">
//           <BtnMain href={`${window.location}/donate/taptiptup`} C={C}>Coba Kirim Dukungan Sekarang</BtnMain>
//         </div>
//       </div>
//     </section>
//   );
// }

// function FeeComparison({ C }) {
//   const maxFee = Math.max(...PLATFORMS.map(p => p.fee));

//   return (
//     <section id="biaya" className="md:!pt-[40px] !pt-[10px] md:!px-0 md:!pb-[60px] flex flex-col bg-blue-900 justify-center items-center relative overflow-hidden"
//       style={{ 
//         transition: "border-color 0.4s",
//         '@media (maxWidth: 768px)': {          
//           padding: '10px 0px 30px 0px'
//         }
//       }}>

//       <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       {/* ===== GALAXY / BLACKHOLE EFFECT ===== */}
//       <div className="pointer-events-none select-none absolute inset-0" style={{ zIndex: 0 }}>
//         {/* Bintang-bintang */}
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 80 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.5 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.1}
//             />
//           ))}
//         </svg>

//         {/* Aurora galaxy di sudut */}
//         <div style={{
//           position: "absolute", top: "-20%", left: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 15s ease-in-out infinite alternate",
//         }} />
//         <div style={{
//           position: "absolute", top: "-20%", right: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 18s ease-in-out infinite alternate-reverse",
//         }} />
//       </div>

//       <style>{`
//         @keyframes blackhole-pulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
//           50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.85; }
//         }
//         @keyframes disk-spin {
//           from { transform: translate(-50%, -50%) rotateX(70deg) rotate(0deg); }
//           to   { transform: translate(-50%, -50%) rotateX(70deg) rotate(360deg); }
//         }
//         @keyframes aurora-drift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(5%, 8%) scale(1.1); }
//         }
//         @keyframes star-twinkle {
//           0%, 100% { opacity: 0.7; }
//           50% { opacity: 0.2; }
//         }
//       `}</style>

//       {/* Header */}
//       <Reveal className="select-none text-center flex flex-col justify-center items-center !py-11 !md:py-20 !px-5 transition-colors duration-400 relative z-[2]">
//         <Kicker C={C}>Transparansi Biaya</Kicker>
        
//         <BigTitle C={C}>POTONGAN TERKECIL DI{" "}
//           <span style={{ color: C.lime }}>KELASNYA</span>
//         </BigTitle>
//       </Reveal>

//       {/* Grid perbandingan */}
//       <StaggerGroup className="select-none h-max w-[90vw] relative grid gap-5 grid-cols-1 md:grid-cols-3"
//         style={{ zIndex: 40, borderRadius: 10, }}
//         >
//           {PLATFORMS.map((p, i) => {
//             const barWidth = Math.round((p.feeDonate / maxFee) * 100);
//             const isLast = i === PLATFORMS.length - 1;
//             const isMobile = window.innerWidth < 768;

//             return (
//               <StaggerItem key={p.name}
//                 className={'md:!py-[24px] md:!px-[24px] !py-[24px] !px-4'}
//                 style={{
//                   position: 'relative',
//                   overflow: 'hidden',   // ← wajib agar pita terpotong rapi
//                   // padding: "24px 24px",
//                   borderRadius: 10,
//                   borderBottom: isMobile ? `1px solid ${C.line}` : "none",
//                   background: "azure",
//                   border: '1px solid #ffffff80',
//                   transition: "all 0.4s",
//                 }}>

//                 {/* Ribbon hanya di kartu ke-2 */}
//                 {i === 1 && (
//                   <div 
//                   className="bg-cyan-500"
//                   style={{
//                     position: 'absolute',
//                     top: 10,
//                     right: -24,
//                     width: 90,
//                     // background: '#0d2b45',
//                     color: '#fff',
//                     textAlign: 'center',
//                     fontFamily: "'Space Mono', monospace",
//                     fontSize: 9,
//                     fontWeight: 500,
//                     letterSpacing: '0.08em',
//                     padding: '7.5px 0 5px 0',
//                     transform: 'rotate(45deg)',
//                     textTransform: 'uppercase',
//                     zIndex: 10,
//                   }}>
//                     terkecil
//                   </div>
//                 )}
//                 <div style={{ fontSize: 24, fontWeight: 700, color: "#000000", marginBottom: 28, marginTop: 6, fontFamily: "'Space Grotesk',sans-serif" }}>
//                   {p.name}
//                 </div>

//                 {/* Progress bar */}
//                 <div style={{ height: 1, background: C.line2, borderRadius: 2, marginBottom: 16, marginTop: 14 }}>
//                 </div>

//                 {/* Fee donate */}
//                <div style={{ marginBottom: 12 }}>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, lineHeight: 1, color: "#000000" }}>
//                   {p.feeDonate.toFixed(1)}% + {p.feeWdLabel || '—'}{p.name === 'Saweria' ? ` + ${p.feeMaintenance || ''}` : ''}
//                 </div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: "black", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 10 }}>
//                   {p.name === 'TapTipTup' ? 'Per Dukungan + WD semua metode' : p.name === 'Saweria' ? 'Per Dukungan + WD Bank + Pemeliharaan' : 'Per Dukungan + WD Bank'}
//                 </div>
//               </div>
//               </StaggerItem>
//             );
//           })}
//       </StaggerGroup>
//     </section>
//   );
// }

// function Footer({ C }) {
//   return (
//     <footer className="select-none text-center flex justify-center items-center" style={{ background: C.bg2, display: "grid", gridTemplateColumns: "1fr", transition: "border-color 0.4s" }}>
//       <div className="select-none w-full text-center mx-auto flex flex-col justify-between items-center" style={{ padding: "20px 32px", borderRight: `1px solid ${C.line}`, transition: "border-color 0.4s" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 15, marginTop: 6, marginBottom: 12, color: C.text, transition: "color 0.4s" }}>
//           TapTipTup
//         </div>
//         <div className="md:flex items-center gap-1">
//           <span style={{ fontSize: 11, color: C.muted, transition: "color 0.4s" }}>
//             Platform Dukungan streaming terbaik untuk konten kreator Indonesia.
//           </span>
//           <a href="/privacy-policy" style={{ fontSize: 11, color: '#38bdf8', transition: "color 0.4s", whiteSpace: "nowrap" }}>
//             Kebijakan privasi
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* ─────────────────────────────────────────
//    GLOBAL STYLES
// ───────────────────────────────────────── */
// function buildGlobalStyles(C) {
//   return `
//   @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;1,400&display=swap');
//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//   html { scroll-behavior: smooth; }
//   body { -webkit-font-smoothing: antialiased; overflow-x: hidden; }

//   @keyframes blink {
//     0%, 100% { opacity: 1; }
//     50% { opacity: 0.3; }
//   }
//   @keyframes marquee {
//     from { transform: translateX(0); }
//     to   { transform: translateX(-50%); }
//   }

//   .hide-mobile { display: flex !important; }
//   .show-mobile { display: none !important; }

//   .hero-title {
//     width: 100%;
//     max-width: 90vw;
//     margin-left: auto;
//     margin-right: auto;
//   }

//   @media (max-width: 1024px) {
//     .hero-title {
//       font-size: 7rem !important;
//     }
//   }

//   @media (max-width: 768px) {
//     .hide-mobile { display: none !important; }
//     .show-mobile { display: flex !important; }

//     .hero-title {
//       font-size: 3.5rem !important;
//       line-height: 1 !important;
//       padding: 0 20px;
//       gap: 0.1em !important;
//     }
//    .hero-title span {
//       display: inline-block; /* Gunakan inline-block, jangan block murni */
//       width: auto; /* Biarkan lebar mengikuti konten kecuali yang diberi w-full */
//     }
    
//     /* Hanya span yang merupakan anak langsung dan punya class w-full yang mengambil 1 baris */
//     .hero-title > span.w-full {
//       display: block;
//       width: 100%;
//     }
//     .hero-main-grid { grid-template-columns: 1fr !important; }
//     .how-steps-grid,
//     .testimonials-grid,
//     .pricing-grid,
//     .feat-list-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .how-steps-grid > div,
//     .testimonials-grid > div,
//     .pricing-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//     .cta-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .cta-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//   }
// `;
// }


// const SHARE_TEMPLATES = {
//   1: {
//     label: "Alert Dukungan Real-Time",
//     ig: [
//       { platform: "Instagram Caption", text: `🎮 Streamer Indo, dengerin dulu!\n\nTired of potongan Dukungan gede?\nTapTipTup cuma ambil 3.5% — sisanya buat kamu! 💸\n\n✅ Alert OBS real-time\n✅ QRIS + Transfer langsung\n✅ Sound kustom per tier\n✅ Gratis selamanya (plan basic)\n\nCoba sekarang di taptiptup.web.id 🔗\n\n#Streamer #StreamingIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Hei streamer! 👋\n\nDukungan kamu dipotong berapa?\n5%? 10%?\n\nTapTipTup: cuma 3.5% ✨\nAlert langsung di OBS-mu!\n\nLink di bio → taptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Streamer Indonesia, ini buat kalian 🧵\n\nTapTipTup = platform Dukungan lokal dengan potongan TERKECIL. Cuma 3.5%.\n\n✅ Alert OBS real-time\n✅ Sound custom per tier\n✅ QRIS & transfer bank\n✅ Gratis untuk mulai\n\nCoba gratis → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Para streamer, pernah ngerasa rugi kena potongan Dukungan gede?\n\nSaya baru cobain TapTipTup — potongannya cuma 3.5%! Setup OBS-nya juga gampang, kurang dari 5 menit udah live.\n\nCoba gratis di taptiptup.web.id 🚀` }
//     ]
//   },
//   2: {
//     label: "Dashboard & Fitur Lengkap",
//     ig: [
//       { platform: "Instagram Caption", text: `Level up stream kamu dengan TapTipTup! 🚀\n\nBukan cuma terima Dukungan —\nDashboard lengkap buat manage semuanya:\n📊 Riwayat Dukungan real-time\n🏆 Leaderboard top donor\n🎯 Milestone & goal tracker\n🗳️ Poll langsung dari penonton\n\nGratis untuk mulai. Pro mulai 49rb/bulan.\n\ntaptiptup.web.id ✨\n\n#ContentCreator #StreamerIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Dashboard Dukungan streamer terlengkap 📊\n\n→ Real-time analytics\n→ Top donor leaderboard\n→ Poll & subathon timer\n→ Setup OBS < 5 menit\n\nGratis di taptiptup.web.id 🔥` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Nggak nyangka ada platform Dukungan streamer lokal sekeren ini.\n\nTapTipTup punya:\n📊 Dashboard analytics real-time\n🏆 Leaderboard gamifikasi donor\n🎯 Milestone tracker di OBS\n🗳️ Live poll & subathon timer\n🖼️ Media alert dari donor\n\nDan setupnya literally 5 menit.\nGratis untuk mulai → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Sharing pengalaman pakai TapTipTup buat stream:\n\nFitur favoritku? Leaderboard donor langsung muncul di OBS. Penonton jadi kompetitif sendiri, malah bikin Dukungan naik! 😂\n\nPlus ada poll live yang bisa divotin penonton real-time, dan milestone goal yang keliatan progressnya.\n\ntaptiptup.web.id` }
//     ]
//   },
//   3: {
//     label: "Community & Streamer Network",
//     ig: [
//       { platform: "Instagram Caption", text: `Gabung komunitas streamer Indonesia bareng TapTipTup! 👥\n\nBukan cuma Dukungan —\nkamu bisa discover & follow sesama streamer,\nbangun network, dan collab bareng!\n\nMulai gratis, tanpa kartu kredit.\nLink di bio → taptiptup.web.id\n\nTag temen streamer kamu di sini! 👇\n\n#StreamerIndonesia #KomunitasStreamer #TapTipTup` },
//       { platform: "Instagram Story", text: `Streamer Indonesia berkembang bareng! 🤝\n\nTapTipTup punya fitur:\n✅ Temukan sesama streamer\n✅ Bangun network kolaborasi\n✅ Dukungan dengan potongan 3.5% aja\n\nTag temen streamer kamu!\ntaptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Shoutout buat semua streamer Indonesia 🇮🇩\n\nKalian deserve platform Dukungan yang:\n✅ Buatan lokal, paham kebutuhan kita\n✅ Potongan kecil (cuma 3.5%)\n✅ Ada komunitas sesama streamer\n✅ Setup OBS gampang & cepat\n\nTapTipTup hadir buat itu semua.\nGratis untuk mulai → taptiptup.web.id\n\nRT kalau bermanfaat! 🙏` },
//       { platform: "Facebook / Komunitas", text: `Buat semua streamer di grup ini —\n\nKalau kalian cari platform Dukungan yang:\n• Buatan Indonesia (paham ekosistem kita)\n• Potongan paling kecil (3.5%)\n• Ada fitur komunitas streamer\n• Setup simpel dan cepat\n\nTapTipTup jawabannya. Saya udah coba dan rekomendasinya 10/10 untuk streamer lokal.\n\nCoba gratis sekarang di taptiptup.web.id 🙏` }
//     ]
//   },
// };

// // Tambahkan komponen ini di file yang sama, setelah SharePromo dan sebelum export default

// // ─── DATA FAQ ───────────────────────────────────────────────────────────────
// const FAQ_DATA = [
//   {
//     q: "Saweria itu apa? Bedanya sama TapTipTup?",
//     a: "Saweria adalah platform Dukungan lokal yang sudah ada lebih dulu. TapTipTup hadir dengan potongan lebih kecil — hanya 3.5% — dibanding Saweria yang memotong 5%. Fitur kami juga lebih lengkap: Auto-inject OBS, leaderboard, poll live, subathon timer, dan sound tier kustom",
//   },
//   {
//     q: "Apakah saya bisa menggunakan TapTipTup tanpa live streaming?",
//     a: "Tentu bisa! Dukungan masuk ke akun kamu meskipun kamu tidak sedang live. Semua riwayat Dukungan bisa dicek di menu Transaksi kapan saja",
//   },
//   {
//     q: "Platform live streaming apa saja yang bisa diintegrasikan?",
//     a: "TapTipTup terintegrasi dengan semua software broadcasting yang mendukung Browser Source, seperti OBS Studio dan Streamlabs OBS (SLOBS). Bisa dipakai untuk YouTube Live, TikTok Live, Twitch, Facebook Gaming, dan Instagram Live",
//   },
//   {
//     q: "Berapa minimal Dukungan dan minimal penarikan dana?",
//     a: "Minimal Dukungan adalah Rp 1.000. Minimal penarikan dana adalah Rp 20.000. Biaya penarikan hanya Rp 4.000 — lebih murah dari platform lain",
//   },
//   {
//     q: "Berapa lama proses konfirmasi Dukungan sampai bisa dicairkan?",
//     a: "Memakan waktu 2 hari kerja untuk konfirmasi oleh Payment Gateway. Setelah itu saldo bertambah dan siap dicairkan. Contoh: Dukungan masuk 10 Januari jam 12.00 WIB, dana bisa dicairkan 12 Januari jam 12.00 WIB",
//   },
//   {
//     q: "Apakah dana Dukungan yang sudah dikirim bisa ditarik kembali?",
//     a: "Tidak. Dana Dukungan yang sudah dikirimkan tidak dapat ditarik kembali. Pastikan kamu sudah yakin sebelum mengirim Dukungan",
//   },
//   {
//     q: "Biaya apa saja yang dipotong dari Dukungan yang masuk?",
//     a: "Potongan platform TapTipTup hanya 3.5% dari setiap Dukungan. Biaya penarikan semua metode hanya sebesar Rp 4.000 saja. Tidak ada biaya tersembunyi lainnya",
//   },
//   {
//     q: "Bagaimana cara memasang overlay TapTipTup di OBS?",
//     a: "Masuk ke dashboard, salin URL overlay yang tersedia, lalu tambahkan sebagai Browser Source di OBS Studio. Prosesnya tidak lebih dari 5 menit. Tersedia video tutorial lengkap di halaman tutorial kami",
//   },
// ];

// const THEMES2 = [
//   { id: "modern",  label: "Taptip 1" },
//   // { id: "minimal", label: "Taptip 2" },
//   { id: "smooth",  label: "Taptip 3" },
//   { id: "gifCard", label: "Pop Card" },
// ];
 
// const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
// const ANIM_OPTIONS = [
//   { id: "bounce", label: "Bounce" },
//   { id: "slide",  label: "Slide"  },
//   { id: "fade",   label: "Fade"   },
// ];
 
// const PRESETS = [
//   { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
//   { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
//   { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
// ];
 
// const DEMO_DONORS = [
//   { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
//   { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
//   { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
//   { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
// ];
 
// const ANIM_VARIANTS = {
//   bounce: {
//     initial: { scale: 0.5, opacity: 0 },
//     animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
//     exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
//   },
//   slide: {
//     initial: { x: -60, opacity: 0 },
//     animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
//     exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
//   },
//   fade: {
//     initial: { y: -18, opacity: 0 },
//     animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
//     exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
//   },
// };

// const MEDIA_PRESETS = [
//   { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
//   { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
//   { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
//   { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
// ];

// function detectMediaType(url) {
//   if (!url) return 'image';
//   if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
//   if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
//   return 'image';
// }

// function getYouTubeEmbedUrl(url) {
//   const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
//   const id = match ? match[1] : '';
//   return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
// }

//  // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
// function AlertPreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;  // ← tambah ini
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const settings = {
//     theme:           cfg.theme,
//     primaryColor:    cfg.bg,
//     highlightColor:  cfg.hl,
//     textColor:       cfg.tx,
//     customIcon:      cfg.icon,
//     borderColor:     cfg.hl + "40",
//     progressBarColor: cfg.hl,
//     showTimestamp:   false,
//   };

//   const hl = settings.highlightColor;
//   const fg = settings.textColor;
//   const bg = settings.primaryColor;

//   const renderIconPreview = (icon) => {
//     if (!icon) return "❤️";
//     if (icon.startsWith("http") || icon.startsWith("/")) {
//       return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
//     }
//     return icon;
//   };

//   const scanlineStyle = {
//     position: "absolute", inset: 0,
//     backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
//     pointerEvents: "none", zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;
//   const dimBorder   = `1px solid ${hl}40`;

//   // ── MODERN ──────────────────────────────────────────────────────────────────
//   const modernInner = (
//     <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
//       <div style={scanlineStyle} />
//       <div style={{
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         background: hl + "18", borderBottom: pixelBorder,
//         padding: "7px 14px", position: "relative", zIndex: 2,
//       }}>
//         <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
//           {["#ff4444", "#ffaa00", hl].map((c, i) => (
//             <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
//           ))}
//         </div>
//       </div>
//       <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
//           <div style={{ flex: 1, minWidth: 0 }}>
//             <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
//               {donor.name}
//             </div>
//           </div>
//           <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
//             {renderIconPreview(settings.customIcon)}
//           </div>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
//           Rp {donor.amount.toLocaleString("id-ID")}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
//           <div style={{ display: "flex", gap: 3 }}>
//             {Array.from({ length: 8 }).map((_, i) => (
//               <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   const minimalInner = (
//     <div style={{ position: "relative", overflow: "hidden" }}>
//       <div style={scanlineStyle} />
//       <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
//           <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </span>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
//           {donor.name}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   const smoothInner = (
//     <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
//         <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
//         <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
//           {renderIconPreview(settings.customIcon)}
//         </div>
//       </div>
//       <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
//       <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
//         Rp {donor.amount.toLocaleString("id-ID")}
//       </div>
//       {donor.msg && (
//         <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
//       )}
//       <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
//       </div>
//     </div>
//   );

//   // ── GIF CARD ──────────────────────────────────────────────────────────────────
//   const gifCardInner = (
//     <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
//       <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
//         {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
//           <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
//         ) : (
//           <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
//         )}
//       </div>
//       <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
//             {donor.name} mengirim
//           </div>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </div>
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

//   const cardStyle = {
//     backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
//     color: fg,
//     borderRadius: 24,
//     width: "100%",
//     maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//     border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
//   };

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={animKey + "-" + cfg.theme + "-" + cfg.anim}
//         initial={variants.initial}
//         animate={variants.animate}
//         exit={variants.exit}
//         style={cardStyle}
//       >
//         {innerMap[settings.theme] ?? modernInner}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// // ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
// function MediaSharePreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const hl = cfg.hl;
//   const fg = cfg.tx;
//   const bg = cfg.bg;
//   const monospace = "'Inter', 'Courier New', monospace";
//   const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
//   const mType = detectMediaType(mediaUrl);

//   // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const scanlineStyle = {
//     position: 'absolute', inset: 0,
//     backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
//     pointerEvents: 'none', zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;

//   const MediaBlock = () => (
//     <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
//       {mType === 'youtube' ? (
//         <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
//           allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//       ) : (
//         <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//       )}
//     </div>
//   );

//   const wrapperBase = {
//     backgroundColor: bg, color: fg,
//     width: '100%',
//     overflow: 'hidden',
//   };

//   const theme = cfg.theme || 'modern';

//   // ── GIF CARD ──────────────────────────────────────────────────────────────
//   if (theme === 'gifCard') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
//           <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
//             {mType === 'youtube' ? (
//               <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//             ) : (
//               <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             )}
//           </div>
//           <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
//                 {donor.name} mengirim
//               </div>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </div>
//             </div>
//             {donor.msg && (
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   if (theme === 'smooth') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
//           <MediaBlock />
//           <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//             <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
//               <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
//               <span> mengirim </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   if (theme === 'minimal') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//           <div style={scanlineStyle} />
//           <MediaBlock />
//           <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//             <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
//               <span style={{ fontWeight: 500 }}>{donor.name} - </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MODERN (default) ─────────────────────────────────────────────────────────
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div key={animKey + '-media-modern-' + cfg.anim}
//         initial={variants.initial} animate={variants.animate} exit={variants.exit}
//         style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//         <div style={scanlineStyle} />
//         <MediaBlock />
//         <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//           <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
//             <span style={{ fontWeight: 500 }}>{donor.name}</span>
//             <span> mengirim </span>
//             <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
//               Rp {donor.amount.toLocaleString('id-ID')}
//             </span>
//           </div>
//           {donor.msg && (
//             <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
//               {donor.msg}
//             </div>
//           )}
//           <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//             <div style={{ height: '100%', width: '60%', background: hl }} />
//           </div>
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }
 
// function ColorRow({ label, colorKey, value, onChange }) {
//   const handleHex = (e) => {
//     const v = e.target.value;
//     if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
//   };
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//       <div style={{ position: "relative", width: 38, height: 38, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(0,0,0,.15)", flexShrink: 0, background: value }}>
//         <input type="color" value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)}
//           style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
//       </div>
//       <span className="md:w-max 2xl:w-[100px] w-[70px]" style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1e3a5f", textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</span>
//       <input value={value} onChange={handleHex}
//         style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#0d2b45", background: "rgba(0,0,0,.07)", border: "1px solid rgba(0,0,0,.15)", borderRadius: 6, padding: "8px 8px", height: 38, width: "81%", outline: "none" }}
//         maxLength={9} />
//     </div>
//   );
// }
 
// export function OverlayCustomizer({ C }) {
//   const [cfg, setCfg] = useState({
//     theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
//     icon: "❤️", anim: "bounce",
//     mediaUrl: MEDIA_PRESETS[0].url, // ← tambahan untuk Media Share
//   });
//   const isMobile = window.innerWidth < 800;
//   const [animKey, setAnimKey] = useState(0);
//   const [donorLabel, setDonorLabel] = useState(1);
//   const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare" ← tambahan

//   const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
 
//   const fire = () => {
//     setAnimKey(k => k + 1);
//     setDonorLabel(l => (l % DEMO_DONORS.length) + 1);
//   };
 
//   useEffect(() => { fire(); }, []);
 
//   const obsGridStyle = {
//     position: "absolute", inset: 0, pointerEvents: "none",
//     backgroundImage: "linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)",
//     backgroundSize: "40px 40px",
//   };
 
//   const sectionLabel = {
//     fontFamily: "'Space Mono',monospace", fontSize: 12, letterSpacing: ".1em",
//     textTransform: "uppercase", color: "#1e3a5f", marginBottom: 10, display: "block",
//     fontWeight: 700,
//   };
 
//   const ctrlCard = {
//     background: "rgba(255,255,255,0.45)",
//     border: "1px solid rgba(255,255,255,0.7)",
//     borderRadius: 12,
//     padding: "2px 16px",
//     display: "flex",
//     flexDirection: "column",
//     gap: 14,
//   };
 
//   return (
//     <section className="bg-blue-900 relative overflow-hidden md:!pb-[80px] !pb-[56px]" style={{ padding: "64px 0 80px" }}>
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-cust-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-cust-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>
 
//       <div className="md:w-[83vw] w-[90vw]" style={{ position: "relative", zIndex: 10, margin: "0 auto" }}>

//         <Reveal style={{ textAlign: "center", marginBottom: 48 }}>
//           <Kicker C={C}>Kustomisasi Overlay</Kicker>
//           <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,7vw,80px)", lineHeight: 1.05, letterSpacing: "0.01em", color: "white", marginBottom: 14 }}>
//             DESAIN OVERLAY <span style={{ color: "azure" }}>SESUKAMU</span>
//           </h2>
//         </Reveal>

//         {/* Tab switch Alert / Media Share */}
//         <div className="md:flex grid grid-cols-2 gap-3 md:gap-4" style={{ justifyContent: "center", marginBottom: 24 }}>
//           {[
//             { id: "alert", label: "💬 Alert Dukungan" },
//             { id: "mediaShare", label: "🖼️ Media Share" },
//           ].map(m => (
//             <button key={m.id} 
//               className="  text-slate-900 dark:text-white 
//                               -translate-y-[3px] translate-x-[-3px]
//                               [box-shadow:4px_6px_0_#f1f5f9]
//                               dark:[box-shadow:4px_4px_0_#99a3b1]
//                               hover:translate-y-0 hover:translate-x-0
//                               border border-slate-300
//                               hover:[box-shadow:0_0_0_#f1f5f9]
//                               dark:hover:[box-shadow:0_0_0_#94a3b8]
//                               active:translate-y-[2px] active:translate-x-[2px]
//                               active:[box-shadow:none]
//                               active:bg-slate-300 dark:active:bg-slate-800"
//               onClick={() => setPreviewMode(m.id)}
//               style={{
//                 padding: "12px 20px", 
//                 borderRadius: 12,
//                 minWidth: isMobile ? '100%' : 170,
//                 border: previewMode === m.id ? "2px solid azure" : "1.5px solid rgba(255,255,255",
//                 background: previewMode === m.id ? "azure" : "#162556",
//                 color: previewMode === m.id ? "#0d2b45" : "rgba(255,255,255,.7)",
//                 fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                 cursor: "pointer", transition: "all .15s",
//               }}>
//               {m.label}
//             </button>
//           ))}
//         </div>
 
//         <div className="overlay-builder-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
 
//           {/* ── KIRI: Controls ── */}
//           <Reveal x={-40} y={0} delay={0.05} className='md:!p-[16px] !p-[4px] !py-[17px] md:!w-full !w-[90vw]' style={{ background: "azure", borderRadius: 14, display: "flex", flexDirection: "column", gap: 12 }}>
 
//             {/* Tema */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Tema Alert</span>
//               <div className="grid-cols-1 md:grid-cols-3" style={{ display: "grid", gap: 8 }}>
//                 {THEMES2.map(t => (
//                   <button key={t.id} onClick={() => upd("theme", t.id)}
//                     style={{
//                       padding: "10px 8px", borderRadius: 8,
//                       border: cfg.theme === t.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                       background: cfg.theme === t.id ? "#0d2b45" : "rgba(255,255,255,.6)",
//                       color: cfg.theme === t.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {t.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {/* Warna */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Warna Alert</span>
//               <div className="grid md:grid-cols-3 grid-cols-1" style={{ gap: 10, width: "100%" }}>
//                 <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
//                 <ColorRow label="Highlights"  colorKey="hl" value={cfg.hl} onChange={upd} />
//                 <ColorRow label="TextColors"       colorKey="tx" value={cfg.tx} onChange={upd} />
//               </div>
//               <div style={{ height: 1, background: "rgba(0,0,0,.1)", margin: "4px 0" }} />
//               <span style={{ ...sectionLabel, marginBottom: 8 }}>Preset Warna</span>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                 {PRESETS.map(p => (
//                   <button key={p.label} onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}
//                     style={{
//                       padding: "8px 6px", borderRadius: 8,
//                       border: `1.5px solid ${p.hl}80`,
//                       background: p.bg, color: p.hl,
//                       fontFamily: "'Space Mono',monospace", fontSize: 9,
//                       letterSpacing: ".05em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {p.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {previewMode === "alert" ? (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Icon Alert</span>
//                 <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
//                   {ICONS.map(ic => (
//                     <button key={ic} onClick={() => upd("icon", ic)}
//                       style={{
//                         padding: "8px 4px", borderRadius: 8, fontSize: 18, textAlign: "center",
//                         border: cfg.icon === ic ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                         background: cfg.icon === ic ? "#0d2b45" : "rgba(255,255,255,.5)",
//                         cursor: "pointer", transition: "all .15s",
//                       }}>
//                       {ic}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Pilih Media</span>
//                 <div className="md:!grid-cols-4 !grid-cols-2" style={{ display: "grid", gap: 8 }}>
//                   {MEDIA_PRESETS.map(m => (
//                     <button key={m.url} onClick={() => upd("mediaUrl", m.url)}
//                       className="h-[96px] w-full"
//                       style={{
//                         borderRadius: 10, overflow: "hidden", position: "relative",
//                         border: cfg.mediaUrl === m.url ? "2.5px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                         cursor: "pointer", padding: 0, background: "#000", aspectRatio: "1/1",
//                       }}>
//                       {m.type === "youtube" ? (
//                         <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", fontSize: 22 }}>▶️</div>
//                       ) : (
//                         <img src={m.url} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
//                       )}
//                       <span style={{
//                         position: "absolute", bottom: 0, left: 0, right: 0,
//                         background: "rgba(0,0,0,.6)", color: "#fff",
//                         fontSize: 9, fontFamily: "'Space Mono',monospace",
//                         textAlign: "center", padding: "3px 0",
//                       }}>
//                         {m.label}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
 
//             {/* Animasi */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Animasi Masuk</span>
//               <div style={{ display: "flex", gap: 8 }}>
//                 {ANIM_OPTIONS.map(a => (
//                   <button key={a.id} onClick={() => upd("anim", a.id)}
//                     style={{
//                       flex: 1, padding: "9px 8px", borderRadius: 8,
//                       border: cfg.anim === a.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                       background: cfg.anim === a.id ? "#0d2b45" : "rgba(255,255,255,.5)",
//                       color: cfg.anim === a.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Mono',monospace", fontSize: 10,
//                       letterSpacing: ".06em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s", fontWeight: 700,
//                     }}>
//                     {a.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
 
//           {/* ── KANAN: Preview OBS ── */}
//           <Reveal x={40} y={0} delay={0.15} className="h-full md:!bg-[rgba(0,0,0,.25)] !bg-transparent" style={{ borderRadius: 14, overflow: "hidden", position: "sticky", top: 100 }}>
//             <div className="md:!bg-[azure] !bg-transparent" style={{ 
//               position: "relative", 
//               height: '100%', 
//               display: "flex", 
//               alignItems: "center", 
//               justifyContent: "center", 
//               overflow: "hidden" 
//             }}>
//               <div className="md:flex hidden" style={obsGridStyle} />
//               <div style={{ 
//                 position: "relative", 
//                 zIndex: 10, 
//                 width: "100%",      // ← tambah ini
//                 maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//               }}>
//                 {previewMode === "alert"
//                   ? <AlertPreview cfg={cfg} animKey={animKey} />
//                   : <MediaSharePreview cfg={cfg} animKey={animKey} />}
//               </div>
//             </div>
//           </Reveal>
//         </div>
 
//         {/* CTA */}
//         <div style={{ textAlign: "center", marginTop: 48 }}>
//           <a href="/register"
//             className="
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:translate-y-0 hover:translate-x-0
//             border border-slate-300
//             bg-[#162556]
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//             rounded-xl hover:bg-blue-800 active:scale-[0.98] text-[azure] select-none"
//             style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", padding: "16px 46px", border: "1px solid azure", cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "all .2s" }}>
//             Mulai Kustomisasi Gratis
//           </a>
//         </div>
//       </div>
 
//       <style>{`
//         @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
//         @media (max-width: 768px) { .overlay-builder-grid { grid-template-columns: 1fr !important; } }
//       `}</style>
//     </section>
//   );
// }
 
// /* ─────────────────────────────────────────
//    ROOT
// ───────────────────────────────────────── */
// export default function TapTipTup() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [trigger, setTrigger] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   // Inisialisasi dari localStorage atau preferensi sistem
//   const [isDark, setIsDark] = useState(() => {
//     try {
//       const saved = localStorage.getItem("taptiptup-theme");
//       if (saved !== null) return saved === "dark";
//     } catch {}
//     return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
//   });

//   const C = isDark ? THEMES.dark : THEMES.light;

//   // Modal Intro Logic
//   useEffect(() => {
//     setShowModal(true);
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setTrigger(true);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const closeModal = () => {
//     setShowModal(false);
//     localStorage.setItem("hasSeenIntro", "true");
//   };

//   function handleToggleTheme() {
//     setIsDark(prev => {
//       const next = !prev;
//       try { localStorage.setItem("taptiptup-theme", next ? "dark" : "light"); } catch {}
//       return next;
//     });
//   }

//   return (
//     <div
//       className="select-none overflow-hidden w-[100vw]"
//       style={{
//         minHeight: "100vh",
//         background: 'white',
//         color: C.text,
//         fontFamily: "'Space Grotesk', sans-serif",
//         overflowX: "hidden",
//         transition: "background 0.4s, color 0.4s",
//       }}
//     >
//       <style>{buildGlobalStyles(C)}</style>
//       <div className="md:flex hidden">
//         <Marquee C={C} />
//       </div>
//       <Hero C={C} isDark={isDark} />
//       <FeeComparison C={C} /> 
//       <OverlayCustomizer C={C} /> 
//       <NominalSection C={C} />
//       <OverlayCustom C={C} />
      
//       <section className="w-screen md:!min-h-[70vh] !pb-20 !pt-0 md:!pt-14 flex flex-col justify-center items-center bg-blue-900 !px-[20px] gap-6 relative overflow-hidden">

//         {/* Galaxy Stars Decoration (Mobile only) */}
//         <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//             {Array.from({ length: 60 }).map((_, i) => (
//               <circle
//                 key={i}
//                 cx={`${Math.random() * 100}%`}
//                 cy={`${Math.random() * 100}%`}
//                 r={Math.random() * 1.4 + 0.3}
//                 fill="white"
//                 opacity={Math.random() * 0.6 + 0.15}
//                 style={{
//                   animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                   animationDelay: `${Math.random() * 3}s`,
//                 }}
//               />
//             ))}
//           </svg>

//           {/* Aurora blob kecil untuk mobile */}
//           <div
//             className="aurora-blob"
//             style={{
//               top: "-15%",
//               left: "-20%",
//               width: "70vw",
//               height: "70vw",
//               background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//               animationDuration: "16s",
//             }}
//           />
//           <div
//             className="aurora-blob"
//             style={{
//               bottom: "-10%",
//               right: "-25%",
//               width: "65vw",
//               height: "65vw",
//               background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//               animationDuration: "22s",
//               animationDelay: "-4s",
//             }}
//           />
//         </div>

//         <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//             <defs>
//               <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//                 <path
//                   d="M 40 0 L 0 0 0 40"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.4)"
//                   strokeWidth="0.5"
//                 />
//               </pattern>
//             </defs>
//             <rect width="100%" height="100%" fill="url(#crossgrid)" />
//           </svg>
//         </div>
//         {/* Animasi love TikTok */}
//         <style>{`
//           @keyframes floatUp {
//             0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//             10%  { opacity: 1; }
//             80%  { opacity: 0.8; }
//             100% { transform: translateY(-130vh) scale(1.2) rotate(calc(var(--rot) + 20deg)); opacity: 0; }
//           }
//           .love-float {
//             position: absolute;
//             bottom: -40px;
//             animation: floatUp var(--dur) ease-in infinite;
//             animation-delay: var(--delay);
//             pointer-events: none;
//             user-select: none;
//             z-index: 1;
//             font-size: var(--size);
//             filter: drop-shadow(0 0 4px rgba(255,100,150,0.6));
//           }
//         `}</style>

//         {[
//           { left: "3.5%",  size: "30px", dur: "4.2s", delay: "0s",    rot: "-12deg", emoji: "❤️" },
//           { left: "8%",  size: "30px", dur: "5.1s", delay: "0.8s",  rot: "8deg",   emoji: "🔁" },
//           { left: "14%", size: "30px", dur: "3.8s", delay: "1.5s",  rot: "-5deg",  emoji: "❤️" },
//           { left: "20%", size: "30px", dur: "6.0s", delay: "0.3s",  rot: "15deg",  emoji: "🔁" },
//           { left: "27%", size: "30px", dur: "4.5s", delay: "2.1s",  rot: "-20deg", emoji: "❤️" },
//           { left: "33.5%", size: "30px", dur: "5.5s", delay: "1.0s",  rot: "6deg",   emoji: "🔁" },
//           { left: "40%", size: "30px", dur: "4.8s", delay: "0.5s",  rot: "-10deg", emoji: "❤️" },
//           { left: "47%", size: "30px", dur: "3.6s", delay: "1.8s",  rot: "18deg",  emoji: "🔁" },
//           { left: "54%", size: "30px", dur: "5.2s", delay: "0.2s",  rot: "-8deg",  emoji: "❤️" },
//           { left: "61%", size: "30px", dur: "4.0s", delay: "2.5s",  rot: "12deg",  emoji: "🔁" },
//           { left: "68%", size: "30px", dur: "5.8s", delay: "0.9s",  rot: "-15deg", emoji: "❤️" },
//           { left: "74%", size: "30px", dur: "3.9s", delay: "1.3s",  rot: "5deg",   emoji: "🔁" },
//           { left: "80%", size: "30px", dur: "6.2s", delay: "0.6s",  rot: "-18deg", emoji: "❤️" },
//           { left: "86%", size: "30px", dur: "4.3s", delay: "2.0s",  rot: "10deg",  emoji: "🔁" },
//           { left: "91%", size: "30px", dur: "5.0s", delay: "0.4s",  rot: "-6deg",  emoji: "❤️" },
//           { left: "96%", size: "30px", dur: "4.7s", delay: "1.6s",  rot: "14deg",  emoji: "🔁" },
//           { left: "5%",  size: "30px", dur: "5.3s", delay: "3.0s",  rot: "9deg",   emoji: "❤️" },
//           { left: "11%", size: "30px", dur: "4.1s", delay: "3.5s",  rot: "-11deg", emoji: "🔁" },
//           { left: "24%", size: "30px", dur: "6.4s", delay: "2.8s",  rot: "16deg",  emoji: "❤️" },
//           { left: "37%", size: "30px", dur: "3.7s", delay: "3.2s",  rot: "-7deg",  emoji: "🔁" },
//           { left: "50%", size: "30px", dur: "5.6s", delay: "2.4s",  rot: "20deg",  emoji: "❤️" },
//           { left: "63.5%", size: "30px", dur: "4.4s", delay: "3.8s",  rot: "-14deg", emoji: "🔁" },
//           { left: "76%", size: "30px", dur: "5.9s", delay: "1.1s",  rot: "7deg",   emoji: "❤️" },
//           { left: "89%", size: "30px", dur: "4.6s", delay: "2.7s",  rot: "-9deg",  emoji: "🔁" },
//         ].map((item, i) => (
//           <span
//             key={i}
//             className="love-float"
//             style={{
//               left: item.left,
//               "--size": item.size,
//               "--dur": item.dur,
//               "--delay": item.delay,
//               "--rot": item.rot,
//             }}
//           >
//             {item.emoji}
//           </span>
//         ))}
//         {/* Judul */}
//         <Reveal className="text-center" style={{ zIndex: 2 }}>
//           <Kicker C={C}>Setup Cepat</Kicker>
//           <BigTitle C={C}>
//             LIVE BARENG{" "}
//             <span style={{ color: C.lime }}>TAPTIPTUP</span>
//           </BigTitle>
//         </Reveal>

//         <Reveal delay={0.15} y={60} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
//           <video className="!w-[90vw] rounded-xl md:!w-[80vw] h-[100%] !border !p-4 !border-white" src="/live2.mp4" autoPlay muted loop playsInline />
//         </Reveal>
//       </section>

//       <SuggestionForm C={C} />

//       {/* ===== FOOTER ===== */}
//      <footer className="text-center flex justify-center gap-8 items-center w-full px-0 !pt-[20px] !pb-[0px] md:!pt-[90px] md:!pb-[60px]" 
//         style={{
//           background: "#0a0f1e",
//           borderTop: `1px solid rgba(255,255,255,0.08)`,
//         }}>

//         <div className="w-full md:max-w-max md:!pb-[0px] !pb-5.5 text-center flex  justify-center items-center">
//           {/* Kolom 1 — Brand */}
//           <div className="w-full flex items-center justify-center md:pt-0 !pt-[1.5px] md:justify-between mx-auto text-center text-[11px] md:text-[12px]">
//             <div 
//             style={{
//               fontFamily: "'Space Mono', sans-serif",
//               color: "white",
//             }}>
//               SIARAN LANGSUNG PAKAI TAPTIPTUP
//             </div>
//           </div>
//         </div>
       
//         {/* Bottom bar */}
//         <div className="md:flex hidden" style={{
//           justifyContent: "space-center", alignItems: "center"
//         }}>
//           <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.06em" }}>
//             2026 taptiptup.web.id — All Rights Reserved
//           </span>
//         </div>
        
//         <a href="/privacy-policy" className="md:block hidden" style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.1em", textDecoration: "none" }}>
//           KEBIJAKAN PRIVASI TAPTIPTUP
//         </a>

//       </footer>
//     </div>
//   );
// }




// import { useState, useEffect, useRef, useCallback } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
// import SuggestionForm from "../components/FormSuggestion";
// /* ─────────────────────────────────────────
//    DATA
// ───────────────────────────────────────── */

// /* ─────────────────────────────────────────
//    SCROLL REVEAL HELPERS
// ───────────────────────────────────────── */
// function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.7, style, className }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y, x }}
//       whileInView={{ opacity: 1, y: 0, x: 0 }}
//       viewport={{ once, amount }}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       style={style}
//     >
//       {children}
//     </motion.div>
//   );
// }

// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
// };
// const staggerItemVariant = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
// };

// function StaggerGroup({ children, className, style, once = true, amount = 0.15 }) {
//   return (
//     <motion.div
//       className={className}
//       style={style}
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once, amount }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function StaggerItem({ children, className, style, onClick, ...rest }) {
//   return (
//     <motion.div className={className} style={style} variants={staggerItemVariant}
//      onClick={onClick}
//       {...rest}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ─────────────────────────────────────────
//    THEME TOKENS
// ───────────────────────────────────────── */
// const THEMES = {
//   dark: {
//     bg:    "#0a0b10",
//     bg2:   "#0d2b45",
//     bg3:   "#1b1e2b",
//     line:  "#232736",
//     line2: "#2d334b",
//     text:  "#f8fafc",
//     muted: "white",
//     dim:   "#334155",
//     lime:  "azure",  // teal/toska — dark mode
//     navBg: "rgba(8,8,8,0.92)",
//   },
//   light: {
//     bg:    "#f5f4f0",
//     bg2:   "#eceae3",
//     bg3:   "#e0ddd4",
//     line:  "#d4d0c8",
//     line2: "#b8b4a8",
//     text:  "#0a0b10",
//     muted: "#4a4a55",
//     dim:   "#9a9898",
//     lime:  "azure",  // teal/toska lebih gelap agar kontras di light mode
//     navBg: "rgba(245,244,240,0.92)",
//   },
// };

// /* ─────────────────────────────────────────
//    HOOKS
// ───────────────────────────────────────── */
// function useInView(threshold = 0.3) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// function useCounter(target, duration, start) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     if (!start) return;
//     const t0 = performance.now();
//     const ease = (t) => 1 - Math.pow(1 - t, 3);
//     function tick(now) {
//       const p = Math.min((now - t0) / duration, 1);
//       setCount(Math.round(ease(p) * target));
//       if (p < 1) requestAnimationFrame(tick);
//     }
//     requestAnimationFrame(tick);
//   }, [target, duration, start]);
//   return count;
// }

// /* ─────────────────────────────────────────
//    SUB-COMPONENTS
// ───────────────────────────────────────── */

// function Kicker({ children, C }) {
//   return (
//     <span style={{
//       fontFamily: "'Space Mono', monospace",
//       fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
//       color: C.lime, marginBottom: 16, display: "block",
//     }}>
//       {children}
//     </span>
//   );
// }

// function BigTitle({ children, style, C }) {
//   return (
//     <h2 style={{
//       fontFamily: "'Bebas Neue', sans-serif",
//       fontSize: "clamp(32px,6vw,76px)",
//       lineHeight: 1.2, letterSpacing: "0.01em", color: C.text,
//       ...style,
//     }}>
//       {children}
//     </h2>
//   );
// }

// function BtnMain({ children, href, style, C }) {
//   return (
//     <Link 
//       to={href || "/"} 
//       draggable={false}
//       className="
//       -translate-y-[3px] translate-x-[-3px]
//       [box-shadow:4px_6px_0_#f1f5f9]
//       dark:[box-shadow:4px_4px_0_#99a3b1]
//       bg-blue-950
//       hover:translate-y-0 hover:translate-x-0
//       border border-slate-300
//       hover:[box-shadow:0_0_0_#f1f5f9]
//       dark:hover:[box-shadow:0_0_0_#94a3b8]
//       active:translate-y-[2px] active:translate-x-[2px]
//       active:[box-shadow:none]
//       active:bg-slate-300 dark:active:bg-slate-800
//       rounded-xl hover:bg-blue-800 active:scale-[0.98] opacity-100 text-[azure] select-none w-[90vw] relative flex justify-center items-center md:w-max text-center" // Tambahkan class ini
//       style={{
//         fontFamily: "'Space Grotesk', sans-serif",
//         fontSize: 13, fontWeight: 700, 
//         letterSpacing: "0.05em", 
//         textTransform: "uppercase",
//         padding: "16px 46px", 
//         border: "1px solid azure", 
//         cursor: "pointer", 
//         textDecoration: "none",
//         display: "inline-block", 
//         opacity: 1,
//         boxSizing: "border-box", 
//         ...style,
//       }}
//       onMouseOver={e => e.currentTarget.style.opacity = "1"}
//       onMouseOut={e => e.currentTarget.style.opacity = "1"}
//     >
//       {children}
//     </Link>
//   );
// }

// function BtnGhost({ children, href, style, C }) {
//   return (
//     <Link 
//       draggable={false}
//       to={href || "/"} 
//       className="select-none w-[86vw] md:w-auto text-center"
//       target="__blank" 
//       style={{
//       fontFamily: "'Space Grotesk', sans-serif",
//       fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
//       padding: "14px 24px", border: `1px solid ${C.line2}`,
//       background: "azure", cursor: "pointer",
//       textDecoration: "none", display: "inline-block", transition: "all 0.15s",
//       ...style,
//     }}
//       onMouseOver={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.text; }}
//       onMouseOut={e => { e.currentTarget.style.borderColor = C.line2; e.currentTarget.style.color = C.muted; }}
//     >
//       {children}
//     </Link>
//   );
// }

// function AlertPop({ visible, C }) {
//   return (
//     <div style={{
//       position: "absolute", bottom: 12, right: 12,
//       background: C.bg2,
//       borderLeft: `3px solid ${C.lime}`,
//       padding: "10px 14px", maxWidth: 200,
//       transition: "all 0.5s cubic-bezier(0.34,1.56,0.64,1)",
//       transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
//       opacity: visible ? 1 : 0,
//     }}>
//       <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: C.lime, letterSpacing: "0.05em", marginBottom: 2 }}>@BudiSantoso</div>
//       <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, lineHeight: 1, color: C.text, letterSpacing: "0.02em" }}>Rp 150.000</div>
//       <div style={{ fontSize: 10, color: C.muted, marginTop: 3, lineHeight: 1.4 }}>"Semangat terus ngodingnya bang!"</div>
//     </div>
//   );
// }

// function Hero({ C, isDark }) {
//   const [alertVisible, setAlertVisible] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   const rotate = useMotionValue(0);
//   const smoothRotate = useSpring(rotate, {
//     stiffness: 120,
//     damping: 12,
//   });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;

//     const offset = e.clientX - centerX;

//     rotate.set(offset * 0.01);
//   };

//   const handleMouseLeave = () => {
//     rotate.set(0);
//   };

//   useEffect(() => {
//     const cycle = () => {
//       setAlertVisible(false);
//       setTimeout(() => setAlertVisible(true), 1200);
//     };
//     const id = setInterval(cycle, 5000);
//     setTimeout(() => setAlertVisible(true), 600);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section id="home"
//       className="select-none md:mt-0 bg-blue-900 !border-b border-[azure] hero-wrapper md:py-0 min-h-max md:h-[95vh] overflow-hidden relative"
//       style={{
//         display: "grid",
//         gridTemplateRows: "1fr auto",
//         paddingTop: 70,
//       }}
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>

//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 // stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//                 className="stroke-white/30 md:stroke-white/50"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       <img src="/img7.png" alt="image man" className="absolute select-none md:flex hidden bottom-0 md:bottom-[-40px] left-[4%] 2xl:left-[4%] md:left-[-257px] w-[44%] md:w-[32%] z-[6]" />
//       {/* <img src="/woman1.png" alt="image woman" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] left-[-34px] md:left-[-22px] 2xl:left-[-32px] w-[46%] md:w-[43.5%] z-[6]" /> */}
//       <img src="/img2.png" alt="image woman" className="absolute select-none bottom-0  md:flex hidden md:bottom-[-17px] right-[6%] w-[26%] z-[6]" />
//       {/* <img src="/man1.png" alt="image man" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] right-[-17px] md:right-[-208px] w-[39.5%] md:w-[40%] z-[999]" /> */}
//       <div className="absolute bottom-0 hidden md:flex z-[5]">
//         <Marquee C={C} />
//       </div>
//       {/* Main Content */}
//       <div
//         style={{ zIndex: 4, transition: "border-color 0.4s" }}
//         className="select-none relative top-[-40px] hero-main-grid h-full flex items-center"
//       >
//         <div
//           className="select-none text-center mx-auto w-full flex flex-col !pt-0 md:!pt-[20px] justify-center items-center px-6"
//           style={{ paddingBottom: "0px" }}
//         >

//         <img
//           src="/logttt.png"
//           alt="img"
//           loading="lazy"
//           className="select-none w-[90%] md:hidden 2xl:hidden !mt-[-53px]"
//           onContextMenu={(e) => e.preventDefault()}
//           onDragStart={(e) => e.preventDefault()}
//           draggable={false}
//         />
//         {/* Judul Hero */}
//          <h1 className="select-none hero-title md:!mt-[-10px] 2xl:!mt-[-34px] font-['Bebas_Neue'] leading-[0.85] tracking-[-0.01em] text-white mb-4 text-center hidden md:flex flex-wrap items-center justify-center gap-[0.1em] transition-colors duration-400">
            
//           <span className="relative top-[-10px] text-[2.81rem] lg:text-8xl 2xl:text-[7rem] w-[100vw] md:w-[80vw] select-none hidden md:flex items-center justify-center">
//             <span className="flex md:gap-x-5 flex-wrap w-[100vw] md:w-[80vw] relative mt-10 text-center justify-center items-center">

//               {/* Banner + tali */}
//               <motion.div
//                 style={{
//                   rotate: isMobile ? 0 : smoothRotate,
//                   transformOrigin: "top center",
//                 }}
//                 animate={
//                   isMobile
//                     ? {}
//                     : {
//                         x: [-8, 8, -8],
//                       }
//                 }
//                 transition={{
//                   x: {
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   },
//                 }}
//                 onMouseMove={!isMobile ? handleMouseMove : undefined}
//                 onMouseLeave={!isMobile ? handleMouseLeave : undefined}
//                 className="relative inline-block"
//               >
//                 {/* Tali kiri */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white -rotate-30 top-[-34vh] left-[-64px] md:flex hidden" />

//                 {/* Tali kanan */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white rotate-30 top-[-34vh] right-[-64px] md:flex hidden" />

//                 {/* Banner */}
//                   <span className="md:!inline-block !hidden md:!px-2 2xl:min-w-[68vw] rounded-xl min-w-[100vw] md:min-w-[69vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   STREAMINGNYA JADI LEBIH CUAN
//                 </span>
//                 <span className="!inline-block md:!hidden md:!px-2 2xl:min-w-[70vw] rounded-xl min-w-[100vw] md:min-w-[64vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   POTONGAN HANYA 
//                   <span className="relative w-max">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-0 w-full" />
//                     3.5%
//                   </span>
//                 </span>
//               </motion.div>

//               {/* Tetap diam */}
//               <span className="md:!inline-block !hidden">
//                 POTONGAN HANYA   
//                 <span className="relative w-max !ml-4">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-3 w-full right-0" />
//                     3.5%
//                   </span>
//               </span>
//               <span className="!inline-block md:!hidden">
//                 UNTUK SETIAP DUKUNGAN MASUK
//               </span>

//             </span>
//           </span>

//           </h1>

//           {/* <br className="md:hidden flex" /> */}
//           <br className="hidden 2xl:!flex md:hidden" />

//           {/* Deskripsi */}
//           <p
//             className="select-none md:!mb-[26px] !mb-[20px] w-[86vw] !py-1 md:max-w-[50vw] leading-normal md:!leading-loose"
//             style={{
//               fontFamily: "'Space Grotesk', sans-serif",
//               fontSize: "clamp(13px, 1.5vw, 16px)",
//               color: "rgba(255,255,255,0.8)",
//               // marginBottom: 36,
//               textAlign: "center",
//             }}
//           >
//             Platform Dukungan streamer asal Indonesia dengan potongan terkecil yaitu 3.5%. 
//           </p>

//           {/* Container Tombol */}
//           <div className="select-none mb-20 w-full max-w-md md:max-w-none px-4">
//             <div className="select-none flex flex-col md:flex-row items-center gap-4 w-full justify-center">
//               <BtnMain href="/register" C={C}>
//                 <p draggable={false} className="select-none w-full flex justify-center items-center mx-auto text-center flex items-center gap-2">
//                   Mulai Sekarang - Gratis
//                 </p>
//               </BtnMain>
//             </div>
//           </div>

//           <br />
//           <br />

//           {/* BOUNCING MOUSE */}
//           <div className="select-none hidden md:flex flex-col items-center">
//             <div 
//               style={{
//                 width: "28px",
//                 height: "48px",
//                 border: `2px solid azure`,
//                 borderRadius: "9999px",
//                 position: "relative",
//                 display: "flex",
//                 justifyContent: "center",
//                 opacity: 0.75,
//               }}
//             >
//               <div
//                 style={{
//                   width: "5px",
//                   height: "10px",
//                   background: 'azure',
//                   borderRadius: "9999px",
//                   position: "absolute",
//                   top: "8px",
//                   animation: "mouseScroll 2s infinite ease-in-out",
//                 }}
//               />
//             </div>

//             <p 
//               style={{
//                 marginTop: "14px",
//                 fontSize: "10px",
//                 letterSpacing: "0.12em",
//                 color: 'azure',
//                 fontFamily: "'Space Mono', monospace",
//                 textTransform: "uppercase",
//               }}
//             >
//               Scroll ke bawah
//             </p>
//           <br className="md:hidden flex" />
//         </div>
//         </div>
//       </div>
//       {[
//         { left: "2%", dur: "7s",   delay: "1.2s", emoji: "💰" },
//         { left: "6%", dur: "5s", delay: "0s",   emoji: "🤑" },
//         { left: "10%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "15%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "20%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "27%", dur: "7.5s", delay: "1.5s", emoji: "💵" },
//         { left: "36%", dur: "6s",   delay: "0.2s", emoji: "💰" },
//         { left: "42%", dur: "6s",   delay: "0.2s", emoji: "💵" },
//         { left: "48%", dur: "7s",   delay: "0s",   emoji: "👍" },
//         { left: "55%", dur: "6.5s", delay: "0.8s", emoji: "💵" },

//         { left: "38%", dur: "6s",   delay: "1s", emoji: "💵" },
//         { left: "44%", dur: "6s",   delay: "1s", emoji: "💰" },
//         { left: "50%", dur: "7s",   delay: "1s",   emoji: "👍" },
//         { left: "57%", dur: "6.5s", delay: "1s", emoji: "💵" },

//         { left: "65%", dur: "9s",   delay: "1.8s", emoji: "💰" },
//         { left: "70%", dur: "7.5s", delay: "0.4s", emoji: "🤑" },
//         { left: "76%", dur: "6s",   delay: "1.3s", emoji: "👍" },
//         { left: "82%", dur: "8s",   delay: "0s",   emoji: "💵" },
//         { left: "88%", dur: "7s",   delay: "0.6s", emoji: "💰" },
//         { left: "92%", dur: "6.5s", delay: "1.1s", emoji: "🤑" },
//         { left: "90%", dur: "7s",   delay: "1s", emoji: "💰" },
//         { left: "95%", dur: "6.5s", delay: "1.5s", emoji: "👍" },
//       ].map((item, i) => (
//         <span
//           key={i}
//           className="thumb-float md:flex hidden"
//           style={{
//             left: item.left,
//             "--size": "26px",
//             "--dur": item.dur,
//             "--delay": item.delay,
//             "--rot": `${i % 2 === 0 ? "-" : ""}${6 + (i % 5) * 3}deg`,
//           }}
//         >
//           {item.emoji}
//         </span>
//       ))}
//       {/* Global CSS (tambahkan animasi galaxy) */}
//       <style>{`
//        @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         @keyframes waveLeft {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes waveRight {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(-10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes wavePulse {
//           0% { 
//             transform: scale(1); 
//             opacity: 0.6;
//           }
//           50% { 
//             transform: scale(1.2); 
//             opacity: 1;
//           }
//           100% { 
//             transform: scale(0.9); 
//             opacity: 0.7;
//           }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         {/* Tambahkan di dalam <style> yang sudah ada, setelah animasi lainnya */}
//         @keyframes floatUpHero {
//           0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//           10%  { opacity: 0.7; }
//           85%  { opacity: 0.5; }
//           100% { transform: translateY(-44vh) scale(1.1) rotate(calc(var(--rot) + 15deg)); opacity: 0; }
//         }
          
//         .thumb-float {
//           position: absolute;
//           bottom: -30px;
//           animation: floatUpHero var(--dur) ease-in infinite;
//           animation-delay: var(--delay);
//           pointer-events: none;
//           user-select: none;
//           z-index: 2;
//           font-size: var(--size);
//         }
//       `}</style>
//     </section>
//   );
// }

// const MARQUEE_ITEMS = [
//   { name: "BudiSantoso",    amount: "150.000" },
//   { name: "RizkyGamer",     amount: "50.000"  },
//   { name: "SultanStream",   amount: "500.000" },
//   { name: "AnonymDonatur",  amount: "25.000"  },
//   { name: "FansSetia",    amount: "100.000" },
//   { name: "DeniSetiawan",    amount: "250.000" },
//   { name: "StreamerBro",    amount: "75.000"  },
//   { name: "BudiGamer11",     amount: "1.000.000" },
// ];

// function Marquee({ C }) {
//   const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
//   return (
//     <div style={{ overflow: "hidden", borderBottom: `1px solid ${C.line}`, background: C.bg2, transition: "background 0.4s, border-color 0.4s" }}>
//       <div style={{ display: "flex", animation: "marquee 28s linear infinite", width: "max-content" }}>
//         {items.map((item, i) => (
//           <div key={i} style={{
//             padding: "14px 32px", borderRight: `1px solid ${C.line}`,
//             fontFamily: "'Space Mono',monospace", fontSize: 11,
//             letterSpacing: "0.06em", textTransform: "uppercase", color: C.muted,
//             display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
//             transition: "color 0.4s, border-color 0.4s",
//           }}>
//             <span style={{ width: 4, height: 4, borderRadius: "0%", background: C.lime, display: "inline-block", flexShrink: 0, transition: "background 0.4s" }} />
//             <span style={{ color: C.text, fontWeight: 700 }}>{item.name}</span>
//             <span>mengirim</span>
//             <span style={{ color: C.lime, fontWeight: 700 }}>Rp.{item.amount}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// const PLATFORMS = [
//   { name: "Saweria",    feeDonate: 5.0,  feeWd: 5000,  feeWdLabel: "Rp 5.000", feeMaintenance: "Rp. 10.000",  winner: true },
//   { name: "TapTipTup", feeDonate: 3.5,  feeWd: 4000,  feeWdLabel: "Rp 4.000" },
//   { name: "Sociabuzz",  feeDonate: 5.0,  feeWd: 4500,  feeWdLabel: "Rp 4.500", winner: true },
//   // { name: "TipTap",  feeDonate: 3.0,  feeWd: 6.500,  feeWdLabel: "Rp 6.500" },
// ];

// function OverlayCustom({ C }) {
//   const ITEMS = [
//     { title: "Kustom Tema & Warna", desc: "Pilih 4 tema berbeda. Ubah warna, font, dan animasi sesuai brand stream-mu" },
//     { title: "Suara per Nominal", desc: "Sultan dapat sound kenceng! 16+ preset audio, atur sendiri tiap tier Dukungan" },
//     { title: "Posisi & Ukuran Bebas", desc: "Drag & drop posisi alert, goal bar, dan leaderboard langsung dari dashboard" },
//   ];

//   const TAGS = ["OBS Studio", "Streamlabs OBS", "YouTube Live", "TikTok Live", "Twitch", "Facebook Gaming", "Instagram Live"];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[55px] !py-[64px] !pt-[35px] flex-col justify-center items-center"
//     >
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>

//       <div className="relative w-[90vw] md:w-[83vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-4">
//           <Kicker C={C}>Desain & Akses</Kicker>

//           {/* Judul dengan badge "able" */}
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             lineHeight: 1.05, letterSpacing: "0.01em", color: "white",
//             marginBottom: 16, display: 'flex'
//           }}>
//             KESUKAAN SI<div className="w-4 md:flex hidden"></div>PALING{" "}
//             <span 
//             className="!ml-2 md:!ml-3.5"
//             style={{
//               display: "inline-block",
//               borderRadius: 8,
//             }}>
//               FLEX
//             </span>
//             <span style={{ color: "azure" }}>IBEL</span>
//           </h2>
//         </Reveal>

//         {/* ── CARDS ── */}
//         <StaggerGroup
//           className="grid rounded-xl gap-7 grid-cols-1 md:grid-cols-3 w-full"
//           style={{
//             border: "1px solid rgba(255,255,255,0.08)",
//             alignItems: "start",   // ← TAMBAHKAN INI
//           }}
// >
//           {ITEMS.map((item, i) => {
//             const isLast = i === PLATFORMS.length - 1;
//             return (
//               <StaggerItem
//                 className={'md:!!py-[36px] border border-[azure] md:!px-[28px] !py-[36px] !px-4'}
//                 key={item.num}
//                 style={{
//                   // padding: "36px 28px",
//                   // borderRight: i < ITEMS.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
//                   background: "#0d2b45",
//                   position: "relative",
//                   borderRadius: 14,
//                   // borderRight: !isLast ? `1px solid ${C.line}` : "none",
//                   transition: "background 0.2s",
//                 }}
//               >
//                 <div style={{
//                   fontFamily: "'Bebas Neue', sans-serif",
//                   fontSize: 26, lineHeight: 1.1,
//                   color: "white",
//                   marginBottom: 30,
//                   marginTop: 4
//                 }}>
//                   {item.title}
//                 </div>

//                 <div style={{
//                   height: 1,
//                   background: "azure",
//                   marginBottom: 14,
//                 }} />

//                 <div style={{
//                   fontFamily: "'Space Grotesk', sans-serif",
//                   fontSize: 13.5, lineHeight: 1.65,
//                   color: "white", paddingTop: 2
//                 }}>
//                   {item.desc}
//                 </div>
//               </StaggerItem>
//             )}
//           )}
//         </StaggerGroup>

//         {/* ── TAGS ── */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28, justifyContent: "center" }}>
//           {TAGS.map((t) => (
//             <span key={t} style={{
//               fontFamily: "'Space Mono', monospace", fontSize: 10,
//               letterSpacing: "0.06em", textTransform: "uppercase",
//               padding: "6px 14px",
//               border: "1px solid rgba(173,216,230,0.7)",
//               color: "rgba(173,216,230,1)", borderRadius: 8,
//             }}>
//               {t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// function NominalSection({ C }) {
//   const ITEMS_GIFT = [
//     { emoji: "💎", name: "Diamond",    price: "10.000"  },
//     { emoji: "🍣", name: "Sushi",      price: "5.000"   },
//     { emoji: "🪷", name: "Kembang",    price: "2.000"   },
//     { emoji: "🚀", name: "Roket",      price: "25.000"  },
//     { emoji: "👑", name: "Mahkota",    price: "50.000"  },
//     { emoji: "🎮", name: "Controller", price: "7.500"   },
//     { emoji: "🔥", name: "Fire",       price: "1.000"   },
//     { emoji: "🏆", name: "Trophy",     price: "100.000" },
//   ];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[50px] !py-[20px] !pt-[0px] flex-col justify-center items-center"
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>
      
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="nominal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#nominal-grid)" />
//         </svg>
//       </div>

//       <div className="relative w-[90vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-12">
//           <Kicker C={C}>Cara Kirim Dukungan</Kicker>
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             display: 'flex',
//             lineHeight: 1.05, color: "white", letterSpacing: "0.01em", marginBottom: 16,
//           }}>
//             NOMINAL BISA{" "}
//             <span style={{ color: "azure" }} className="md:flex hidden !mx-3">KIRIM</span>{" "}
//             <span style={{ color: "white" }} className="md:inline"><span className="md:hidden inline">,</span> ITEM <span className="md:inline hidden">JUGA</span> BISA</span>
//           </h2>
//           <p className="!mb-12" style={{
//             fontFamily: "'Space Grotesk', sans-serif",
//             fontSize: "clamp(13px, 1.4vw, 15px)",
//             color: "white", maxWidth: '90vw', lineHeight: 1.7,
//           }}>
//             Kirim nominal <strong style={{ color: "cyan" }}>Rp 10.000</strong> atau <strong style={{ color: "cyan" }}>Rp 150.000</strong>,
//             atau kirim item <strong style={{ color: "cyan" }}>💎 Diamond ×10</strong>, <strong style={{ color: "cyan" }}>🍣 Sushi ×3</strong>, <strong style={{ color: "cyan" }}>🪷 Kembang ×5</strong>
//           </p>
//         </Reveal>

//         {/* ── DUA KOLOM UTAMA ── */}
//         <StaggerGroup className="flex flex-col md:flex-row gap-6 items-stretch mb-10">

//           {/* KIRI — Mode Nominal */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//               className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[14px]"
//               style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>💸</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE NOMINAL</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "white", letterSpacing: "0.06em" }} className="md:flex hidden">KETIK BERAPA SAJA</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">
//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     RizkyGamer99 🎮
//                   </div>
//                 </div>

//                 {/* Input nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NOMINAL — KETIK BEBAS</div>
//                   <div style={{
//                     background: "azure", borderRadius: 8, padding: "12px 16px",
//                     border: '1px solid #0d2b45',
//                     display: "flex", justifyContent: "space-between", alignItems: "center",
//                   }}>
//                     <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "black", lineHeight: 1, position: 'relative', top: 2 }}>Rp 1.275.000</span>
//                   </div>
//                 </div>

//                 {/* Quick pick nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>ATAU PILIH CEPAT</div>
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
//                     {["Rp 1rb", "Rp 5rb", "Rp 10rb", "Rp 25rb", "Rp 50rb", "Rp 100rb"].map((v, i) => (
//                       <div key={v} style={{
//                         padding: "6px 12px", borderRadius: 6,
//                         background: i === 4 ? "#99FFFF" : "#f1f5f9",
//                         border: "1px solid #0d2b45",
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Pesan */}
//                 <div style={{ marginBottom: 20 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>PESAN</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, 
//                     height: '190.5px',
//                     padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: "#000",
//                   }}>
//                     "GG bang, mainnya mantap! 🔥"
//                   </div>
//                 </div>
//               </div>
              
//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Bayar via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>

//           {/* KANAN — Mode Item */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//             className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[20px]"
//             style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>🎁</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE ITEM / GIFT</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em" }} className="md:flex hidden">PILIH ITEM, TENTUKAN JUMLAH</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">

//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     SultanStream 👑
//                   </div>
//                 </div>

//                 {/* Grid item */}
//                 <div style={{ marginBottom: 14 }}>
//                   {/* <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>PILIH ITEM</div> */}
//                   <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
//                     {ITEMS_GIFT.map((item, i) => (
//                       <div
//                         key={item.name}
//                         className={`${(item.name === "Controller" || item.name === "Fire") ? "hidden md:block" : ""} !pt-[4px] !pb-[10px] md:!py-[10px] md!px-[6px]`}
//                         style={{
//                           borderRadius: 8,
//                           background: i === 0 ? "#99FFFF" : "#f8fafc",
//                           border: i === 0 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                           textAlign: "center", cursor: "pointer",
//                         }}>
//                         <div style={{ fontSize: 22, marginBottom: 4 }}>{item.emoji}</div>
//                         <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 10, fontWeight: 700, color: "#000", marginBottom: 2 }}>{item.name}</div>
//                         <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000" }}>{item.price}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Jumlah item */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>JUMLAH</div>
//                   <div style={{ display: "flex", gap: 6 }}>
//                     {["×1", "×3", "×5", "×10", "×20"].map((v, i) => (
//                       <div key={v} style={{
//                         flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 6,
//                         background: i === 2 ? "#99FFFF" : "#f1f5f9",
//                         border: i === 2 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                         fontFamily: "'Bebas Neue',sans-serif", fontSize: 16,
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Total */}
//                 <div style={{
//                   background: "#f0fffe", border: "1px solid #0d2b45",
//                   borderRadius: 8, padding: "21.5px 16px", marginBottom: 16,
//                   display: "flex", justifyContent: "space-between", alignItems: "center",
//                 }}>
//                   <div>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>TOTAL DIKIRIM</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>💎 Diamond ×5</div>
//                   </div>
//                   <div style={{ textAlign: "right" }}>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>NILAI</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>Rp 50.000</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Kirim Item via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>
//         </StaggerGroup>

//         {/* CTA */}
//         <div className="flex justify-center !mt-12">
//           <BtnMain href={`${window.location}/donate/taptiptup`} C={C}>Coba Kirim Dukungan Sekarang</BtnMain>
//         </div>
//       </div>
//     </section>
//   );
// }

// function FeeComparison({ C }) {
//   const maxFee = Math.max(...PLATFORMS.map(p => p.fee));

//   return (
//     <section id="biaya" className="md:!pt-[40px] !pt-[10px] md:!px-0 md:!pb-[60px] flex flex-col bg-blue-900 justify-center items-center relative overflow-hidden"
//       style={{ 
//         transition: "border-color 0.4s",
//         '@media (maxWidth: 768px)': {          
//           padding: '10px 0px 30px 0px'
//         }
//       }}>

//       <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       {/* ===== GALAXY / BLACKHOLE EFFECT ===== */}
//       <div className="pointer-events-none select-none absolute inset-0" style={{ zIndex: 0 }}>
//         {/* Bintang-bintang */}
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 80 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.5 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.1}
//             />
//           ))}
//         </svg>

//         {/* Aurora galaxy di sudut */}
//         <div style={{
//           position: "absolute", top: "-20%", left: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 15s ease-in-out infinite alternate",
//         }} />
//         <div style={{
//           position: "absolute", top: "-20%", right: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 18s ease-in-out infinite alternate-reverse",
//         }} />
//       </div>

//       <style>{`
//         @keyframes blackhole-pulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
//           50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.85; }
//         }
//         @keyframes disk-spin {
//           from { transform: translate(-50%, -50%) rotateX(70deg) rotate(0deg); }
//           to   { transform: translate(-50%, -50%) rotateX(70deg) rotate(360deg); }
//         }
//         @keyframes aurora-drift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(5%, 8%) scale(1.1); }
//         }
//         @keyframes star-twinkle {
//           0%, 100% { opacity: 0.7; }
//           50% { opacity: 0.2; }
//         }
//       `}</style>

//       {/* Header */}
//       <Reveal className="select-none text-center flex flex-col justify-center items-center !py-11 !md:py-20 !px-5 transition-colors duration-400 relative z-[2]">
//         <Kicker C={C}>Transparansi Biaya</Kicker>
        
//         <BigTitle C={C}>POTONGAN TERKECIL DI{" "}
//           <span style={{ color: C.lime }}>KELASNYA</span>
//         </BigTitle>
//       </Reveal>

//       {/* Grid perbandingan */}
//       <StaggerGroup className="select-none h-max w-[90vw] relative grid gap-5 grid-cols-1 md:grid-cols-3"
//         style={{ zIndex: 40, borderRadius: 10, }}
//         >
//           {PLATFORMS.map((p, i) => {
//             const barWidth = Math.round((p.feeDonate / maxFee) * 100);
//             const isLast = i === PLATFORMS.length - 1;
//             const isMobile = window.innerWidth < 768;

//             return (
//               <StaggerItem key={p.name}
//                 className={'md:!py-[24px] md:!px-[24px] !py-[24px] !px-4'}
//                 style={{
//                   position: 'relative',
//                   overflow: 'hidden',   // ← wajib agar pita terpotong rapi
//                   // padding: "24px 24px",
//                   borderRadius: 10,
//                   borderBottom: isMobile ? `1px solid ${C.line}` : "none",
//                   background: "azure",
//                   border: '1px solid #ffffff80',
//                   transition: "all 0.4s",
//                 }}>

//                 {/* Ribbon hanya di kartu ke-2 */}
//                 {i === 1 && (
//                   <div 
//                   className="bg-cyan-500"
//                   style={{
//                     position: 'absolute',
//                     top: 10,
//                     right: -24,
//                     width: 90,
//                     // background: '#0d2b45',
//                     color: '#fff',
//                     textAlign: 'center',
//                     fontFamily: "'Space Mono', monospace",
//                     fontSize: 9,
//                     fontWeight: 500,
//                     letterSpacing: '0.08em',
//                     padding: '7.5px 0 5px 0',
//                     transform: 'rotate(45deg)',
//                     textTransform: 'uppercase',
//                     zIndex: 10,
//                   }}>
//                     terkecil
//                   </div>
//                 )}
//                 <div style={{ fontSize: 24, fontWeight: 700, color: "#000000", marginBottom: 28, marginTop: 6, fontFamily: "'Space Grotesk',sans-serif" }}>
//                   {p.name}
//                 </div>

//                 {/* Progress bar */}
//                 <div style={{ height: 1, background: C.line2, borderRadius: 2, marginBottom: 16, marginTop: 14 }}>
//                 </div>

//                 {/* Fee donate */}
//                <div style={{ marginBottom: 12 }}>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, lineHeight: 1, color: "#000000" }}>
//                   {p.feeDonate.toFixed(1)}% + {p.feeWdLabel || '—'}{p.name === 'Saweria' ? ` + ${p.feeMaintenance || ''}` : ''}
//                 </div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: "black", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 10 }}>
//                   {p.name === 'TapTipTup' ? 'Per Dukungan + WD semua metode' : p.name === 'Saweria' ? 'Per Dukungan + WD Bank + Pemeliharaan' : 'Per Dukungan + WD Bank'}
//                 </div>
//               </div>
//               </StaggerItem>
//             );
//           })}
//       </StaggerGroup>
//     </section>
//   );
// }

// function Footer({ C }) {
//   return (
//     <footer className="select-none text-center flex justify-center items-center" style={{ background: C.bg2, display: "grid", gridTemplateColumns: "1fr", transition: "border-color 0.4s" }}>
//       <div className="select-none w-full text-center mx-auto flex flex-col justify-between items-center" style={{ padding: "20px 32px", borderRight: `1px solid ${C.line}`, transition: "border-color 0.4s" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 15, marginTop: 6, marginBottom: 12, color: C.text, transition: "color 0.4s" }}>
//           TapTipTup
//         </div>
//         <div className="md:flex items-center gap-1">
//           <span style={{ fontSize: 11, color: C.muted, transition: "color 0.4s" }}>
//             Platform Dukungan streaming terbaik untuk konten kreator Indonesia.
//           </span>
//           <a href="/privacy-policy" style={{ fontSize: 11, color: '#38bdf8', transition: "color 0.4s", whiteSpace: "nowrap" }}>
//             Kebijakan privasi
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* ─────────────────────────────────────────
//    GLOBAL STYLES
// ───────────────────────────────────────── */
// function buildGlobalStyles(C) {
//   return `
//   @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;1,400&display=swap');
//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//   html { scroll-behavior: smooth; }
//   body { -webkit-font-smoothing: antialiased; overflow-x: hidden; }

//   @keyframes blink {
//     0%, 100% { opacity: 1; }
//     50% { opacity: 0.3; }
//   }
//   @keyframes marquee {
//     from { transform: translateX(0); }
//     to   { transform: translateX(-50%); }
//   }

//   .hide-mobile { display: flex !important; }
//   .show-mobile { display: none !important; }

//   .hero-title {
//     width: 100%;
//     max-width: 90vw;
//     margin-left: auto;
//     margin-right: auto;
//   }

//   @media (max-width: 1024px) {
//     .hero-title {
//       font-size: 7rem !important;
//     }
//   }

//   @media (max-width: 768px) {
//     .hide-mobile { display: none !important; }
//     .show-mobile { display: flex !important; }

//     .hero-title {
//       font-size: 3.5rem !important;
//       line-height: 1 !important;
//       padding: 0 20px;
//       gap: 0.1em !important;
//     }
//    .hero-title span {
//       display: inline-block; /* Gunakan inline-block, jangan block murni */
//       width: auto; /* Biarkan lebar mengikuti konten kecuali yang diberi w-full */
//     }
    
//     /* Hanya span yang merupakan anak langsung dan punya class w-full yang mengambil 1 baris */
//     .hero-title > span.w-full {
//       display: block;
//       width: 100%;
//     }
//     .hero-main-grid { grid-template-columns: 1fr !important; }
//     .how-steps-grid,
//     .testimonials-grid,
//     .pricing-grid,
//     .feat-list-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .how-steps-grid > div,
//     .testimonials-grid > div,
//     .pricing-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//     .cta-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .cta-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//   }
// `;
// }


// const SHARE_TEMPLATES = {
//   1: {
//     label: "Alert Dukungan Real-Time",
//     ig: [
//       { platform: "Instagram Caption", text: `🎮 Streamer Indo, dengerin dulu!\n\nTired of potongan Dukungan gede?\nTapTipTup cuma ambil 3.5% — sisanya buat kamu! 💸\n\n✅ Alert OBS real-time\n✅ QRIS + Transfer langsung\n✅ Sound kustom per tier\n✅ Gratis selamanya (plan basic)\n\nCoba sekarang di taptiptup.web.id 🔗\n\n#Streamer #StreamingIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Hei streamer! 👋\n\nDukungan kamu dipotong berapa?\n5%? 10%?\n\nTapTipTup: cuma 3.5% ✨\nAlert langsung di OBS-mu!\n\nLink di bio → taptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Streamer Indonesia, ini buat kalian 🧵\n\nTapTipTup = platform Dukungan lokal dengan potongan TERKECIL. Cuma 3.5%.\n\n✅ Alert OBS real-time\n✅ Sound custom per tier\n✅ QRIS & transfer bank\n✅ Gratis untuk mulai\n\nCoba gratis → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Para streamer, pernah ngerasa rugi kena potongan Dukungan gede?\n\nSaya baru cobain TapTipTup — potongannya cuma 3.5%! Setup OBS-nya juga gampang, kurang dari 5 menit udah live.\n\nCoba gratis di taptiptup.web.id 🚀` }
//     ]
//   },
//   2: {
//     label: "Dashboard & Fitur Lengkap",
//     ig: [
//       { platform: "Instagram Caption", text: `Level up stream kamu dengan TapTipTup! 🚀\n\nBukan cuma terima Dukungan —\nDashboard lengkap buat manage semuanya:\n📊 Riwayat Dukungan real-time\n🏆 Leaderboard top donor\n🎯 Milestone & goal tracker\n🗳️ Poll langsung dari penonton\n\nGratis untuk mulai. Pro mulai 49rb/bulan.\n\ntaptiptup.web.id ✨\n\n#ContentCreator #StreamerIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Dashboard Dukungan streamer terlengkap 📊\n\n→ Real-time analytics\n→ Top donor leaderboard\n→ Poll & subathon timer\n→ Setup OBS < 5 menit\n\nGratis di taptiptup.web.id 🔥` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Nggak nyangka ada platform Dukungan streamer lokal sekeren ini.\n\nTapTipTup punya:\n📊 Dashboard analytics real-time\n🏆 Leaderboard gamifikasi donor\n🎯 Milestone tracker di OBS\n🗳️ Live poll & subathon timer\n🖼️ Media alert dari donor\n\nDan setupnya literally 5 menit.\nGratis untuk mulai → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Sharing pengalaman pakai TapTipTup buat stream:\n\nFitur favoritku? Leaderboard donor langsung muncul di OBS. Penonton jadi kompetitif sendiri, malah bikin Dukungan naik! 😂\n\nPlus ada poll live yang bisa divotin penonton real-time, dan milestone goal yang keliatan progressnya.\n\ntaptiptup.web.id` }
//     ]
//   },
//   3: {
//     label: "Community & Streamer Network",
//     ig: [
//       { platform: "Instagram Caption", text: `Gabung komunitas streamer Indonesia bareng TapTipTup! 👥\n\nBukan cuma Dukungan —\nkamu bisa discover & follow sesama streamer,\nbangun network, dan collab bareng!\n\nMulai gratis, tanpa kartu kredit.\nLink di bio → taptiptup.web.id\n\nTag temen streamer kamu di sini! 👇\n\n#StreamerIndonesia #KomunitasStreamer #TapTipTup` },
//       { platform: "Instagram Story", text: `Streamer Indonesia berkembang bareng! 🤝\n\nTapTipTup punya fitur:\n✅ Temukan sesama streamer\n✅ Bangun network kolaborasi\n✅ Dukungan dengan potongan 3.5% aja\n\nTag temen streamer kamu!\ntaptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Shoutout buat semua streamer Indonesia 🇮🇩\n\nKalian deserve platform Dukungan yang:\n✅ Buatan lokal, paham kebutuhan kita\n✅ Potongan kecil (cuma 3.5%)\n✅ Ada komunitas sesama streamer\n✅ Setup OBS gampang & cepat\n\nTapTipTup hadir buat itu semua.\nGratis untuk mulai → taptiptup.web.id\n\nRT kalau bermanfaat! 🙏` },
//       { platform: "Facebook / Komunitas", text: `Buat semua streamer di grup ini —\n\nKalau kalian cari platform Dukungan yang:\n• Buatan Indonesia (paham ekosistem kita)\n• Potongan paling kecil (3.5%)\n• Ada fitur komunitas streamer\n• Setup simpel dan cepat\n\nTapTipTup jawabannya. Saya udah coba dan rekomendasinya 10/10 untuk streamer lokal.\n\nCoba gratis sekarang di taptiptup.web.id 🙏` }
//     ]
//   },
// };

// // Tambahkan komponen ini di file yang sama, setelah SharePromo dan sebelum export default

// // ─── DATA FAQ ───────────────────────────────────────────────────────────────
// const FAQ_DATA = [
//   {
//     q: "Saweria itu apa? Bedanya sama TapTipTup?",
//     a: "Saweria adalah platform Dukungan lokal yang sudah ada lebih dulu. TapTipTup hadir dengan potongan lebih kecil — hanya 3.5% — dibanding Saweria yang memotong 5%. Fitur kami juga lebih lengkap: Auto-inject OBS, leaderboard, poll live, subathon timer, dan sound tier kustom",
//   },
//   {
//     q: "Apakah saya bisa menggunakan TapTipTup tanpa live streaming?",
//     a: "Tentu bisa! Dukungan masuk ke akun kamu meskipun kamu tidak sedang live. Semua riwayat Dukungan bisa dicek di menu Transaksi kapan saja",
//   },
//   {
//     q: "Platform live streaming apa saja yang bisa diintegrasikan?",
//     a: "TapTipTup terintegrasi dengan semua software broadcasting yang mendukung Browser Source, seperti OBS Studio dan Streamlabs OBS (SLOBS). Bisa dipakai untuk YouTube Live, TikTok Live, Twitch, Facebook Gaming, dan Instagram Live",
//   },
//   {
//     q: "Berapa minimal Dukungan dan minimal penarikan dana?",
//     a: "Minimal Dukungan adalah Rp 1.000. Minimal penarikan dana adalah Rp 20.000. Biaya penarikan hanya Rp 4.000 — lebih murah dari platform lain",
//   },
//   {
//     q: "Berapa lama proses konfirmasi Dukungan sampai bisa dicairkan?",
//     a: "Memakan waktu 2 hari kerja untuk konfirmasi oleh Payment Gateway. Setelah itu saldo bertambah dan siap dicairkan. Contoh: Dukungan masuk 10 Januari jam 12.00 WIB, dana bisa dicairkan 12 Januari jam 12.00 WIB",
//   },
//   {
//     q: "Apakah dana Dukungan yang sudah dikirim bisa ditarik kembali?",
//     a: "Tidak. Dana Dukungan yang sudah dikirimkan tidak dapat ditarik kembali. Pastikan kamu sudah yakin sebelum mengirim Dukungan",
//   },
//   {
//     q: "Biaya apa saja yang dipotong dari Dukungan yang masuk?",
//     a: "Potongan platform TapTipTup hanya 3.5% dari setiap Dukungan. Biaya penarikan semua metode hanya sebesar Rp 4.000 saja. Tidak ada biaya tersembunyi lainnya",
//   },
//   {
//     q: "Bagaimana cara memasang overlay TapTipTup di OBS?",
//     a: "Masuk ke dashboard, salin URL overlay yang tersedia, lalu tambahkan sebagai Browser Source di OBS Studio. Prosesnya tidak lebih dari 5 menit. Tersedia video tutorial lengkap di halaman tutorial kami",
//   },
// ];

// const THEMES2 = [
//   { id: "modern",  label: "Taptip 1" },
//   // { id: "minimal", label: "Taptip 2" },
//   { id: "smooth",  label: "Taptip 3" },
//   { id: "gifCard", label: "Pop Card" },
// ];
 
// const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
// const ANIM_OPTIONS = [
//   { id: "bounce", label: "Bounce" },
//   { id: "slide",  label: "Slide"  },
//   { id: "fade",   label: "Fade"   },
// ];
 
// const PRESETS = [
//   { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
//   { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
//   { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
// ];
 
// const DEMO_DONORS = [
//   { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
//   { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
//   { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
//   { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
// ];
 
// const ANIM_VARIANTS = {
//   bounce: {
//     initial: { scale: 0.5, opacity: 0 },
//     animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
//     exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
//   },
//   slide: {
//     initial: { x: -60, opacity: 0 },
//     animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
//     exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
//   },
//   fade: {
//     initial: { y: -18, opacity: 0 },
//     animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
//     exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
//   },
// };

// const MEDIA_PRESETS = [
//   { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
//   { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
//   { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
//   { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
// ];

// function detectMediaType(url) {
//   if (!url) return 'image';
//   if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
//   if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
//   return 'image';
// }

// function getYouTubeEmbedUrl(url) {
//   const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
//   const id = match ? match[1] : '';
//   return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
// }

//  // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
// function AlertPreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;  // ← tambah ini
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const settings = {
//     theme:           cfg.theme,
//     primaryColor:    cfg.bg,
//     highlightColor:  cfg.hl,
//     textColor:       cfg.tx,
//     customIcon:      cfg.icon,
//     borderColor:     cfg.hl + "40",
//     progressBarColor: cfg.hl,
//     showTimestamp:   false,
//   };

//   const hl = settings.highlightColor;
//   const fg = settings.textColor;
//   const bg = settings.primaryColor;

//   const renderIconPreview = (icon) => {
//     if (!icon) return "❤️";
//     if (icon.startsWith("http") || icon.startsWith("/")) {
//       return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
//     }
//     return icon;
//   };

//   const scanlineStyle = {
//     position: "absolute", inset: 0,
//     backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
//     pointerEvents: "none", zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;
//   const dimBorder   = `1px solid ${hl}40`;

//   // ── MODERN ──────────────────────────────────────────────────────────────────
//   const modernInner = (
//     <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
//       <div style={scanlineStyle} />
//       <div style={{
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         background: hl + "18", borderBottom: pixelBorder,
//         padding: "7px 14px", position: "relative", zIndex: 2,
//       }}>
//         <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
//           {["#ff4444", "#ffaa00", hl].map((c, i) => (
//             <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
//           ))}
//         </div>
//       </div>
//       <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
//           <div style={{ flex: 1, minWidth: 0 }}>
//             <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
//               {donor.name}
//             </div>
//           </div>
//           <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
//             {renderIconPreview(settings.customIcon)}
//           </div>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
//           Rp {donor.amount.toLocaleString("id-ID")}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
//           <div style={{ display: "flex", gap: 3 }}>
//             {Array.from({ length: 8 }).map((_, i) => (
//               <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   const minimalInner = (
//     <div style={{ position: "relative", overflow: "hidden" }}>
//       <div style={scanlineStyle} />
//       <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
//           <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </span>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
//           {donor.name}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   const smoothInner = (
//     <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
//         <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
//         <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
//           {renderIconPreview(settings.customIcon)}
//         </div>
//       </div>
//       <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
//       <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
//         Rp {donor.amount.toLocaleString("id-ID")}
//       </div>
//       {donor.msg && (
//         <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
//       )}
//       <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
//       </div>
//     </div>
//   );

//   // ── GIF CARD ──────────────────────────────────────────────────────────────────
//   const gifCardInner = (
//     <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
//       <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
//         {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
//           <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
//         ) : (
//           <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
//         )}
//       </div>
//       <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
//             {donor.name} mengirim
//           </div>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </div>
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

//   const cardStyle = {
//     backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
//     color: fg,
//     borderRadius: 24,
//     width: "100%",
//     maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//     border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
//   };

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={animKey + "-" + cfg.theme + "-" + cfg.anim}
//         initial={variants.initial}
//         animate={variants.animate}
//         exit={variants.exit}
//         style={cardStyle}
//       >
//         {innerMap[settings.theme] ?? modernInner}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// // ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
// function MediaSharePreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const hl = cfg.hl;
//   const fg = cfg.tx;
//   const bg = cfg.bg;
//   const monospace = "'Inter', 'Courier New', monospace";
//   const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
//   const mType = detectMediaType(mediaUrl);

//   // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const scanlineStyle = {
//     position: 'absolute', inset: 0,
//     backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
//     pointerEvents: 'none', zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;

//   const MediaBlock = () => (
//     <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
//       {mType === 'youtube' ? (
//         <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
//           allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//       ) : (
//         <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//       )}
//     </div>
//   );

//   const wrapperBase = {
//     backgroundColor: bg, color: fg,
//     width: '100%',
//     overflow: 'hidden',
//   };

//   const theme = cfg.theme || 'modern';

//   // ── GIF CARD ──────────────────────────────────────────────────────────────
//   if (theme === 'gifCard') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
//           <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
//             {mType === 'youtube' ? (
//               <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//             ) : (
//               <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             )}
//           </div>
//           <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
//                 {donor.name} mengirim
//               </div>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </div>
//             </div>
//             {donor.msg && (
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   if (theme === 'smooth') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
//           <MediaBlock />
//           <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//             <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
//               <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
//               <span> mengirim </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   if (theme === 'minimal') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//           <div style={scanlineStyle} />
//           <MediaBlock />
//           <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//             <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
//               <span style={{ fontWeight: 500 }}>{donor.name} - </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MODERN (default) ─────────────────────────────────────────────────────────
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div key={animKey + '-media-modern-' + cfg.anim}
//         initial={variants.initial} animate={variants.animate} exit={variants.exit}
//         style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//         <div style={scanlineStyle} />
//         <MediaBlock />
//         <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//           <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
//             <span style={{ fontWeight: 500 }}>{donor.name}</span>
//             <span> mengirim </span>
//             <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
//               Rp {donor.amount.toLocaleString('id-ID')}
//             </span>
//           </div>
//           {donor.msg && (
//             <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
//               {donor.msg}
//             </div>
//           )}
//           <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//             <div style={{ height: '100%', width: '60%', background: hl }} />
//           </div>
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }
 
// function ColorRow({ label, colorKey, value, onChange }) {
//   const handleHex = (e) => {
//     const v = e.target.value;
//     if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
//   };
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//       <div style={{ position: "relative", width: 38, height: 38, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(0,0,0,.15)", flexShrink: 0, background: value }}>
//         <input type="color" value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)}
//           style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
//       </div>
//       <span className="md:w-max 2xl:w-[100px] w-[70px]" style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1e3a5f", textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</span>
//       <input value={value} onChange={handleHex}
//         style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#0d2b45", background: "rgba(0,0,0,.07)", border: "1px solid rgba(0,0,0,.15)", borderRadius: 6, padding: "8px 8px", height: 38, width: "81%", outline: "none" }}
//         maxLength={9} />
//     </div>
//   );
// }
 
// export function OverlayCustomizer({ C }) {
//   const [cfg, setCfg] = useState({
//     theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
//     icon: "❤️", anim: "bounce",
//     mediaUrl: MEDIA_PRESETS[0].url, // ← tambahan untuk Media Share
//   });
//   const isMobile = window.innerWidth < 800;
//   const [animKey, setAnimKey] = useState(0);
//   const [donorLabel, setDonorLabel] = useState(1);
//   const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare" ← tambahan

//   const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
 
//   const fire = () => {
//     setAnimKey(k => k + 1);
//     setDonorLabel(l => (l % DEMO_DONORS.length) + 1);
//   };
 
//   useEffect(() => { fire(); }, []);
 
//   const obsGridStyle = {
//     position: "absolute", inset: 0, pointerEvents: "none",
//     backgroundImage: "linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)",
//     backgroundSize: "40px 40px",
//   };
 
//   const sectionLabel = {
//     fontFamily: "'Space Mono',monospace", fontSize: 12, letterSpacing: ".1em",
//     textTransform: "uppercase", color: "#1e3a5f", marginBottom: 10, display: "block",
//     fontWeight: 700,
//   };
 
//   const ctrlCard = {
//     background: "rgba(255,255,255,0.45)",
//     border: "1px solid rgba(255,255,255,0.7)",
//     borderRadius: 12,
//     padding: "2px 16px",
//     display: "flex",
//     flexDirection: "column",
//     gap: 14,
//   };
 
//   return (
//     <section className="bg-blue-900 relative overflow-hidden md:!pb-[80px] !pb-[56px]" style={{ padding: "64px 0 80px" }}>
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-cust-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-cust-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>
 
//       <div className="md:w-[83vw] w-[90vw]" style={{ position: "relative", zIndex: 10, margin: "0 auto" }}>

//         <Reveal style={{ textAlign: "center", marginBottom: 48 }}>
//           <Kicker C={C}>Kustomisasi Overlay</Kicker>
//           <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,7vw,80px)", lineHeight: 1.05, letterSpacing: "0.01em", color: "white", marginBottom: 14 }}>
//             DESAIN OVERLAY <span style={{ color: "azure" }}>SESUKAMU</span>
//           </h2>
//         </Reveal>

//         {/* Tab switch Alert / Media Share */}
//         <div className="md:flex grid grid-cols-2 gap-3 md:gap-4" style={{ justifyContent: "center", marginBottom: 24 }}>
//           {[
//             { id: "alert", label: "💬 Alert Dukungan" },
//             { id: "mediaShare", label: "🖼️ Media Share" },
//           ].map(m => (
//             <button key={m.id} 
//               className="  text-slate-900 dark:text-white 
//                               -translate-y-[3px] translate-x-[-3px]
//                               [box-shadow:4px_6px_0_#f1f5f9]
//                               dark:[box-shadow:4px_4px_0_#99a3b1]
//                               hover:translate-y-0 hover:translate-x-0
//                               border border-slate-300
//                               hover:[box-shadow:0_0_0_#f1f5f9]
//                               dark:hover:[box-shadow:0_0_0_#94a3b8]
//                               active:translate-y-[2px] active:translate-x-[2px]
//                               active:[box-shadow:none]
//                               active:bg-slate-300 dark:active:bg-slate-800"
//               onClick={() => setPreviewMode(m.id)}
//               style={{
//                 padding: "12px 20px", 
//                 borderRadius: 12,
//                 minWidth: isMobile ? '100%' : 170,
//                 border: previewMode === m.id ? "2px solid azure" : "1.5px solid rgba(255,255,255",
//                 background: previewMode === m.id ? "azure" : "#162556",
//                 color: previewMode === m.id ? "#0d2b45" : "rgba(255,255,255,.7)",
//                 fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                 cursor: "pointer", transition: "all .15s",
//               }}>
//               {m.label}
//             </button>
//           ))}
//         </div>
 
//         <div className="overlay-builder-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
 
//           {/* ── KIRI: Controls ── */}
//           <Reveal x={-40} y={0} delay={0.05} className='md:!p-[16px] !p-[4px] !py-[17px] md:!w-full !w-[90vw]' style={{ background: "azure", borderRadius: 14, display: "flex", flexDirection: "column", gap: 12 }}>
 
//             {/* Tema */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Tema Alert</span>
//               <div className="grid-cols-1 md:grid-cols-3" style={{ display: "grid", gap: 8 }}>
//                 {THEMES2.map(t => (
//                   <button key={t.id} onClick={() => upd("theme", t.id)}
//                     style={{
//                       padding: "10px 8px", borderRadius: 8,
//                       border: cfg.theme === t.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                       background: cfg.theme === t.id ? "#0d2b45" : "rgba(255,255,255,.6)",
//                       color: cfg.theme === t.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {t.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {/* Warna */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Warna Alert</span>
//               <div className="grid md:grid-cols-3 grid-cols-1" style={{ gap: 10, width: "100%" }}>
//                 <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
//                 <ColorRow label="Highlights"  colorKey="hl" value={cfg.hl} onChange={upd} />
//                 <ColorRow label="TextColors"       colorKey="tx" value={cfg.tx} onChange={upd} />
//               </div>
//               <div style={{ height: 1, background: "rgba(0,0,0,.1)", margin: "4px 0" }} />
//               <span style={{ ...sectionLabel, marginBottom: 8 }}>Preset Warna</span>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                 {PRESETS.map(p => (
//                   <button key={p.label} onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}
//                     style={{
//                       padding: "8px 6px", borderRadius: 8,
//                       border: `1.5px solid ${p.hl}80`,
//                       background: p.bg, color: p.hl,
//                       fontFamily: "'Space Mono',monospace", fontSize: 9,
//                       letterSpacing: ".05em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {p.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {previewMode === "alert" ? (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Icon Alert</span>
//                 <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
//                   {ICONS.map(ic => (
//                     <button key={ic} onClick={() => upd("icon", ic)}
//                       style={{
//                         padding: "8px 4px", borderRadius: 8, fontSize: 18, textAlign: "center",
//                         border: cfg.icon === ic ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                         background: cfg.icon === ic ? "#0d2b45" : "rgba(255,255,255,.5)",
//                         cursor: "pointer", transition: "all .15s",
//                       }}>
//                       {ic}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Pilih Media</span>
//                 <div className="md:!grid-cols-4 !grid-cols-2" style={{ display: "grid", gap: 8 }}>
//                   {MEDIA_PRESETS.map(m => (
//                     <button key={m.url} onClick={() => upd("mediaUrl", m.url)}
//                       className="h-[96px] w-full"
//                       style={{
//                         borderRadius: 10, overflow: "hidden", position: "relative",
//                         border: cfg.mediaUrl === m.url ? "2.5px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                         cursor: "pointer", padding: 0, background: "#000", aspectRatio: "1/1",
//                       }}>
//                       {m.type === "youtube" ? (
//                         <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", fontSize: 22 }}>▶️</div>
//                       ) : (
//                         <img src={m.url} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
//                       )}
//                       <span style={{
//                         position: "absolute", bottom: 0, left: 0, right: 0,
//                         background: "rgba(0,0,0,.6)", color: "#fff",
//                         fontSize: 9, fontFamily: "'Space Mono',monospace",
//                         textAlign: "center", padding: "3px 0",
//                       }}>
//                         {m.label}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
 
//             {/* Animasi */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Animasi Masuk</span>
//               <div style={{ display: "flex", gap: 8 }}>
//                 {ANIM_OPTIONS.map(a => (
//                   <button key={a.id} onClick={() => upd("anim", a.id)}
//                     style={{
//                       flex: 1, padding: "9px 8px", borderRadius: 8,
//                       border: cfg.anim === a.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                       background: cfg.anim === a.id ? "#0d2b45" : "rgba(255,255,255,.5)",
//                       color: cfg.anim === a.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Mono',monospace", fontSize: 10,
//                       letterSpacing: ".06em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s", fontWeight: 700,
//                     }}>
//                     {a.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
 
//           {/* ── KANAN: Preview OBS ── */}
//           <Reveal x={40} y={0} delay={0.15} className="h-full md:!bg-[rgba(0,0,0,.25)] !bg-transparent" style={{ borderRadius: 14, overflow: "hidden", position: "sticky", top: 100 }}>
//             <div className="md:!bg-[azure] !bg-transparent" style={{ 
//               position: "relative", 
//               height: '100%', 
//               display: "flex", 
//               alignItems: "center", 
//               justifyContent: "center", 
//               overflow: "hidden" 
//             }}>
//               <div className="md:flex hidden" style={obsGridStyle} />
//               <div style={{ 
//                 position: "relative", 
//                 zIndex: 10, 
//                 width: "100%",      // ← tambah ini
//                 maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//               }}>
//                 {previewMode === "alert"
//                   ? <AlertPreview cfg={cfg} animKey={animKey} />
//                   : <MediaSharePreview cfg={cfg} animKey={animKey} />}
//               </div>
//             </div>
//           </Reveal>
//         </div>
 
//         {/* CTA */}
//         <div style={{ textAlign: "center", marginTop: 48 }}>
//           <a href="/register"
//             className="
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:translate-y-0 hover:translate-x-0
//             border border-slate-300
//             bg-[#162556]
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//             rounded-xl hover:bg-blue-800 active:scale-[0.98] text-[azure] select-none"
//             style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", padding: "16px 46px", border: "1px solid azure", cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "all .2s" }}>
//             Mulai Kustomisasi Gratis
//           </a>
//         </div>
//       </div>
 
//       <style>{`
//         @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
//         @media (max-width: 768px) { .overlay-builder-grid { grid-template-columns: 1fr !important; } }
//       `}</style>
//     </section>
//   );
// }
 
// /* ─────────────────────────────────────────
//    ROOT
// ───────────────────────────────────────── */
// export default function TapTipTup() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [trigger, setTrigger] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   // Inisialisasi dari localStorage atau preferensi sistem
//   const [isDark, setIsDark] = useState(() => {
//     try {
//       const saved = localStorage.getItem("taptiptup-theme");
//       if (saved !== null) return saved === "dark";
//     } catch {}
//     return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
//   });

//   const C = isDark ? THEMES.dark : THEMES.light;

//   // Modal Intro Logic
//   useEffect(() => {
//     setShowModal(true);
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setTrigger(true);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const closeModal = () => {
//     setShowModal(false);
//     localStorage.setItem("hasSeenIntro", "true");
//   };

//   function handleToggleTheme() {
//     setIsDark(prev => {
//       const next = !prev;
//       try { localStorage.setItem("taptiptup-theme", next ? "dark" : "light"); } catch {}
//       return next;
//     });
//   }

//   return (
//     <div
//       className="select-none overflow-hidden w-[100vw]"
//       style={{
//         minHeight: "100vh",
//         background: 'white',
//         color: C.text,
//         fontFamily: "'Space Grotesk', sans-serif",
//         overflowX: "hidden",
//         transition: "background 0.4s, color 0.4s",
//       }}
//     >
//       <style>{buildGlobalStyles(C)}</style>
//       <div className="md:flex hidden">
//         <Marquee C={C} />
//       </div>
//       <Hero C={C} isDark={isDark} />
//       <FeeComparison C={C} /> 
//       <OverlayCustomizer C={C} /> 
//       <NominalSection C={C} />
//       <OverlayCustom C={C} />
      
//       <section className="w-screen md:!min-h-[70vh] !pb-20 !pt-0 md:!pt-14 flex flex-col justify-center items-center bg-blue-900 !px-[20px] gap-6 relative overflow-hidden">

//         {/* Galaxy Stars Decoration (Mobile only) */}
//         <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//             {Array.from({ length: 60 }).map((_, i) => (
//               <circle
//                 key={i}
//                 cx={`${Math.random() * 100}%`}
//                 cy={`${Math.random() * 100}%`}
//                 r={Math.random() * 1.4 + 0.3}
//                 fill="white"
//                 opacity={Math.random() * 0.6 + 0.15}
//                 style={{
//                   animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                   animationDelay: `${Math.random() * 3}s`,
//                 }}
//               />
//             ))}
//           </svg>

//           {/* Aurora blob kecil untuk mobile */}
//           <div
//             className="aurora-blob"
//             style={{
//               top: "-15%",
//               left: "-20%",
//               width: "70vw",
//               height: "70vw",
//               background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//               animationDuration: "16s",
//             }}
//           />
//           <div
//             className="aurora-blob"
//             style={{
//               bottom: "-10%",
//               right: "-25%",
//               width: "65vw",
//               height: "65vw",
//               background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//               animationDuration: "22s",
//               animationDelay: "-4s",
//             }}
//           />
//         </div>

//         <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//             <defs>
//               <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//                 <path
//                   d="M 40 0 L 0 0 0 40"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.4)"
//                   strokeWidth="0.5"
//                 />
//               </pattern>
//             </defs>
//             <rect width="100%" height="100%" fill="url(#crossgrid)" />
//           </svg>
//         </div>
//         {/* Animasi love TikTok */}
//         <style>{`
//           @keyframes floatUp {
//             0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//             10%  { opacity: 1; }
//             80%  { opacity: 0.8; }
//             100% { transform: translateY(-130vh) scale(1.2) rotate(calc(var(--rot) + 20deg)); opacity: 0; }
//           }
//           .love-float {
//             position: absolute;
//             bottom: -40px;
//             animation: floatUp var(--dur) ease-in infinite;
//             animation-delay: var(--delay);
//             pointer-events: none;
//             user-select: none;
//             z-index: 1;
//             font-size: var(--size);
//             filter: drop-shadow(0 0 4px rgba(255,100,150,0.6));
//           }
//         `}</style>

//         {[
//           { left: "3.5%",  size: "30px", dur: "4.2s", delay: "0s",    rot: "-12deg", emoji: "❤️" },
//           { left: "8%",  size: "30px", dur: "5.1s", delay: "0.8s",  rot: "8deg",   emoji: "🔁" },
//           { left: "14%", size: "30px", dur: "3.8s", delay: "1.5s",  rot: "-5deg",  emoji: "❤️" },
//           { left: "20%", size: "30px", dur: "6.0s", delay: "0.3s",  rot: "15deg",  emoji: "🔁" },
//           { left: "27%", size: "30px", dur: "4.5s", delay: "2.1s",  rot: "-20deg", emoji: "❤️" },
//           { left: "33.5%", size: "30px", dur: "5.5s", delay: "1.0s",  rot: "6deg",   emoji: "🔁" },
//           { left: "40%", size: "30px", dur: "4.8s", delay: "0.5s",  rot: "-10deg", emoji: "❤️" },
//           { left: "47%", size: "30px", dur: "3.6s", delay: "1.8s",  rot: "18deg",  emoji: "🔁" },
//           { left: "54%", size: "30px", dur: "5.2s", delay: "0.2s",  rot: "-8deg",  emoji: "❤️" },
//           { left: "61%", size: "30px", dur: "4.0s", delay: "2.5s",  rot: "12deg",  emoji: "🔁" },
//           { left: "68%", size: "30px", dur: "5.8s", delay: "0.9s",  rot: "-15deg", emoji: "❤️" },
//           { left: "74%", size: "30px", dur: "3.9s", delay: "1.3s",  rot: "5deg",   emoji: "🔁" },
//           { left: "80%", size: "30px", dur: "6.2s", delay: "0.6s",  rot: "-18deg", emoji: "❤️" },
//           { left: "86%", size: "30px", dur: "4.3s", delay: "2.0s",  rot: "10deg",  emoji: "🔁" },
//           { left: "91%", size: "30px", dur: "5.0s", delay: "0.4s",  rot: "-6deg",  emoji: "❤️" },
//           { left: "96%", size: "30px", dur: "4.7s", delay: "1.6s",  rot: "14deg",  emoji: "🔁" },
//           { left: "5%",  size: "30px", dur: "5.3s", delay: "3.0s",  rot: "9deg",   emoji: "❤️" },
//           { left: "11%", size: "30px", dur: "4.1s", delay: "3.5s",  rot: "-11deg", emoji: "🔁" },
//           { left: "24%", size: "30px", dur: "6.4s", delay: "2.8s",  rot: "16deg",  emoji: "❤️" },
//           { left: "37%", size: "30px", dur: "3.7s", delay: "3.2s",  rot: "-7deg",  emoji: "🔁" },
//           { left: "50%", size: "30px", dur: "5.6s", delay: "2.4s",  rot: "20deg",  emoji: "❤️" },
//           { left: "63.5%", size: "30px", dur: "4.4s", delay: "3.8s",  rot: "-14deg", emoji: "🔁" },
//           { left: "76%", size: "30px", dur: "5.9s", delay: "1.1s",  rot: "7deg",   emoji: "❤️" },
//           { left: "89%", size: "30px", dur: "4.6s", delay: "2.7s",  rot: "-9deg",  emoji: "🔁" },
//         ].map((item, i) => (
//           <span
//             key={i}
//             className="love-float"
//             style={{
//               left: item.left,
//               "--size": item.size,
//               "--dur": item.dur,
//               "--delay": item.delay,
//               "--rot": item.rot,
//             }}
//           >
//             {item.emoji}
//           </span>
//         ))}
//         {/* Judul */}
//         <Reveal className="text-center" style={{ zIndex: 2 }}>
//           <Kicker C={C}>Setup Cepat</Kicker>
//           <BigTitle C={C}>
//             LIVE BARENG{" "}
//             <span style={{ color: C.lime }}>TAPTIPTUP</span>
//           </BigTitle>
//         </Reveal>

//         <Reveal delay={0.15} y={60} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
//           <video className="!w-[90vw] rounded-xl md:!w-[80vw] h-[100%] !border !p-4 !border-white" src="/live2.mp4" autoPlay muted loop playsInline />
//         </Reveal>
//       </section>

//       <SuggestionForm C={C} />

//       {/* ===== FOOTER ===== */}
//      <footer className="text-center flex justify-center gap-8 items-center w-full px-0 !pt-[20px] !pb-[0px] md:!pt-[90px] md:!pb-[60px]" 
//         style={{
//           background: "#0a0f1e",
//           borderTop: `1px solid rgba(255,255,255,0.08)`,
//         }}>

//         <div className="w-full md:max-w-max md:!pb-[0px] !pb-5.5 text-center flex  justify-center items-center">
//           {/* Kolom 1 — Brand */}
//           <div className="w-full flex items-center justify-center md:pt-0 !pt-[1.5px] md:justify-between mx-auto text-center text-[11px] md:text-[12px]">
//             <div 
//             style={{
//               fontFamily: "'Space Mono', sans-serif",
//               color: "white",
//             }}>
//               SIARAN LANGSUNG PAKAI TAPTIPTUP
//             </div>
//           </div>
//         </div>
       
//         {/* Bottom bar */}
//         <div className="md:flex hidden" style={{
//           justifyContent: "space-center", alignItems: "center"
//         }}>
//           <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.06em" }}>
//             2026 taptiptup.web.id — All Rights Reserved
//           </span>
//         </div>
        
//         <a href="/privacy-policy" className="md:block hidden" style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.1em", textDecoration: "none" }}>
//           KEBIJAKAN PRIVASI TAPTIPTUP
//         </a>

//       </footer>
//     </div>
//   );
// }




// import { useState, useEffect, useRef, useCallback } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
// import SuggestionForm from "../components/FormSuggestion";
// /* ─────────────────────────────────────────
//    DATA
// ───────────────────────────────────────── */

// /* ─────────────────────────────────────────
//    SCROLL REVEAL HELPERS
// ───────────────────────────────────────── */
// function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.7, style, className }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y, x }}
//       whileInView={{ opacity: 1, y: 0, x: 0 }}
//       viewport={{ once, amount }}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       style={style}
//     >
//       {children}
//     </motion.div>
//   );
// }

// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
// };
// const staggerItemVariant = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
// };

// function StaggerGroup({ children, className, style, once = true, amount = 0.15 }) {
//   return (
//     <motion.div
//       className={className}
//       style={style}
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once, amount }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function StaggerItem({ children, className, style, onClick, ...rest }) {
//   return (
//     <motion.div className={className} style={style} variants={staggerItemVariant}
//      onClick={onClick}
//       {...rest}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ─────────────────────────────────────────
//    THEME TOKENS
// ───────────────────────────────────────── */
// const THEMES = {
//   dark: {
//     bg:    "#0a0b10",
//     bg2:   "#0d2b45",
//     bg3:   "#1b1e2b",
//     line:  "#232736",
//     line2: "#2d334b",
//     text:  "#f8fafc",
//     muted: "white",
//     dim:   "#334155",
//     lime:  "azure",  // teal/toska — dark mode
//     navBg: "rgba(8,8,8,0.92)",
//   },
//   light: {
//     bg:    "#f5f4f0",
//     bg2:   "#eceae3",
//     bg3:   "#e0ddd4",
//     line:  "#d4d0c8",
//     line2: "#b8b4a8",
//     text:  "#0a0b10",
//     muted: "#4a4a55",
//     dim:   "#9a9898",
//     lime:  "azure",  // teal/toska lebih gelap agar kontras di light mode
//     navBg: "rgba(245,244,240,0.92)",
//   },
// };

// /* ─────────────────────────────────────────
//    HOOKS
// ───────────────────────────────────────── */
// function useInView(threshold = 0.3) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// function useCounter(target, duration, start) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     if (!start) return;
//     const t0 = performance.now();
//     const ease = (t) => 1 - Math.pow(1 - t, 3);
//     function tick(now) {
//       const p = Math.min((now - t0) / duration, 1);
//       setCount(Math.round(ease(p) * target));
//       if (p < 1) requestAnimationFrame(tick);
//     }
//     requestAnimationFrame(tick);
//   }, [target, duration, start]);
//   return count;
// }

// /* ─────────────────────────────────────────
//    SUB-COMPONENTS
// ───────────────────────────────────────── */

// function Kicker({ children, C }) {
//   return (
//     <span style={{
//       fontFamily: "'Space Mono', monospace",
//       fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
//       color: C.lime, marginBottom: 16, display: "block",
//     }}>
//       {children}
//     </span>
//   );
// }

// function BigTitle({ children, style, C }) {
//   return (
//     <h2 style={{
//       fontFamily: "'Bebas Neue', sans-serif",
//       fontSize: "clamp(32px,6vw,76px)",
//       lineHeight: 1.2, letterSpacing: "0.01em", color: C.text,
//       ...style,
//     }}>
//       {children}
//     </h2>
//   );
// }

// function BtnMain({ children, href, style, C }) {
//   return (
//     <Link 
//       to={href || "/"} 
//       draggable={false}
//       className="
//       -translate-y-[3px] translate-x-[-3px]
//       [box-shadow:4px_6px_0_#f1f5f9]
//       dark:[box-shadow:4px_4px_0_#99a3b1]
//       bg-blue-950
//       hover:translate-y-0 hover:translate-x-0
//       border border-slate-300
//       hover:[box-shadow:0_0_0_#f1f5f9]
//       dark:hover:[box-shadow:0_0_0_#94a3b8]
//       active:translate-y-[2px] active:translate-x-[2px]
//       active:[box-shadow:none]
//       active:bg-slate-300 dark:active:bg-slate-800
//       rounded-xl hover:bg-blue-800 active:scale-[0.98] opacity-100 text-[azure] select-none w-[90vw] relative flex justify-center items-center md:w-max text-center" // Tambahkan class ini
//       style={{
//         fontFamily: "'Space Grotesk', sans-serif",
//         fontSize: 13, fontWeight: 700, 
//         letterSpacing: "0.05em", 
//         textTransform: "uppercase",
//         padding: "16px 46px", 
//         border: "1px solid azure", 
//         cursor: "pointer", 
//         textDecoration: "none",
//         display: "inline-block", 
//         opacity: 1,
//         boxSizing: "border-box", 
//         ...style,
//       }}
//       onMouseOver={e => e.currentTarget.style.opacity = "1"}
//       onMouseOut={e => e.currentTarget.style.opacity = "1"}
//     >
//       {children}
//     </Link>
//   );
// }

// function BtnGhost({ children, href, style, C }) {
//   return (
//     <Link 
//       draggable={false}
//       to={href || "/"} 
//       className="select-none w-[86vw] md:w-auto text-center"
//       target="__blank" 
//       style={{
//       fontFamily: "'Space Grotesk', sans-serif",
//       fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
//       padding: "14px 24px", border: `1px solid ${C.line2}`,
//       background: "azure", cursor: "pointer",
//       textDecoration: "none", display: "inline-block", transition: "all 0.15s",
//       ...style,
//     }}
//       onMouseOver={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.text; }}
//       onMouseOut={e => { e.currentTarget.style.borderColor = C.line2; e.currentTarget.style.color = C.muted; }}
//     >
//       {children}
//     </Link>
//   );
// }

// function AlertPop({ visible, C }) {
//   return (
//     <div style={{
//       position: "absolute", bottom: 12, right: 12,
//       background: C.bg2,
//       borderLeft: `3px solid ${C.lime}`,
//       padding: "10px 14px", maxWidth: 200,
//       transition: "all 0.5s cubic-bezier(0.34,1.56,0.64,1)",
//       transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
//       opacity: visible ? 1 : 0,
//     }}>
//       <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: C.lime, letterSpacing: "0.05em", marginBottom: 2 }}>@BudiSantoso</div>
//       <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, lineHeight: 1, color: C.text, letterSpacing: "0.02em" }}>Rp 150.000</div>
//       <div style={{ fontSize: 10, color: C.muted, marginTop: 3, lineHeight: 1.4 }}>"Semangat terus ngodingnya bang!"</div>
//     </div>
//   );
// }

// function Hero({ C, isDark }) {
//   const [alertVisible, setAlertVisible] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   const rotate = useMotionValue(0);
//   const smoothRotate = useSpring(rotate, {
//     stiffness: 120,
//     damping: 12,
//   });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;

//     const offset = e.clientX - centerX;

//     rotate.set(offset * 0.01);
//   };

//   const handleMouseLeave = () => {
//     rotate.set(0);
//   };

//   useEffect(() => {
//     const cycle = () => {
//       setAlertVisible(false);
//       setTimeout(() => setAlertVisible(true), 1200);
//     };
//     const id = setInterval(cycle, 5000);
//     setTimeout(() => setAlertVisible(true), 600);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section id="home"
//       className="select-none md:mt-0 bg-blue-900 !border-b border-[azure] hero-wrapper md:py-0 min-h-max md:h-[95vh] overflow-hidden relative"
//       style={{
//         display: "grid",
//         gridTemplateRows: "1fr auto",
//         paddingTop: 70,
//       }}
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>

//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 // stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//                 className="stroke-white/30 md:stroke-white/50"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       <img src="/img7.png" alt="image man" className="absolute select-none md:flex hidden bottom-0 md:bottom-[-40px] left-[4%] 2xl:left-[4%] md:left-[-257px] w-[44%] md:w-[32%] z-[6]" />
//       {/* <img src="/woman1.png" alt="image woman" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] left-[-34px] md:left-[-22px] 2xl:left-[-32px] w-[46%] md:w-[43.5%] z-[6]" /> */}
//       <img src="/img2.png" alt="image woman" className="absolute select-none bottom-0  md:flex hidden md:bottom-[-17px] right-[6%] w-[26%] z-[6]" />
//       {/* <img src="/man1.png" alt="image man" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] right-[-17px] md:right-[-208px] w-[39.5%] md:w-[40%] z-[999]" /> */}
//       <div className="absolute bottom-0 hidden md:flex z-[5]">
//         <Marquee C={C} />
//       </div>
//       {/* Main Content */}
//       <div
//         style={{ zIndex: 4, transition: "border-color 0.4s" }}
//         className="select-none relative top-[-40px] hero-main-grid h-full flex items-center"
//       >
//         <div
//           className="select-none text-center mx-auto w-full flex flex-col !pt-0 md:!pt-[20px] justify-center items-center px-6"
//           style={{ paddingBottom: "0px" }}
//         >

//         <img
//           src="/logttt.png"
//           alt="img"
//           loading="lazy"
//           className="select-none w-[90%] md:hidden 2xl:hidden !mt-[-53px]"
//           onContextMenu={(e) => e.preventDefault()}
//           onDragStart={(e) => e.preventDefault()}
//           draggable={false}
//         />
//         {/* Judul Hero */}
//          <h1 className="select-none hero-title md:!mt-[-10px] 2xl:!mt-[-34px] font-['Bebas_Neue'] leading-[0.85] tracking-[-0.01em] text-white mb-4 text-center hidden md:flex flex-wrap items-center justify-center gap-[0.1em] transition-colors duration-400">
            
//           <span className="relative top-[-10px] text-[2.81rem] lg:text-8xl 2xl:text-[7rem] w-[100vw] md:w-[80vw] select-none hidden md:flex items-center justify-center">
//             <span className="flex md:gap-x-5 flex-wrap w-[100vw] md:w-[80vw] relative mt-10 text-center justify-center items-center">

//               {/* Banner + tali */}
//               <motion.div
//                 style={{
//                   rotate: isMobile ? 0 : smoothRotate,
//                   transformOrigin: "top center",
//                 }}
//                 animate={
//                   isMobile
//                     ? {}
//                     : {
//                         x: [-8, 8, -8],
//                       }
//                 }
//                 transition={{
//                   x: {
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   },
//                 }}
//                 onMouseMove={!isMobile ? handleMouseMove : undefined}
//                 onMouseLeave={!isMobile ? handleMouseLeave : undefined}
//                 className="relative inline-block"
//               >
//                 {/* Tali kiri */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white -rotate-30 top-[-34vh] left-[-64px] md:flex hidden" />

//                 {/* Tali kanan */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white rotate-30 top-[-34vh] right-[-64px] md:flex hidden" />

//                 {/* Banner */}
//                   <span className="md:!inline-block !hidden md:!px-2 2xl:min-w-[68vw] rounded-xl min-w-[100vw] md:min-w-[69vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   STREAMINGNYA JADI LEBIH CUAN
//                 </span>
//                 <span className="!inline-block md:!hidden md:!px-2 2xl:min-w-[70vw] rounded-xl min-w-[100vw] md:min-w-[64vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   POTONGAN HANYA 
//                   <span className="relative w-max">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-0 w-full" />
//                     3.5%
//                   </span>
//                 </span>
//               </motion.div>

//               {/* Tetap diam */}
//               <span className="md:!inline-block !hidden">
//                 POTONGAN HANYA   
//                 <span className="relative w-max !ml-4">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-3 w-full right-0" />
//                     3.5%
//                   </span>
//               </span>
//               <span className="!inline-block md:!hidden">
//                 UNTUK SETIAP DUKUNGAN MASUK
//               </span>

//             </span>
//           </span>

//           </h1>

//           {/* <br className="md:hidden flex" /> */}
//           <br className="hidden 2xl:!flex md:hidden" />

//           {/* Deskripsi */}
//           <p
//             className="select-none md:!mb-[26px] !mb-[20px] w-[86vw] !py-1 md:max-w-[50vw] leading-normal md:!leading-loose"
//             style={{
//               fontFamily: "'Space Grotesk', sans-serif",
//               fontSize: "clamp(13px, 1.5vw, 16px)",
//               color: "rgba(255,255,255,0.8)",
//               // marginBottom: 36,
//               textAlign: "center",
//             }}
//           >
//             Platform Dukungan streamer asal Indonesia dengan potongan terkecil yaitu 3.5%. 
//           </p>

//           {/* Container Tombol */}
//           <div className="select-none mb-20 w-full max-w-md md:max-w-none px-4">
//             <div className="select-none flex flex-col md:flex-row items-center gap-4 w-full justify-center">
//               <BtnMain href="/register" C={C}>
//                 <p draggable={false} className="select-none w-full flex justify-center items-center mx-auto text-center flex items-center gap-2">
//                   Mulai Sekarang - Gratis
//                 </p>
//               </BtnMain>
//             </div>
//           </div>

//           <br />
//           <br />

//           {/* BOUNCING MOUSE */}
//           <div className="select-none hidden md:flex flex-col items-center">
//             <div 
//               style={{
//                 width: "28px",
//                 height: "48px",
//                 border: `2px solid azure`,
//                 borderRadius: "9999px",
//                 position: "relative",
//                 display: "flex",
//                 justifyContent: "center",
//                 opacity: 0.75,
//               }}
//             >
//               <div
//                 style={{
//                   width: "5px",
//                   height: "10px",
//                   background: 'azure',
//                   borderRadius: "9999px",
//                   position: "absolute",
//                   top: "8px",
//                   animation: "mouseScroll 2s infinite ease-in-out",
//                 }}
//               />
//             </div>

//             <p 
//               style={{
//                 marginTop: "14px",
//                 fontSize: "10px",
//                 letterSpacing: "0.12em",
//                 color: 'azure',
//                 fontFamily: "'Space Mono', monospace",
//                 textTransform: "uppercase",
//               }}
//             >
//               Scroll ke bawah
//             </p>
//           <br className="md:hidden flex" />
//         </div>
//         </div>
//       </div>
//       {[
//         { left: "2%", dur: "7s",   delay: "1.2s", emoji: "💰" },
//         { left: "6%", dur: "5s", delay: "0s",   emoji: "🤑" },
//         { left: "10%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "15%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "20%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "27%", dur: "7.5s", delay: "1.5s", emoji: "💵" },
//         { left: "36%", dur: "6s",   delay: "0.2s", emoji: "💰" },
//         { left: "42%", dur: "6s",   delay: "0.2s", emoji: "💵" },
//         { left: "48%", dur: "7s",   delay: "0s",   emoji: "👍" },
//         { left: "55%", dur: "6.5s", delay: "0.8s", emoji: "💵" },

//         { left: "38%", dur: "6s",   delay: "1s", emoji: "💵" },
//         { left: "44%", dur: "6s",   delay: "1s", emoji: "💰" },
//         { left: "50%", dur: "7s",   delay: "1s",   emoji: "👍" },
//         { left: "57%", dur: "6.5s", delay: "1s", emoji: "💵" },

//         { left: "65%", dur: "9s",   delay: "1.8s", emoji: "💰" },
//         { left: "70%", dur: "7.5s", delay: "0.4s", emoji: "🤑" },
//         { left: "76%", dur: "6s",   delay: "1.3s", emoji: "👍" },
//         { left: "82%", dur: "8s",   delay: "0s",   emoji: "💵" },
//         { left: "88%", dur: "7s",   delay: "0.6s", emoji: "💰" },
//         { left: "92%", dur: "6.5s", delay: "1.1s", emoji: "🤑" },
//         { left: "90%", dur: "7s",   delay: "1s", emoji: "💰" },
//         { left: "95%", dur: "6.5s", delay: "1.5s", emoji: "👍" },
//       ].map((item, i) => (
//         <span
//           key={i}
//           className="thumb-float md:flex hidden"
//           style={{
//             left: item.left,
//             "--size": "26px",
//             "--dur": item.dur,
//             "--delay": item.delay,
//             "--rot": `${i % 2 === 0 ? "-" : ""}${6 + (i % 5) * 3}deg`,
//           }}
//         >
//           {item.emoji}
//         </span>
//       ))}
//       {/* Global CSS (tambahkan animasi galaxy) */}
//       <style>{`
//        @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         @keyframes waveLeft {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes waveRight {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(-10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes wavePulse {
//           0% { 
//             transform: scale(1); 
//             opacity: 0.6;
//           }
//           50% { 
//             transform: scale(1.2); 
//             opacity: 1;
//           }
//           100% { 
//             transform: scale(0.9); 
//             opacity: 0.7;
//           }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         {/* Tambahkan di dalam <style> yang sudah ada, setelah animasi lainnya */}
//         @keyframes floatUpHero {
//           0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//           10%  { opacity: 0.7; }
//           85%  { opacity: 0.5; }
//           100% { transform: translateY(-44vh) scale(1.1) rotate(calc(var(--rot) + 15deg)); opacity: 0; }
//         }
          
//         .thumb-float {
//           position: absolute;
//           bottom: -30px;
//           animation: floatUpHero var(--dur) ease-in infinite;
//           animation-delay: var(--delay);
//           pointer-events: none;
//           user-select: none;
//           z-index: 2;
//           font-size: var(--size);
//         }
//       `}</style>
//     </section>
//   );
// }

// const MARQUEE_ITEMS = [
//   { name: "BudiSantoso",    amount: "150.000" },
//   { name: "RizkyGamer",     amount: "50.000"  },
//   { name: "SultanStream",   amount: "500.000" },
//   { name: "AnonymDonatur",  amount: "25.000"  },
//   { name: "FansSetia",    amount: "100.000" },
//   { name: "DeniSetiawan",    amount: "250.000" },
//   { name: "StreamerBro",    amount: "75.000"  },
//   { name: "BudiGamer11",     amount: "1.000.000" },
// ];

// function Marquee({ C }) {
//   const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
//   return (
//     <div style={{ overflow: "hidden", borderBottom: `1px solid ${C.line}`, background: C.bg2, transition: "background 0.4s, border-color 0.4s" }}>
//       <div style={{ display: "flex", animation: "marquee 28s linear infinite", width: "max-content" }}>
//         {items.map((item, i) => (
//           <div key={i} style={{
//             padding: "14px 32px", borderRight: `1px solid ${C.line}`,
//             fontFamily: "'Space Mono',monospace", fontSize: 11,
//             letterSpacing: "0.06em", textTransform: "uppercase", color: C.muted,
//             display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
//             transition: "color 0.4s, border-color 0.4s",
//           }}>
//             <span style={{ width: 4, height: 4, borderRadius: "0%", background: C.lime, display: "inline-block", flexShrink: 0, transition: "background 0.4s" }} />
//             <span style={{ color: C.text, fontWeight: 700 }}>{item.name}</span>
//             <span>mengirim</span>
//             <span style={{ color: C.lime, fontWeight: 700 }}>Rp.{item.amount}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// const PLATFORMS = [
//   { name: "Saweria",    feeDonate: 5.0,  feeWd: 5000,  feeWdLabel: "Rp 5.000", feeMaintenance: "Rp. 10.000",  winner: true },
//   { name: "TapTipTup", feeDonate: 3.5,  feeWd: 4000,  feeWdLabel: "Rp 4.000" },
//   { name: "Sociabuzz",  feeDonate: 5.0,  feeWd: 4500,  feeWdLabel: "Rp 4.500", winner: true },
//   // { name: "TipTap",  feeDonate: 3.0,  feeWd: 6.500,  feeWdLabel: "Rp 6.500" },
// ];

// function OverlayCustom({ C }) {
//   const ITEMS = [
//     { title: "Kustom Tema & Warna", desc: "Pilih 4 tema berbeda. Ubah warna, font, dan animasi sesuai brand stream-mu" },
//     { title: "Suara per Nominal", desc: "Sultan dapat sound kenceng! 16+ preset audio, atur sendiri tiap tier Dukungan" },
//     { title: "Posisi & Ukuran Bebas", desc: "Drag & drop posisi alert, goal bar, dan leaderboard langsung dari dashboard" },
//   ];

//   const TAGS = ["OBS Studio", "Streamlabs OBS", "YouTube Live", "TikTok Live", "Twitch", "Facebook Gaming", "Instagram Live"];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[55px] !py-[64px] !pt-[35px] flex-col justify-center items-center"
//     >
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>

//       <div className="relative w-[90vw] md:w-[83vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-4">
//           <Kicker C={C}>Desain & Akses</Kicker>

//           {/* Judul dengan badge "able" */}
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             lineHeight: 1.05, letterSpacing: "0.01em", color: "white",
//             marginBottom: 16, display: 'flex'
//           }}>
//             KESUKAAN SI<div className="w-4 md:flex hidden"></div>PALING{" "}
//             <span 
//             className="!ml-2 md:!ml-3.5"
//             style={{
//               display: "inline-block",
//               borderRadius: 8,
//             }}>
//               FLEX
//             </span>
//             <span style={{ color: "azure" }}>IBEL</span>
//           </h2>
//         </Reveal>

//         {/* ── CARDS ── */}
//         <StaggerGroup
//           className="grid rounded-xl gap-7 grid-cols-1 md:grid-cols-3 w-full"
//           style={{
//             border: "1px solid rgba(255,255,255,0.08)",
//             alignItems: "start",   // ← TAMBAHKAN INI
//           }}
// >
//           {ITEMS.map((item, i) => {
//             const isLast = i === PLATFORMS.length - 1;
//             return (
//               <StaggerItem
//                 className={'md:!!py-[36px] border border-[azure] md:!px-[28px] !py-[36px] !px-4'}
//                 key={item.num}
//                 style={{
//                   // padding: "36px 28px",
//                   // borderRight: i < ITEMS.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
//                   background: "#0d2b45",
//                   position: "relative",
//                   borderRadius: 14,
//                   // borderRight: !isLast ? `1px solid ${C.line}` : "none",
//                   transition: "background 0.2s",
//                 }}
//               >
//                 <div style={{
//                   fontFamily: "'Bebas Neue', sans-serif",
//                   fontSize: 26, lineHeight: 1.1,
//                   color: "white",
//                   marginBottom: 30,
//                   marginTop: 4
//                 }}>
//                   {item.title}
//                 </div>

//                 <div style={{
//                   height: 1,
//                   background: "azure",
//                   marginBottom: 14,
//                 }} />

//                 <div style={{
//                   fontFamily: "'Space Grotesk', sans-serif",
//                   fontSize: 13.5, lineHeight: 1.65,
//                   color: "white", paddingTop: 2
//                 }}>
//                   {item.desc}
//                 </div>
//               </StaggerItem>
//             )}
//           )}
//         </StaggerGroup>

//         {/* ── TAGS ── */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28, justifyContent: "center" }}>
//           {TAGS.map((t) => (
//             <span key={t} style={{
//               fontFamily: "'Space Mono', monospace", fontSize: 10,
//               letterSpacing: "0.06em", textTransform: "uppercase",
//               padding: "6px 14px",
//               border: "1px solid rgba(173,216,230,0.7)",
//               color: "rgba(173,216,230,1)", borderRadius: 8,
//             }}>
//               {t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// function NominalSection({ C }) {
//   const ITEMS_GIFT = [
//     { emoji: "💎", name: "Diamond",    price: "10.000"  },
//     { emoji: "🍣", name: "Sushi",      price: "5.000"   },
//     { emoji: "🪷", name: "Kembang",    price: "2.000"   },
//     { emoji: "🚀", name: "Roket",      price: "25.000"  },
//     { emoji: "👑", name: "Mahkota",    price: "50.000"  },
//     { emoji: "🎮", name: "Controller", price: "7.500"   },
//     { emoji: "🔥", name: "Fire",       price: "1.000"   },
//     { emoji: "🏆", name: "Trophy",     price: "100.000" },
//   ];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[50px] !py-[20px] !pt-[0px] flex-col justify-center items-center"
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>
      
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="nominal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#nominal-grid)" />
//         </svg>
//       </div>

//       <div className="relative w-[90vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-12">
//           <Kicker C={C}>Cara Kirim Dukungan</Kicker>
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             display: 'flex',
//             lineHeight: 1.05, color: "white", letterSpacing: "0.01em", marginBottom: 16,
//           }}>
//             NOMINAL BISA{" "}
//             <span style={{ color: "azure" }} className="md:flex hidden !mx-3">KIRIM</span>{" "}
//             <span style={{ color: "white" }} className="md:inline"><span className="md:hidden inline">,</span> ITEM <span className="md:inline hidden">JUGA</span> BISA</span>
//           </h2>
//           <p className="!mb-12" style={{
//             fontFamily: "'Space Grotesk', sans-serif",
//             fontSize: "clamp(13px, 1.4vw, 15px)",
//             color: "white", maxWidth: '90vw', lineHeight: 1.7,
//           }}>
//             Kirim nominal <strong style={{ color: "cyan" }}>Rp 10.000</strong> atau <strong style={{ color: "cyan" }}>Rp 150.000</strong>,
//             atau kirim item <strong style={{ color: "cyan" }}>💎 Diamond ×10</strong>, <strong style={{ color: "cyan" }}>🍣 Sushi ×3</strong>, <strong style={{ color: "cyan" }}>🪷 Kembang ×5</strong>
//           </p>
//         </Reveal>

//         {/* ── DUA KOLOM UTAMA ── */}
//         <StaggerGroup className="flex flex-col md:flex-row gap-6 items-stretch mb-10">

//           {/* KIRI — Mode Nominal */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//               className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[14px]"
//               style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>💸</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE NOMINAL</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "white", letterSpacing: "0.06em" }} className="md:flex hidden">KETIK BERAPA SAJA</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">
//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     RizkyGamer99 🎮
//                   </div>
//                 </div>

//                 {/* Input nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NOMINAL — KETIK BEBAS</div>
//                   <div style={{
//                     background: "azure", borderRadius: 8, padding: "12px 16px",
//                     border: '1px solid #0d2b45',
//                     display: "flex", justifyContent: "space-between", alignItems: "center",
//                   }}>
//                     <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "black", lineHeight: 1, position: 'relative', top: 2 }}>Rp 1.275.000</span>
//                   </div>
//                 </div>

//                 {/* Quick pick nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>ATAU PILIH CEPAT</div>
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
//                     {["Rp 1rb", "Rp 5rb", "Rp 10rb", "Rp 25rb", "Rp 50rb", "Rp 100rb"].map((v, i) => (
//                       <div key={v} style={{
//                         padding: "6px 12px", borderRadius: 6,
//                         background: i === 4 ? "#99FFFF" : "#f1f5f9",
//                         border: "1px solid #0d2b45",
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Pesan */}
//                 <div style={{ marginBottom: 20 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>PESAN</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, 
//                     height: '190.5px',
//                     padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: "#000",
//                   }}>
//                     "GG bang, mainnya mantap! 🔥"
//                   </div>
//                 </div>
//               </div>
              
//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Bayar via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>

//           {/* KANAN — Mode Item */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//             className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[20px]"
//             style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>🎁</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE ITEM / GIFT</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em" }} className="md:flex hidden">PILIH ITEM, TENTUKAN JUMLAH</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">

//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     SultanStream 👑
//                   </div>
//                 </div>

//                 {/* Grid item */}
//                 <div style={{ marginBottom: 14 }}>
//                   {/* <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>PILIH ITEM</div> */}
//                   <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
//                     {ITEMS_GIFT.map((item, i) => (
//                       <div
//                         key={item.name}
//                         className={`${(item.name === "Controller" || item.name === "Fire") ? "hidden md:block" : ""} !pt-[4px] !pb-[10px] md:!py-[10px] md!px-[6px]`}
//                         style={{
//                           borderRadius: 8,
//                           background: i === 0 ? "#99FFFF" : "#f8fafc",
//                           border: i === 0 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                           textAlign: "center", cursor: "pointer",
//                         }}>
//                         <div style={{ fontSize: 22, marginBottom: 4 }}>{item.emoji}</div>
//                         <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 10, fontWeight: 700, color: "#000", marginBottom: 2 }}>{item.name}</div>
//                         <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000" }}>{item.price}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Jumlah item */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>JUMLAH</div>
//                   <div style={{ display: "flex", gap: 6 }}>
//                     {["×1", "×3", "×5", "×10", "×20"].map((v, i) => (
//                       <div key={v} style={{
//                         flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 6,
//                         background: i === 2 ? "#99FFFF" : "#f1f5f9",
//                         border: i === 2 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                         fontFamily: "'Bebas Neue',sans-serif", fontSize: 16,
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Total */}
//                 <div style={{
//                   background: "#f0fffe", border: "1px solid #0d2b45",
//                   borderRadius: 8, padding: "21.5px 16px", marginBottom: 16,
//                   display: "flex", justifyContent: "space-between", alignItems: "center",
//                 }}>
//                   <div>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>TOTAL DIKIRIM</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>💎 Diamond ×5</div>
//                   </div>
//                   <div style={{ textAlign: "right" }}>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>NILAI</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>Rp 50.000</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Kirim Item via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>
//         </StaggerGroup>

//         {/* CTA */}
//         <div className="flex justify-center !mt-12">
//           <BtnMain href={`${window.location}/donate/taptiptup`} C={C}>Coba Kirim Dukungan Sekarang</BtnMain>
//         </div>
//       </div>
//     </section>
//   );
// }

// function FeeComparison({ C }) {
//   const maxFee = Math.max(...PLATFORMS.map(p => p.fee));

//   return (
//     <section id="biaya" className="md:!pt-[40px] !pt-[10px] md:!px-0 md:!pb-[60px] flex flex-col bg-blue-900 justify-center items-center relative overflow-hidden"
//       style={{ 
//         transition: "border-color 0.4s",
//         '@media (maxWidth: 768px)': {          
//           padding: '10px 0px 30px 0px'
//         }
//       }}>

//       <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       {/* ===== GALAXY / BLACKHOLE EFFECT ===== */}
//       <div className="pointer-events-none select-none absolute inset-0" style={{ zIndex: 0 }}>
//         {/* Bintang-bintang */}
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 80 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.5 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.1}
//             />
//           ))}
//         </svg>

//         {/* Aurora galaxy di sudut */}
//         <div style={{
//           position: "absolute", top: "-20%", left: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 15s ease-in-out infinite alternate",
//         }} />
//         <div style={{
//           position: "absolute", top: "-20%", right: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 18s ease-in-out infinite alternate-reverse",
//         }} />
//       </div>

//       <style>{`
//         @keyframes blackhole-pulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
//           50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.85; }
//         }
//         @keyframes disk-spin {
//           from { transform: translate(-50%, -50%) rotateX(70deg) rotate(0deg); }
//           to   { transform: translate(-50%, -50%) rotateX(70deg) rotate(360deg); }
//         }
//         @keyframes aurora-drift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(5%, 8%) scale(1.1); }
//         }
//         @keyframes star-twinkle {
//           0%, 100% { opacity: 0.7; }
//           50% { opacity: 0.2; }
//         }
//       `}</style>

//       {/* Header */}
//       <Reveal className="select-none text-center flex flex-col justify-center items-center !py-11 !md:py-20 !px-5 transition-colors duration-400 relative z-[2]">
//         <Kicker C={C}>Transparansi Biaya</Kicker>
        
//         <BigTitle C={C}>POTONGAN TERKECIL DI{" "}
//           <span style={{ color: C.lime }}>KELASNYA</span>
//         </BigTitle>
//       </Reveal>

//       {/* Grid perbandingan */}
//       <StaggerGroup className="select-none h-max w-[90vw] relative grid gap-5 grid-cols-1 md:grid-cols-3"
//         style={{ zIndex: 40, borderRadius: 10, }}
//         >
//           {PLATFORMS.map((p, i) => {
//             const barWidth = Math.round((p.feeDonate / maxFee) * 100);
//             const isLast = i === PLATFORMS.length - 1;
//             const isMobile = window.innerWidth < 768;

//             return (
//               <StaggerItem key={p.name}
//                 className={'md:!py-[24px] md:!px-[24px] !py-[24px] !px-4'}
//                 style={{
//                   position: 'relative',
//                   overflow: 'hidden',   // ← wajib agar pita terpotong rapi
//                   // padding: "24px 24px",
//                   borderRadius: 10,
//                   borderBottom: isMobile ? `1px solid ${C.line}` : "none",
//                   background: "azure",
//                   border: '1px solid #ffffff80',
//                   transition: "all 0.4s",
//                 }}>

//                 {/* Ribbon hanya di kartu ke-2 */}
//                 {i === 1 && (
//                   <div 
//                   className="bg-cyan-500"
//                   style={{
//                     position: 'absolute',
//                     top: 10,
//                     right: -24,
//                     width: 90,
//                     // background: '#0d2b45',
//                     color: '#fff',
//                     textAlign: 'center',
//                     fontFamily: "'Space Mono', monospace",
//                     fontSize: 9,
//                     fontWeight: 500,
//                     letterSpacing: '0.08em',
//                     padding: '7.5px 0 5px 0',
//                     transform: 'rotate(45deg)',
//                     textTransform: 'uppercase',
//                     zIndex: 10,
//                   }}>
//                     terkecil
//                   </div>
//                 )}
//                 <div style={{ fontSize: 24, fontWeight: 700, color: "#000000", marginBottom: 28, marginTop: 6, fontFamily: "'Space Grotesk',sans-serif" }}>
//                   {p.name}
//                 </div>

//                 {/* Progress bar */}
//                 <div style={{ height: 1, background: C.line2, borderRadius: 2, marginBottom: 16, marginTop: 14 }}>
//                 </div>

//                 {/* Fee donate */}
//                <div style={{ marginBottom: 12 }}>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, lineHeight: 1, color: "#000000" }}>
//                   {p.feeDonate.toFixed(1)}% + {p.feeWdLabel || '—'}{p.name === 'Saweria' ? ` + ${p.feeMaintenance || ''}` : ''}
//                 </div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: "black", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 10 }}>
//                   {p.name === 'TapTipTup' ? 'Per Dukungan + WD semua metode' : p.name === 'Saweria' ? 'Per Dukungan + WD Bank + Pemeliharaan' : 'Per Dukungan + WD Bank'}
//                 </div>
//               </div>
//               </StaggerItem>
//             );
//           })}
//       </StaggerGroup>
//     </section>
//   );
// }

// function Footer({ C }) {
//   return (
//     <footer className="select-none text-center flex justify-center items-center" style={{ background: C.bg2, display: "grid", gridTemplateColumns: "1fr", transition: "border-color 0.4s" }}>
//       <div className="select-none w-full text-center mx-auto flex flex-col justify-between items-center" style={{ padding: "20px 32px", borderRight: `1px solid ${C.line}`, transition: "border-color 0.4s" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 15, marginTop: 6, marginBottom: 12, color: C.text, transition: "color 0.4s" }}>
//           TapTipTup
//         </div>
//         <div className="md:flex items-center gap-1">
//           <span style={{ fontSize: 11, color: C.muted, transition: "color 0.4s" }}>
//             Platform Dukungan streaming terbaik untuk konten kreator Indonesia.
//           </span>
//           <a href="/privacy-policy" style={{ fontSize: 11, color: '#38bdf8', transition: "color 0.4s", whiteSpace: "nowrap" }}>
//             Kebijakan privasi
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* ─────────────────────────────────────────
//    GLOBAL STYLES
// ───────────────────────────────────────── */
// function buildGlobalStyles(C) {
//   return `
//   @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;1,400&display=swap');
//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//   html { scroll-behavior: smooth; }
//   body { -webkit-font-smoothing: antialiased; overflow-x: hidden; }

//   @keyframes blink {
//     0%, 100% { opacity: 1; }
//     50% { opacity: 0.3; }
//   }
//   @keyframes marquee {
//     from { transform: translateX(0); }
//     to   { transform: translateX(-50%); }
//   }

//   .hide-mobile { display: flex !important; }
//   .show-mobile { display: none !important; }

//   .hero-title {
//     width: 100%;
//     max-width: 90vw;
//     margin-left: auto;
//     margin-right: auto;
//   }

//   @media (max-width: 1024px) {
//     .hero-title {
//       font-size: 7rem !important;
//     }
//   }

//   @media (max-width: 768px) {
//     .hide-mobile { display: none !important; }
//     .show-mobile { display: flex !important; }

//     .hero-title {
//       font-size: 3.5rem !important;
//       line-height: 1 !important;
//       padding: 0 20px;
//       gap: 0.1em !important;
//     }
//    .hero-title span {
//       display: inline-block; /* Gunakan inline-block, jangan block murni */
//       width: auto; /* Biarkan lebar mengikuti konten kecuali yang diberi w-full */
//     }
    
//     /* Hanya span yang merupakan anak langsung dan punya class w-full yang mengambil 1 baris */
//     .hero-title > span.w-full {
//       display: block;
//       width: 100%;
//     }
//     .hero-main-grid { grid-template-columns: 1fr !important; }
//     .how-steps-grid,
//     .testimonials-grid,
//     .pricing-grid,
//     .feat-list-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .how-steps-grid > div,
//     .testimonials-grid > div,
//     .pricing-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//     .cta-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .cta-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//   }
// `;
// }


// const SHARE_TEMPLATES = {
//   1: {
//     label: "Alert Dukungan Real-Time",
//     ig: [
//       { platform: "Instagram Caption", text: `🎮 Streamer Indo, dengerin dulu!\n\nTired of potongan Dukungan gede?\nTapTipTup cuma ambil 3.5% — sisanya buat kamu! 💸\n\n✅ Alert OBS real-time\n✅ QRIS + Transfer langsung\n✅ Sound kustom per tier\n✅ Gratis selamanya (plan basic)\n\nCoba sekarang di taptiptup.web.id 🔗\n\n#Streamer #StreamingIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Hei streamer! 👋\n\nDukungan kamu dipotong berapa?\n5%? 10%?\n\nTapTipTup: cuma 3.5% ✨\nAlert langsung di OBS-mu!\n\nLink di bio → taptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Streamer Indonesia, ini buat kalian 🧵\n\nTapTipTup = platform Dukungan lokal dengan potongan TERKECIL. Cuma 3.5%.\n\n✅ Alert OBS real-time\n✅ Sound custom per tier\n✅ QRIS & transfer bank\n✅ Gratis untuk mulai\n\nCoba gratis → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Para streamer, pernah ngerasa rugi kena potongan Dukungan gede?\n\nSaya baru cobain TapTipTup — potongannya cuma 3.5%! Setup OBS-nya juga gampang, kurang dari 5 menit udah live.\n\nCoba gratis di taptiptup.web.id 🚀` }
//     ]
//   },
//   2: {
//     label: "Dashboard & Fitur Lengkap",
//     ig: [
//       { platform: "Instagram Caption", text: `Level up stream kamu dengan TapTipTup! 🚀\n\nBukan cuma terima Dukungan —\nDashboard lengkap buat manage semuanya:\n📊 Riwayat Dukungan real-time\n🏆 Leaderboard top donor\n🎯 Milestone & goal tracker\n🗳️ Poll langsung dari penonton\n\nGratis untuk mulai. Pro mulai 49rb/bulan.\n\ntaptiptup.web.id ✨\n\n#ContentCreator #StreamerIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Dashboard Dukungan streamer terlengkap 📊\n\n→ Real-time analytics\n→ Top donor leaderboard\n→ Poll & subathon timer\n→ Setup OBS < 5 menit\n\nGratis di taptiptup.web.id 🔥` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Nggak nyangka ada platform Dukungan streamer lokal sekeren ini.\n\nTapTipTup punya:\n📊 Dashboard analytics real-time\n🏆 Leaderboard gamifikasi donor\n🎯 Milestone tracker di OBS\n🗳️ Live poll & subathon timer\n🖼️ Media alert dari donor\n\nDan setupnya literally 5 menit.\nGratis untuk mulai → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Sharing pengalaman pakai TapTipTup buat stream:\n\nFitur favoritku? Leaderboard donor langsung muncul di OBS. Penonton jadi kompetitif sendiri, malah bikin Dukungan naik! 😂\n\nPlus ada poll live yang bisa divotin penonton real-time, dan milestone goal yang keliatan progressnya.\n\ntaptiptup.web.id` }
//     ]
//   },
//   3: {
//     label: "Community & Streamer Network",
//     ig: [
//       { platform: "Instagram Caption", text: `Gabung komunitas streamer Indonesia bareng TapTipTup! 👥\n\nBukan cuma Dukungan —\nkamu bisa discover & follow sesama streamer,\nbangun network, dan collab bareng!\n\nMulai gratis, tanpa kartu kredit.\nLink di bio → taptiptup.web.id\n\nTag temen streamer kamu di sini! 👇\n\n#StreamerIndonesia #KomunitasStreamer #TapTipTup` },
//       { platform: "Instagram Story", text: `Streamer Indonesia berkembang bareng! 🤝\n\nTapTipTup punya fitur:\n✅ Temukan sesama streamer\n✅ Bangun network kolaborasi\n✅ Dukungan dengan potongan 3.5% aja\n\nTag temen streamer kamu!\ntaptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Shoutout buat semua streamer Indonesia 🇮🇩\n\nKalian deserve platform Dukungan yang:\n✅ Buatan lokal, paham kebutuhan kita\n✅ Potongan kecil (cuma 3.5%)\n✅ Ada komunitas sesama streamer\n✅ Setup OBS gampang & cepat\n\nTapTipTup hadir buat itu semua.\nGratis untuk mulai → taptiptup.web.id\n\nRT kalau bermanfaat! 🙏` },
//       { platform: "Facebook / Komunitas", text: `Buat semua streamer di grup ini —\n\nKalau kalian cari platform Dukungan yang:\n• Buatan Indonesia (paham ekosistem kita)\n• Potongan paling kecil (3.5%)\n• Ada fitur komunitas streamer\n• Setup simpel dan cepat\n\nTapTipTup jawabannya. Saya udah coba dan rekomendasinya 10/10 untuk streamer lokal.\n\nCoba gratis sekarang di taptiptup.web.id 🙏` }
//     ]
//   },
// };

// // Tambahkan komponen ini di file yang sama, setelah SharePromo dan sebelum export default

// // ─── DATA FAQ ───────────────────────────────────────────────────────────────
// const FAQ_DATA = [
//   {
//     q: "Saweria itu apa? Bedanya sama TapTipTup?",
//     a: "Saweria adalah platform Dukungan lokal yang sudah ada lebih dulu. TapTipTup hadir dengan potongan lebih kecil — hanya 3.5% — dibanding Saweria yang memotong 5%. Fitur kami juga lebih lengkap: Auto-inject OBS, leaderboard, poll live, subathon timer, dan sound tier kustom",
//   },
//   {
//     q: "Apakah saya bisa menggunakan TapTipTup tanpa live streaming?",
//     a: "Tentu bisa! Dukungan masuk ke akun kamu meskipun kamu tidak sedang live. Semua riwayat Dukungan bisa dicek di menu Transaksi kapan saja",
//   },
//   {
//     q: "Platform live streaming apa saja yang bisa diintegrasikan?",
//     a: "TapTipTup terintegrasi dengan semua software broadcasting yang mendukung Browser Source, seperti OBS Studio dan Streamlabs OBS (SLOBS). Bisa dipakai untuk YouTube Live, TikTok Live, Twitch, Facebook Gaming, dan Instagram Live",
//   },
//   {
//     q: "Berapa minimal Dukungan dan minimal penarikan dana?",
//     a: "Minimal Dukungan adalah Rp 1.000. Minimal penarikan dana adalah Rp 20.000. Biaya penarikan hanya Rp 4.000 — lebih murah dari platform lain",
//   },
//   {
//     q: "Berapa lama proses konfirmasi Dukungan sampai bisa dicairkan?",
//     a: "Memakan waktu 2 hari kerja untuk konfirmasi oleh Payment Gateway. Setelah itu saldo bertambah dan siap dicairkan. Contoh: Dukungan masuk 10 Januari jam 12.00 WIB, dana bisa dicairkan 12 Januari jam 12.00 WIB",
//   },
//   {
//     q: "Apakah dana Dukungan yang sudah dikirim bisa ditarik kembali?",
//     a: "Tidak. Dana Dukungan yang sudah dikirimkan tidak dapat ditarik kembali. Pastikan kamu sudah yakin sebelum mengirim Dukungan",
//   },
//   {
//     q: "Biaya apa saja yang dipotong dari Dukungan yang masuk?",
//     a: "Potongan platform TapTipTup hanya 3.5% dari setiap Dukungan. Biaya penarikan semua metode hanya sebesar Rp 4.000 saja. Tidak ada biaya tersembunyi lainnya",
//   },
//   {
//     q: "Bagaimana cara memasang overlay TapTipTup di OBS?",
//     a: "Masuk ke dashboard, salin URL overlay yang tersedia, lalu tambahkan sebagai Browser Source di OBS Studio. Prosesnya tidak lebih dari 5 menit. Tersedia video tutorial lengkap di halaman tutorial kami",
//   },
// ];

// const THEMES2 = [
//   { id: "modern",  label: "Taptip 1" },
//   // { id: "minimal", label: "Taptip 2" },
//   { id: "smooth",  label: "Taptip 3" },
//   { id: "gifCard", label: "Pop Card" },
// ];
 
// const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
// const ANIM_OPTIONS = [
//   { id: "bounce", label: "Bounce" },
//   { id: "slide",  label: "Slide"  },
//   { id: "fade",   label: "Fade"   },
// ];
 
// const PRESETS = [
//   { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
//   { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
//   { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
// ];
 
// const DEMO_DONORS = [
//   { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
//   { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
//   { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
//   { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
// ];
 
// const ANIM_VARIANTS = {
//   bounce: {
//     initial: { scale: 0.5, opacity: 0 },
//     animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
//     exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
//   },
//   slide: {
//     initial: { x: -60, opacity: 0 },
//     animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
//     exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
//   },
//   fade: {
//     initial: { y: -18, opacity: 0 },
//     animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
//     exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
//   },
// };

// const MEDIA_PRESETS = [
//   { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
//   { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
//   { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
//   { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
// ];

// function detectMediaType(url) {
//   if (!url) return 'image';
//   if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
//   if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
//   return 'image';
// }

// function getYouTubeEmbedUrl(url) {
//   const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
//   const id = match ? match[1] : '';
//   return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
// }

//  // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
// function AlertPreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;  // ← tambah ini
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const settings = {
//     theme:           cfg.theme,
//     primaryColor:    cfg.bg,
//     highlightColor:  cfg.hl,
//     textColor:       cfg.tx,
//     customIcon:      cfg.icon,
//     borderColor:     cfg.hl + "40",
//     progressBarColor: cfg.hl,
//     showTimestamp:   false,
//   };

//   const hl = settings.highlightColor;
//   const fg = settings.textColor;
//   const bg = settings.primaryColor;

//   const renderIconPreview = (icon) => {
//     if (!icon) return "❤️";
//     if (icon.startsWith("http") || icon.startsWith("/")) {
//       return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
//     }
//     return icon;
//   };

//   const scanlineStyle = {
//     position: "absolute", inset: 0,
//     backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
//     pointerEvents: "none", zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;
//   const dimBorder   = `1px solid ${hl}40`;

//   // ── MODERN ──────────────────────────────────────────────────────────────────
//   const modernInner = (
//     <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
//       <div style={scanlineStyle} />
//       <div style={{
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         background: hl + "18", borderBottom: pixelBorder,
//         padding: "7px 14px", position: "relative", zIndex: 2,
//       }}>
//         <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
//           {["#ff4444", "#ffaa00", hl].map((c, i) => (
//             <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
//           ))}
//         </div>
//       </div>
//       <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
//           <div style={{ flex: 1, minWidth: 0 }}>
//             <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
//               {donor.name}
//             </div>
//           </div>
//           <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
//             {renderIconPreview(settings.customIcon)}
//           </div>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
//           Rp {donor.amount.toLocaleString("id-ID")}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
//           <div style={{ display: "flex", gap: 3 }}>
//             {Array.from({ length: 8 }).map((_, i) => (
//               <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   const minimalInner = (
//     <div style={{ position: "relative", overflow: "hidden" }}>
//       <div style={scanlineStyle} />
//       <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
//           <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </span>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
//           {donor.name}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   const smoothInner = (
//     <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
//         <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
//         <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
//           {renderIconPreview(settings.customIcon)}
//         </div>
//       </div>
//       <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
//       <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
//         Rp {donor.amount.toLocaleString("id-ID")}
//       </div>
//       {donor.msg && (
//         <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
//       )}
//       <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
//       </div>
//     </div>
//   );

//   // ── GIF CARD ──────────────────────────────────────────────────────────────────
//   const gifCardInner = (
//     <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
//       <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
//         {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
//           <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
//         ) : (
//           <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
//         )}
//       </div>
//       <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
//             {donor.name} mengirim
//           </div>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </div>
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

//   const cardStyle = {
//     backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
//     color: fg,
//     borderRadius: 24,
//     width: "100%",
//     maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//     border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
//   };

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={animKey + "-" + cfg.theme + "-" + cfg.anim}
//         initial={variants.initial}
//         animate={variants.animate}
//         exit={variants.exit}
//         style={cardStyle}
//       >
//         {innerMap[settings.theme] ?? modernInner}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// // ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
// function MediaSharePreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const hl = cfg.hl;
//   const fg = cfg.tx;
//   const bg = cfg.bg;
//   const monospace = "'Inter', 'Courier New', monospace";
//   const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
//   const mType = detectMediaType(mediaUrl);

//   // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const scanlineStyle = {
//     position: 'absolute', inset: 0,
//     backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
//     pointerEvents: 'none', zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;

//   const MediaBlock = () => (
//     <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
//       {mType === 'youtube' ? (
//         <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
//           allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//       ) : (
//         <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//       )}
//     </div>
//   );

//   const wrapperBase = {
//     backgroundColor: bg, color: fg,
//     width: '100%',
//     overflow: 'hidden',
//   };

//   const theme = cfg.theme || 'modern';

//   // ── GIF CARD ──────────────────────────────────────────────────────────────
//   if (theme === 'gifCard') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
//           <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
//             {mType === 'youtube' ? (
//               <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//             ) : (
//               <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             )}
//           </div>
//           <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
//                 {donor.name} mengirim
//               </div>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </div>
//             </div>
//             {donor.msg && (
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   if (theme === 'smooth') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
//           <MediaBlock />
//           <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//             <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
//               <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
//               <span> mengirim </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   if (theme === 'minimal') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//           <div style={scanlineStyle} />
//           <MediaBlock />
//           <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//             <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
//               <span style={{ fontWeight: 500 }}>{donor.name} - </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MODERN (default) ─────────────────────────────────────────────────────────
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div key={animKey + '-media-modern-' + cfg.anim}
//         initial={variants.initial} animate={variants.animate} exit={variants.exit}
//         style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//         <div style={scanlineStyle} />
//         <MediaBlock />
//         <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//           <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
//             <span style={{ fontWeight: 500 }}>{donor.name}</span>
//             <span> mengirim </span>
//             <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
//               Rp {donor.amount.toLocaleString('id-ID')}
//             </span>
//           </div>
//           {donor.msg && (
//             <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
//               {donor.msg}
//             </div>
//           )}
//           <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//             <div style={{ height: '100%', width: '60%', background: hl }} />
//           </div>
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }
 
// function ColorRow({ label, colorKey, value, onChange }) {
//   const handleHex = (e) => {
//     const v = e.target.value;
//     if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
//   };
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//       <div style={{ position: "relative", width: 38, height: 38, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(0,0,0,.15)", flexShrink: 0, background: value }}>
//         <input type="color" value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)}
//           style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
//       </div>
//       <span className="md:w-max 2xl:w-[100px] w-[70px]" style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1e3a5f", textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</span>
//       <input value={value} onChange={handleHex}
//         style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#0d2b45", background: "rgba(0,0,0,.07)", border: "1px solid rgba(0,0,0,.15)", borderRadius: 6, padding: "8px 8px", height: 38, width: "81%", outline: "none" }}
//         maxLength={9} />
//     </div>
//   );
// }
 
// export function OverlayCustomizer({ C }) {
//   const [cfg, setCfg] = useState({
//     theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
//     icon: "❤️", anim: "bounce",
//     mediaUrl: MEDIA_PRESETS[0].url, // ← tambahan untuk Media Share
//   });
//   const isMobile = window.innerWidth < 800;
//   const [animKey, setAnimKey] = useState(0);
//   const [donorLabel, setDonorLabel] = useState(1);
//   const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare" ← tambahan

//   const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
 
//   const fire = () => {
//     setAnimKey(k => k + 1);
//     setDonorLabel(l => (l % DEMO_DONORS.length) + 1);
//   };
 
//   useEffect(() => { fire(); }, []);
 
//   const obsGridStyle = {
//     position: "absolute", inset: 0, pointerEvents: "none",
//     backgroundImage: "linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)",
//     backgroundSize: "40px 40px",
//   };
 
//   const sectionLabel = {
//     fontFamily: "'Space Mono',monospace", fontSize: 12, letterSpacing: ".1em",
//     textTransform: "uppercase", color: "#1e3a5f", marginBottom: 10, display: "block",
//     fontWeight: 700,
//   };
 
//   const ctrlCard = {
//     background: "rgba(255,255,255,0.45)",
//     border: "1px solid rgba(255,255,255,0.7)",
//     borderRadius: 12,
//     padding: "2px 16px",
//     display: "flex",
//     flexDirection: "column",
//     gap: 14,
//   };
 
//   return (
//     <section className="bg-blue-900 relative overflow-hidden md:!pb-[80px] !pb-[56px]" style={{ padding: "64px 0 80px" }}>
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-cust-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-cust-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>
 
//       <div className="md:w-[83vw] w-[90vw]" style={{ position: "relative", zIndex: 10, margin: "0 auto" }}>

//         <Reveal style={{ textAlign: "center", marginBottom: 48 }}>
//           <Kicker C={C}>Kustomisasi Overlay</Kicker>
//           <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,7vw,80px)", lineHeight: 1.05, letterSpacing: "0.01em", color: "white", marginBottom: 14 }}>
//             DESAIN OVERLAY <span style={{ color: "azure" }}>SESUKAMU</span>
//           </h2>
//         </Reveal>

//         {/* Tab switch Alert / Media Share */}
//         <div className="md:flex grid grid-cols-2 gap-3 md:gap-4" style={{ justifyContent: "center", marginBottom: 24 }}>
//           {[
//             { id: "alert", label: "💬 Alert Dukungan" },
//             { id: "mediaShare", label: "🖼️ Media Share" },
//           ].map(m => (
//             <button key={m.id} 
//               className="  text-slate-900 dark:text-white 
//                               -translate-y-[3px] translate-x-[-3px]
//                               [box-shadow:4px_6px_0_#f1f5f9]
//                               dark:[box-shadow:4px_4px_0_#99a3b1]
//                               hover:translate-y-0 hover:translate-x-0
//                               border border-slate-300
//                               hover:[box-shadow:0_0_0_#f1f5f9]
//                               dark:hover:[box-shadow:0_0_0_#94a3b8]
//                               active:translate-y-[2px] active:translate-x-[2px]
//                               active:[box-shadow:none]
//                               active:bg-slate-300 dark:active:bg-slate-800"
//               onClick={() => setPreviewMode(m.id)}
//               style={{
//                 padding: "12px 20px", 
//                 borderRadius: 12,
//                 minWidth: isMobile ? '100%' : 170,
//                 border: previewMode === m.id ? "2px solid azure" : "1.5px solid rgba(255,255,255",
//                 background: previewMode === m.id ? "azure" : "#162556",
//                 color: previewMode === m.id ? "#0d2b45" : "rgba(255,255,255,.7)",
//                 fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                 cursor: "pointer", transition: "all .15s",
//               }}>
//               {m.label}
//             </button>
//           ))}
//         </div>
 
//         <div className="overlay-builder-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
 
//           {/* ── KIRI: Controls ── */}
//           <Reveal x={-40} y={0} delay={0.05} className='md:!p-[16px] !p-[4px] !py-[17px] md:!w-full !w-[90vw]' style={{ background: "azure", borderRadius: 14, display: "flex", flexDirection: "column", gap: 12 }}>
 
//             {/* Tema */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Tema Alert</span>
//               <div className="grid-cols-1 md:grid-cols-3" style={{ display: "grid", gap: 8 }}>
//                 {THEMES2.map(t => (
//                   <button key={t.id} onClick={() => upd("theme", t.id)}
//                     style={{
//                       padding: "10px 8px", borderRadius: 8,
//                       border: cfg.theme === t.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                       background: cfg.theme === t.id ? "#0d2b45" : "rgba(255,255,255,.6)",
//                       color: cfg.theme === t.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {t.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {/* Warna */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Warna Alert</span>
//               <div className="grid md:grid-cols-3 grid-cols-1" style={{ gap: 10, width: "100%" }}>
//                 <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
//                 <ColorRow label="Highlights"  colorKey="hl" value={cfg.hl} onChange={upd} />
//                 <ColorRow label="TextColors"       colorKey="tx" value={cfg.tx} onChange={upd} />
//               </div>
//               <div style={{ height: 1, background: "rgba(0,0,0,.1)", margin: "4px 0" }} />
//               <span style={{ ...sectionLabel, marginBottom: 8 }}>Preset Warna</span>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                 {PRESETS.map(p => (
//                   <button key={p.label} onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}
//                     style={{
//                       padding: "8px 6px", borderRadius: 8,
//                       border: `1.5px solid ${p.hl}80`,
//                       background: p.bg, color: p.hl,
//                       fontFamily: "'Space Mono',monospace", fontSize: 9,
//                       letterSpacing: ".05em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {p.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {previewMode === "alert" ? (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Icon Alert</span>
//                 <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
//                   {ICONS.map(ic => (
//                     <button key={ic} onClick={() => upd("icon", ic)}
//                       style={{
//                         padding: "8px 4px", borderRadius: 8, fontSize: 18, textAlign: "center",
//                         border: cfg.icon === ic ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                         background: cfg.icon === ic ? "#0d2b45" : "rgba(255,255,255,.5)",
//                         cursor: "pointer", transition: "all .15s",
//                       }}>
//                       {ic}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Pilih Media</span>
//                 <div className="md:!grid-cols-4 !grid-cols-2" style={{ display: "grid", gap: 8 }}>
//                   {MEDIA_PRESETS.map(m => (
//                     <button key={m.url} onClick={() => upd("mediaUrl", m.url)}
//                       className="h-[96px] w-full"
//                       style={{
//                         borderRadius: 10, overflow: "hidden", position: "relative",
//                         border: cfg.mediaUrl === m.url ? "2.5px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                         cursor: "pointer", padding: 0, background: "#000", aspectRatio: "1/1",
//                       }}>
//                       {m.type === "youtube" ? (
//                         <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", fontSize: 22 }}>▶️</div>
//                       ) : (
//                         <img src={m.url} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
//                       )}
//                       <span style={{
//                         position: "absolute", bottom: 0, left: 0, right: 0,
//                         background: "rgba(0,0,0,.6)", color: "#fff",
//                         fontSize: 9, fontFamily: "'Space Mono',monospace",
//                         textAlign: "center", padding: "3px 0",
//                       }}>
//                         {m.label}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
 
//             {/* Animasi */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Animasi Masuk</span>
//               <div style={{ display: "flex", gap: 8 }}>
//                 {ANIM_OPTIONS.map(a => (
//                   <button key={a.id} onClick={() => upd("anim", a.id)}
//                     style={{
//                       flex: 1, padding: "9px 8px", borderRadius: 8,
//                       border: cfg.anim === a.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                       background: cfg.anim === a.id ? "#0d2b45" : "rgba(255,255,255,.5)",
//                       color: cfg.anim === a.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Mono',monospace", fontSize: 10,
//                       letterSpacing: ".06em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s", fontWeight: 700,
//                     }}>
//                     {a.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
 
//           {/* ── KANAN: Preview OBS ── */}
//           <Reveal x={40} y={0} delay={0.15} className="h-full md:!bg-[rgba(0,0,0,.25)] !bg-transparent" style={{ borderRadius: 14, overflow: "hidden", position: "sticky", top: 100 }}>
//             <div className="md:!bg-[azure] !bg-transparent" style={{ 
//               position: "relative", 
//               height: '100%', 
//               display: "flex", 
//               alignItems: "center", 
//               justifyContent: "center", 
//               overflow: "hidden" 
//             }}>
//               <div className="md:flex hidden" style={obsGridStyle} />
//               <div style={{ 
//                 position: "relative", 
//                 zIndex: 10, 
//                 width: "100%",      // ← tambah ini
//                 maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//               }}>
//                 {previewMode === "alert"
//                   ? <AlertPreview cfg={cfg} animKey={animKey} />
//                   : <MediaSharePreview cfg={cfg} animKey={animKey} />}
//               </div>
//             </div>
//           </Reveal>
//         </div>
 
//         {/* CTA */}
//         <div style={{ textAlign: "center", marginTop: 48 }}>
//           <a href="/register"
//             className="
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:translate-y-0 hover:translate-x-0
//             border border-slate-300
//             bg-[#162556]
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//             rounded-xl hover:bg-blue-800 active:scale-[0.98] text-[azure] select-none"
//             style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", padding: "16px 46px", border: "1px solid azure", cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "all .2s" }}>
//             Mulai Kustomisasi Gratis
//           </a>
//         </div>
//       </div>
 
//       <style>{`
//         @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
//         @media (max-width: 768px) { .overlay-builder-grid { grid-template-columns: 1fr !important; } }
//       `}</style>
//     </section>
//   );
// }
 
// /* ─────────────────────────────────────────
//    ROOT
// ───────────────────────────────────────── */
// export default function TapTipTup() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [trigger, setTrigger] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   // Inisialisasi dari localStorage atau preferensi sistem
//   const [isDark, setIsDark] = useState(() => {
//     try {
//       const saved = localStorage.getItem("taptiptup-theme");
//       if (saved !== null) return saved === "dark";
//     } catch {}
//     return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
//   });

//   const C = isDark ? THEMES.dark : THEMES.light;

//   // Modal Intro Logic
//   useEffect(() => {
//     setShowModal(true);
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setTrigger(true);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const closeModal = () => {
//     setShowModal(false);
//     localStorage.setItem("hasSeenIntro", "true");
//   };

//   function handleToggleTheme() {
//     setIsDark(prev => {
//       const next = !prev;
//       try { localStorage.setItem("taptiptup-theme", next ? "dark" : "light"); } catch {}
//       return next;
//     });
//   }

//   return (
//     <div
//       className="select-none overflow-hidden w-[100vw]"
//       style={{
//         minHeight: "100vh",
//         background: 'white',
//         color: C.text,
//         fontFamily: "'Space Grotesk', sans-serif",
//         overflowX: "hidden",
//         transition: "background 0.4s, color 0.4s",
//       }}
//     >
//       <style>{buildGlobalStyles(C)}</style>
//       <div className="md:flex hidden">
//         <Marquee C={C} />
//       </div>
//       <Hero C={C} isDark={isDark} />
//       <FeeComparison C={C} /> 
//       <OverlayCustomizer C={C} /> 
//       <NominalSection C={C} />
//       <OverlayCustom C={C} />
      
//       <section className="w-screen md:!min-h-[70vh] !pb-20 !pt-0 md:!pt-14 flex flex-col justify-center items-center bg-blue-900 !px-[20px] gap-6 relative overflow-hidden">

//         {/* Galaxy Stars Decoration (Mobile only) */}
//         <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//             {Array.from({ length: 60 }).map((_, i) => (
//               <circle
//                 key={i}
//                 cx={`${Math.random() * 100}%`}
//                 cy={`${Math.random() * 100}%`}
//                 r={Math.random() * 1.4 + 0.3}
//                 fill="white"
//                 opacity={Math.random() * 0.6 + 0.15}
//                 style={{
//                   animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                   animationDelay: `${Math.random() * 3}s`,
//                 }}
//               />
//             ))}
//           </svg>

//           {/* Aurora blob kecil untuk mobile */}
//           <div
//             className="aurora-blob"
//             style={{
//               top: "-15%",
//               left: "-20%",
//               width: "70vw",
//               height: "70vw",
//               background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//               animationDuration: "16s",
//             }}
//           />
//           <div
//             className="aurora-blob"
//             style={{
//               bottom: "-10%",
//               right: "-25%",
//               width: "65vw",
//               height: "65vw",
//               background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//               animationDuration: "22s",
//               animationDelay: "-4s",
//             }}
//           />
//         </div>

//         <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//             <defs>
//               <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//                 <path
//                   d="M 40 0 L 0 0 0 40"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.4)"
//                   strokeWidth="0.5"
//                 />
//               </pattern>
//             </defs>
//             <rect width="100%" height="100%" fill="url(#crossgrid)" />
//           </svg>
//         </div>
//         {/* Animasi love TikTok */}
//         <style>{`
//           @keyframes floatUp {
//             0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//             10%  { opacity: 1; }
//             80%  { opacity: 0.8; }
//             100% { transform: translateY(-130vh) scale(1.2) rotate(calc(var(--rot) + 20deg)); opacity: 0; }
//           }
//           .love-float {
//             position: absolute;
//             bottom: -40px;
//             animation: floatUp var(--dur) ease-in infinite;
//             animation-delay: var(--delay);
//             pointer-events: none;
//             user-select: none;
//             z-index: 1;
//             font-size: var(--size);
//             filter: drop-shadow(0 0 4px rgba(255,100,150,0.6));
//           }
//         `}</style>

//         {[
//           { left: "3.5%",  size: "30px", dur: "4.2s", delay: "0s",    rot: "-12deg", emoji: "❤️" },
//           { left: "8%",  size: "30px", dur: "5.1s", delay: "0.8s",  rot: "8deg",   emoji: "🔁" },
//           { left: "14%", size: "30px", dur: "3.8s", delay: "1.5s",  rot: "-5deg",  emoji: "❤️" },
//           { left: "20%", size: "30px", dur: "6.0s", delay: "0.3s",  rot: "15deg",  emoji: "🔁" },
//           { left: "27%", size: "30px", dur: "4.5s", delay: "2.1s",  rot: "-20deg", emoji: "❤️" },
//           { left: "33.5%", size: "30px", dur: "5.5s", delay: "1.0s",  rot: "6deg",   emoji: "🔁" },
//           { left: "40%", size: "30px", dur: "4.8s", delay: "0.5s",  rot: "-10deg", emoji: "❤️" },
//           { left: "47%", size: "30px", dur: "3.6s", delay: "1.8s",  rot: "18deg",  emoji: "🔁" },
//           { left: "54%", size: "30px", dur: "5.2s", delay: "0.2s",  rot: "-8deg",  emoji: "❤️" },
//           { left: "61%", size: "30px", dur: "4.0s", delay: "2.5s",  rot: "12deg",  emoji: "🔁" },
//           { left: "68%", size: "30px", dur: "5.8s", delay: "0.9s",  rot: "-15deg", emoji: "❤️" },
//           { left: "74%", size: "30px", dur: "3.9s", delay: "1.3s",  rot: "5deg",   emoji: "🔁" },
//           { left: "80%", size: "30px", dur: "6.2s", delay: "0.6s",  rot: "-18deg", emoji: "❤️" },
//           { left: "86%", size: "30px", dur: "4.3s", delay: "2.0s",  rot: "10deg",  emoji: "🔁" },
//           { left: "91%", size: "30px", dur: "5.0s", delay: "0.4s",  rot: "-6deg",  emoji: "❤️" },
//           { left: "96%", size: "30px", dur: "4.7s", delay: "1.6s",  rot: "14deg",  emoji: "🔁" },
//           { left: "5%",  size: "30px", dur: "5.3s", delay: "3.0s",  rot: "9deg",   emoji: "❤️" },
//           { left: "11%", size: "30px", dur: "4.1s", delay: "3.5s",  rot: "-11deg", emoji: "🔁" },
//           { left: "24%", size: "30px", dur: "6.4s", delay: "2.8s",  rot: "16deg",  emoji: "❤️" },
//           { left: "37%", size: "30px", dur: "3.7s", delay: "3.2s",  rot: "-7deg",  emoji: "🔁" },
//           { left: "50%", size: "30px", dur: "5.6s", delay: "2.4s",  rot: "20deg",  emoji: "❤️" },
//           { left: "63.5%", size: "30px", dur: "4.4s", delay: "3.8s",  rot: "-14deg", emoji: "🔁" },
//           { left: "76%", size: "30px", dur: "5.9s", delay: "1.1s",  rot: "7deg",   emoji: "❤️" },
//           { left: "89%", size: "30px", dur: "4.6s", delay: "2.7s",  rot: "-9deg",  emoji: "🔁" },
//         ].map((item, i) => (
//           <span
//             key={i}
//             className="love-float"
//             style={{
//               left: item.left,
//               "--size": item.size,
//               "--dur": item.dur,
//               "--delay": item.delay,
//               "--rot": item.rot,
//             }}
//           >
//             {item.emoji}
//           </span>
//         ))}
//         {/* Judul */}
//         <Reveal className="text-center" style={{ zIndex: 2 }}>
//           <Kicker C={C}>Setup Cepat</Kicker>
//           <BigTitle C={C}>
//             LIVE BARENG{" "}
//             <span style={{ color: C.lime }}>TAPTIPTUP</span>
//           </BigTitle>
//         </Reveal>

//         <Reveal delay={0.15} y={60} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
//           <video className="!w-[90vw] rounded-xl md:!w-[80vw] h-[100%] !border !p-4 !border-white" src="/live2.mp4" autoPlay muted loop playsInline />
//         </Reveal>
//       </section>

//       <SuggestionForm C={C} />

//       {/* ===== FOOTER ===== */}
//      <footer className="text-center flex justify-center gap-8 items-center w-full px-0 !pt-[20px] !pb-[0px] md:!pt-[90px] md:!pb-[60px]" 
//         style={{
//           background: "#0a0f1e",
//           borderTop: `1px solid rgba(255,255,255,0.08)`,
//         }}>

//         <div className="w-full md:max-w-max md:!pb-[0px] !pb-5.5 text-center flex  justify-center items-center">
//           {/* Kolom 1 — Brand */}
//           <div className="w-full flex items-center justify-center md:pt-0 !pt-[1.5px] md:justify-between mx-auto text-center text-[11px] md:text-[12px]">
//             <div 
//             style={{
//               fontFamily: "'Space Mono', sans-serif",
//               color: "white",
//             }}>
//               SIARAN LANGSUNG PAKAI TAPTIPTUP
//             </div>
//           </div>
//         </div>
       
//         {/* Bottom bar */}
//         <div className="md:flex hidden" style={{
//           justifyContent: "space-center", alignItems: "center"
//         }}>
//           <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.06em" }}>
//             2026 taptiptup.web.id — All Rights Reserved
//           </span>
//         </div>
        
//         <a href="/privacy-policy" className="md:block hidden" style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.1em", textDecoration: "none" }}>
//           KEBIJAKAN PRIVASI TAPTIPTUP
//         </a>

//       </footer>
//     </div>
//   );
// }




// import { useState, useEffect, useRef, useCallback } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
// import SuggestionForm from "../components/FormSuggestion";
// /* ─────────────────────────────────────────
//    DATA
// ───────────────────────────────────────── */

// /* ─────────────────────────────────────────
//    SCROLL REVEAL HELPERS
// ───────────────────────────────────────── */
// function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.7, style, className }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y, x }}
//       whileInView={{ opacity: 1, y: 0, x: 0 }}
//       viewport={{ once, amount }}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       style={style}
//     >
//       {children}
//     </motion.div>
//   );
// }

// const staggerContainer = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
// };
// const staggerItemVariant = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
// };

// function StaggerGroup({ children, className, style, once = true, amount = 0.15 }) {
//   return (
//     <motion.div
//       className={className}
//       style={style}
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once, amount }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function StaggerItem({ children, className, style, onClick, ...rest }) {
//   return (
//     <motion.div className={className} style={style} variants={staggerItemVariant}
//      onClick={onClick}
//       {...rest}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ─────────────────────────────────────────
//    THEME TOKENS
// ───────────────────────────────────────── */
// const THEMES = {
//   dark: {
//     bg:    "#0a0b10",
//     bg2:   "#0d2b45",
//     bg3:   "#1b1e2b",
//     line:  "#232736",
//     line2: "#2d334b",
//     text:  "#f8fafc",
//     muted: "white",
//     dim:   "#334155",
//     lime:  "azure",  // teal/toska — dark mode
//     navBg: "rgba(8,8,8,0.92)",
//   },
//   light: {
//     bg:    "#f5f4f0",
//     bg2:   "#eceae3",
//     bg3:   "#e0ddd4",
//     line:  "#d4d0c8",
//     line2: "#b8b4a8",
//     text:  "#0a0b10",
//     muted: "#4a4a55",
//     dim:   "#9a9898",
//     lime:  "azure",  // teal/toska lebih gelap agar kontras di light mode
//     navBg: "rgba(245,244,240,0.92)",
//   },
// };

// /* ─────────────────────────────────────────
//    HOOKS
// ───────────────────────────────────────── */
// function useInView(threshold = 0.3) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// function useCounter(target, duration, start) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     if (!start) return;
//     const t0 = performance.now();
//     const ease = (t) => 1 - Math.pow(1 - t, 3);
//     function tick(now) {
//       const p = Math.min((now - t0) / duration, 1);
//       setCount(Math.round(ease(p) * target));
//       if (p < 1) requestAnimationFrame(tick);
//     }
//     requestAnimationFrame(tick);
//   }, [target, duration, start]);
//   return count;
// }

// /* ─────────────────────────────────────────
//    SUB-COMPONENTS
// ───────────────────────────────────────── */

// function Kicker({ children, C }) {
//   return (
//     <span style={{
//       fontFamily: "'Space Mono', monospace",
//       fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
//       color: C.lime, marginBottom: 16, display: "block",
//     }}>
//       {children}
//     </span>
//   );
// }

// function BigTitle({ children, style, C }) {
//   return (
//     <h2 style={{
//       fontFamily: "'Bebas Neue', sans-serif",
//       fontSize: "clamp(32px,6vw,76px)",
//       lineHeight: 1.2, letterSpacing: "0.01em", color: C.text,
//       ...style,
//     }}>
//       {children}
//     </h2>
//   );
// }

// function BtnMain({ children, href, style, C }) {
//   return (
//     <Link 
//       to={href || "/"} 
//       draggable={false}
//       className="
//       -translate-y-[3px] translate-x-[-3px]
//       [box-shadow:4px_6px_0_#f1f5f9]
//       dark:[box-shadow:4px_4px_0_#99a3b1]
//       bg-blue-950
//       hover:translate-y-0 hover:translate-x-0
//       border border-slate-300
//       hover:[box-shadow:0_0_0_#f1f5f9]
//       dark:hover:[box-shadow:0_0_0_#94a3b8]
//       active:translate-y-[2px] active:translate-x-[2px]
//       active:[box-shadow:none]
//       active:bg-slate-300 dark:active:bg-slate-800
//       rounded-xl hover:bg-blue-800 active:scale-[0.98] opacity-100 text-[azure] select-none w-[90vw] relative flex justify-center items-center md:w-max text-center" // Tambahkan class ini
//       style={{
//         fontFamily: "'Space Grotesk', sans-serif",
//         fontSize: 13, fontWeight: 700, 
//         letterSpacing: "0.05em", 
//         textTransform: "uppercase",
//         padding: "16px 46px", 
//         border: "1px solid azure", 
//         cursor: "pointer", 
//         textDecoration: "none",
//         display: "inline-block", 
//         opacity: 1,
//         boxSizing: "border-box", 
//         ...style,
//       }}
//       onMouseOver={e => e.currentTarget.style.opacity = "1"}
//       onMouseOut={e => e.currentTarget.style.opacity = "1"}
//     >
//       {children}
//     </Link>
//   );
// }

// function BtnGhost({ children, href, style, C }) {
//   return (
//     <Link 
//       draggable={false}
//       to={href || "/"} 
//       className="select-none w-[86vw] md:w-auto text-center"
//       target="__blank" 
//       style={{
//       fontFamily: "'Space Grotesk', sans-serif",
//       fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
//       padding: "14px 24px", border: `1px solid ${C.line2}`,
//       background: "azure", cursor: "pointer",
//       textDecoration: "none", display: "inline-block", transition: "all 0.15s",
//       ...style,
//     }}
//       onMouseOver={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.text; }}
//       onMouseOut={e => { e.currentTarget.style.borderColor = C.line2; e.currentTarget.style.color = C.muted; }}
//     >
//       {children}
//     </Link>
//   );
// }

// function AlertPop({ visible, C }) {
//   return (
//     <div style={{
//       position: "absolute", bottom: 12, right: 12,
//       background: C.bg2,
//       borderLeft: `3px solid ${C.lime}`,
//       padding: "10px 14px", maxWidth: 200,
//       transition: "all 0.5s cubic-bezier(0.34,1.56,0.64,1)",
//       transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
//       opacity: visible ? 1 : 0,
//     }}>
//       <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: C.lime, letterSpacing: "0.05em", marginBottom: 2 }}>@BudiSantoso</div>
//       <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, lineHeight: 1, color: C.text, letterSpacing: "0.02em" }}>Rp 150.000</div>
//       <div style={{ fontSize: 10, color: C.muted, marginTop: 3, lineHeight: 1.4 }}>"Semangat terus ngodingnya bang!"</div>
//     </div>
//   );
// }

// function Hero({ C, isDark }) {
//   const [alertVisible, setAlertVisible] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   const rotate = useMotionValue(0);
//   const smoothRotate = useSpring(rotate, {
//     stiffness: 120,
//     damping: 12,
//   });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;

//     const offset = e.clientX - centerX;

//     rotate.set(offset * 0.01);
//   };

//   const handleMouseLeave = () => {
//     rotate.set(0);
//   };

//   useEffect(() => {
//     const cycle = () => {
//       setAlertVisible(false);
//       setTimeout(() => setAlertVisible(true), 1200);
//     };
//     const id = setInterval(cycle, 5000);
//     setTimeout(() => setAlertVisible(true), 600);
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <section id="home"
//       className="select-none md:mt-0 bg-blue-900 !border-b border-[azure] hero-wrapper md:py-0 min-h-max md:h-[95vh] overflow-hidden relative"
//       style={{
//         display: "grid",
//         gridTemplateRows: "1fr auto",
//         paddingTop: 70,
//       }}
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>

//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 // stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//                 className="stroke-white/30 md:stroke-white/50"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       <img src="/img7.png" alt="image man" className="absolute select-none md:flex hidden bottom-0 md:bottom-[-40px] left-[4%] 2xl:left-[4%] md:left-[-257px] w-[44%] md:w-[32%] z-[6]" />
//       {/* <img src="/woman1.png" alt="image woman" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] left-[-34px] md:left-[-22px] 2xl:left-[-32px] w-[46%] md:w-[43.5%] z-[6]" /> */}
//       <img src="/img2.png" alt="image woman" className="absolute select-none bottom-0  md:flex hidden md:bottom-[-17px] right-[6%] w-[26%] z-[6]" />
//       {/* <img src="/man1.png" alt="image man" className="absolute select-none bottom-0 md:flex hidden md:bottom-[-40px] right-[-17px] md:right-[-208px] w-[39.5%] md:w-[40%] z-[999]" /> */}
//       <div className="absolute bottom-0 hidden md:flex z-[5]">
//         <Marquee C={C} />
//       </div>
//       {/* Main Content */}
//       <div
//         style={{ zIndex: 4, transition: "border-color 0.4s" }}
//         className="select-none relative top-[-40px] hero-main-grid h-full flex items-center"
//       >
//         <div
//           className="select-none text-center mx-auto w-full flex flex-col !pt-0 md:!pt-[20px] justify-center items-center px-6"
//           style={{ paddingBottom: "0px" }}
//         >

//         <img
//           src="/logttt.png"
//           alt="img"
//           loading="lazy"
//           className="select-none w-[90%] md:hidden 2xl:hidden !mt-[-53px]"
//           onContextMenu={(e) => e.preventDefault()}
//           onDragStart={(e) => e.preventDefault()}
//           draggable={false}
//         />
//         {/* Judul Hero */}
//          <h1 className="select-none hero-title md:!mt-[-10px] 2xl:!mt-[-34px] font-['Bebas_Neue'] leading-[0.85] tracking-[-0.01em] text-white mb-4 text-center hidden md:flex flex-wrap items-center justify-center gap-[0.1em] transition-colors duration-400">
            
//           <span className="relative top-[-10px] text-[2.81rem] lg:text-8xl 2xl:text-[7rem] w-[100vw] md:w-[80vw] select-none hidden md:flex items-center justify-center">
//             <span className="flex md:gap-x-5 flex-wrap w-[100vw] md:w-[80vw] relative mt-10 text-center justify-center items-center">

//               {/* Banner + tali */}
//               <motion.div
//                 style={{
//                   rotate: isMobile ? 0 : smoothRotate,
//                   transformOrigin: "top center",
//                 }}
//                 animate={
//                   isMobile
//                     ? {}
//                     : {
//                         x: [-8, 8, -8],
//                       }
//                 }
//                 transition={{
//                   x: {
//                     duration: 4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   },
//                 }}
//                 onMouseMove={!isMobile ? handleMouseMove : undefined}
//                 onMouseLeave={!isMobile ? handleMouseLeave : undefined}
//                 className="relative inline-block"
//               >
//                 {/* Tali kiri */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white -rotate-30 top-[-34vh] left-[-64px] md:flex hidden" />

//                 {/* Tali kanan */}
//                 <div className="absolute w-[1px] h-[40vh] bg-white rotate-30 top-[-34vh] right-[-64px] md:flex hidden" />

//                 {/* Banner */}
//                   <span className="md:!inline-block !hidden md:!px-2 2xl:min-w-[68vw] rounded-xl min-w-[100vw] md:min-w-[69vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   STREAMINGNYA JADI LEBIH CUAN
//                 </span>
//                 <span className="!inline-block md:!hidden md:!px-2 2xl:min-w-[70vw] rounded-xl min-w-[100vw] md:min-w-[64vw] relative md:text-black 2xl:h-[98px] md:h-[85px] md:bg-[azure]">
//                   POTONGAN HANYA 
//                   <span className="relative w-max">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-0 w-full" />
//                     3.5%
//                   </span>
//                 </span>
//               </motion.div>

//               {/* Tetap diam */}
//               <span className="md:!inline-block !hidden">
//                 POTONGAN HANYA   
//                 <span className="relative w-max !ml-4">
//                     <img src="/line.png" alt="decoration-line-cyan" className="absolute bottom-3 w-full right-0" />
//                     3.5%
//                   </span>
//               </span>
//               <span className="!inline-block md:!hidden">
//                 UNTUK SETIAP DUKUNGAN MASUK
//               </span>

//             </span>
//           </span>

//           </h1>

//           {/* <br className="md:hidden flex" /> */}
//           <br className="hidden 2xl:!flex md:hidden" />

//           {/* Deskripsi */}
//           <p
//             className="select-none md:!mb-[26px] !mb-[20px] w-[86vw] !py-1 md:max-w-[50vw] leading-normal md:!leading-loose"
//             style={{
//               fontFamily: "'Space Grotesk', sans-serif",
//               fontSize: "clamp(13px, 1.5vw, 16px)",
//               color: "rgba(255,255,255,0.8)",
//               // marginBottom: 36,
//               textAlign: "center",
//             }}
//           >
//             Platform Dukungan streamer asal Indonesia dengan potongan terkecil yaitu 3.5%. 
//           </p>

//           {/* Container Tombol */}
//           <div className="select-none mb-20 w-full max-w-md md:max-w-none px-4">
//             <div className="select-none flex flex-col md:flex-row items-center gap-4 w-full justify-center">
//               <BtnMain href="/register" C={C}>
//                 <p draggable={false} className="select-none w-full flex justify-center items-center mx-auto text-center flex items-center gap-2">
//                   Mulai Sekarang - Gratis
//                 </p>
//               </BtnMain>
//             </div>
//           </div>

//           <br />
//           <br />

//           {/* BOUNCING MOUSE */}
//           <div className="select-none hidden md:flex flex-col items-center">
//             <div 
//               style={{
//                 width: "28px",
//                 height: "48px",
//                 border: `2px solid azure`,
//                 borderRadius: "9999px",
//                 position: "relative",
//                 display: "flex",
//                 justifyContent: "center",
//                 opacity: 0.75,
//               }}
//             >
//               <div
//                 style={{
//                   width: "5px",
//                   height: "10px",
//                   background: 'azure',
//                   borderRadius: "9999px",
//                   position: "absolute",
//                   top: "8px",
//                   animation: "mouseScroll 2s infinite ease-in-out",
//                 }}
//               />
//             </div>

//             <p 
//               style={{
//                 marginTop: "14px",
//                 fontSize: "10px",
//                 letterSpacing: "0.12em",
//                 color: 'azure',
//                 fontFamily: "'Space Mono', monospace",
//                 textTransform: "uppercase",
//               }}
//             >
//               Scroll ke bawah
//             </p>
//           <br className="md:hidden flex" />
//         </div>
//         </div>
//       </div>
//       {[
//         { left: "2%", dur: "7s",   delay: "1.2s", emoji: "💰" },
//         { left: "6%", dur: "5s", delay: "0s",   emoji: "🤑" },
//         { left: "10%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "15%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "20%", dur: "9s",   delay: "0.7s", emoji: "👍" },
//         { left: "27%", dur: "7.5s", delay: "1.5s", emoji: "💵" },
//         { left: "36%", dur: "6s",   delay: "0.2s", emoji: "💰" },
//         { left: "42%", dur: "6s",   delay: "0.2s", emoji: "💵" },
//         { left: "48%", dur: "7s",   delay: "0s",   emoji: "👍" },
//         { left: "55%", dur: "6.5s", delay: "0.8s", emoji: "💵" },

//         { left: "38%", dur: "6s",   delay: "1s", emoji: "💵" },
//         { left: "44%", dur: "6s",   delay: "1s", emoji: "💰" },
//         { left: "50%", dur: "7s",   delay: "1s",   emoji: "👍" },
//         { left: "57%", dur: "6.5s", delay: "1s", emoji: "💵" },

//         { left: "65%", dur: "9s",   delay: "1.8s", emoji: "💰" },
//         { left: "70%", dur: "7.5s", delay: "0.4s", emoji: "🤑" },
//         { left: "76%", dur: "6s",   delay: "1.3s", emoji: "👍" },
//         { left: "82%", dur: "8s",   delay: "0s",   emoji: "💵" },
//         { left: "88%", dur: "7s",   delay: "0.6s", emoji: "💰" },
//         { left: "92%", dur: "6.5s", delay: "1.1s", emoji: "🤑" },
//         { left: "90%", dur: "7s",   delay: "1s", emoji: "💰" },
//         { left: "95%", dur: "6.5s", delay: "1.5s", emoji: "👍" },
//       ].map((item, i) => (
//         <span
//           key={i}
//           className="thumb-float md:flex hidden"
//           style={{
//             left: item.left,
//             "--size": "26px",
//             "--dur": item.dur,
//             "--delay": item.delay,
//             "--rot": `${i % 2 === 0 ? "-" : ""}${6 + (i % 5) * 3}deg`,
//           }}
//         >
//           {item.emoji}
//         </span>
//       ))}
//       {/* Global CSS (tambahkan animasi galaxy) */}
//       <style>{`
//        @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         @keyframes waveLeft {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes waveRight {
//           0% { 
//             transform: translateX(0) scaleX(1); 
//             opacity: 0.8;
//           }
//           100% { 
//             transform: translateX(-10%) scaleX(1.1); 
//             opacity: 1;
//           }
//         }

//         @keyframes wavePulse {
//           0% { 
//             transform: scale(1); 
//             opacity: 0.6;
//           }
//           50% { 
//             transform: scale(1.2); 
//             opacity: 1;
//           }
//           100% { 
//             transform: scale(0.9); 
//             opacity: 0.7;
//           }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         @keyframes twinkle {
//           0%   { opacity: 0.35; }
//           50%  { opacity: 0.95; }
//           100% { opacity: 0.45; }
//         }

//         @keyframes galaxyDrift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(8%, 12%) scale(1.08); }
//         }

//         .aurora-blob {
//           position: absolute;
//           width: 50vw;
//           height: 50vw;
//           min-width: 300px;
//           min-height: 300px;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//           opacity: 0.4;
//           animation: move 20s infinite alternate ease-in-out;
//         }

//         .aurora-1 { top: -10%; left: -10%; animation-duration: 18s; }
//         .aurora-2 { bottom: -10%; right: -5%; animation-delay: -5s; animation-duration: 25s; }
//         .aurora-3 { top: 20%; left: 30%; animation-delay: -2s; animation-duration: 30s; }

//         @keyframes move {
//           0% { transform: translate(0, 0) scale(1) rotate(0deg); }
//           50% { transform: translate(10%, 15%) scale(1.1) rotate(45deg); }
//           100% { transform: translate(-5%, 10%) scale(0.9) rotate(-45deg); }
//         }

//         {/* Tambahkan di dalam <style> yang sudah ada, setelah animasi lainnya */}
//         @keyframes floatUpHero {
//           0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//           10%  { opacity: 0.7; }
//           85%  { opacity: 0.5; }
//           100% { transform: translateY(-44vh) scale(1.1) rotate(calc(var(--rot) + 15deg)); opacity: 0; }
//         }
          
//         .thumb-float {
//           position: absolute;
//           bottom: -30px;
//           animation: floatUpHero var(--dur) ease-in infinite;
//           animation-delay: var(--delay);
//           pointer-events: none;
//           user-select: none;
//           z-index: 2;
//           font-size: var(--size);
//         }
//       `}</style>
//     </section>
//   );
// }

// const MARQUEE_ITEMS = [
//   { name: "BudiSantoso",    amount: "150.000" },
//   { name: "RizkyGamer",     amount: "50.000"  },
//   { name: "SultanStream",   amount: "500.000" },
//   { name: "AnonymDonatur",  amount: "25.000"  },
//   { name: "FansSetia",    amount: "100.000" },
//   { name: "DeniSetiawan",    amount: "250.000" },
//   { name: "StreamerBro",    amount: "75.000"  },
//   { name: "BudiGamer11",     amount: "1.000.000" },
// ];

// function Marquee({ C }) {
//   const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
//   return (
//     <div style={{ overflow: "hidden", borderBottom: `1px solid ${C.line}`, background: C.bg2, transition: "background 0.4s, border-color 0.4s" }}>
//       <div style={{ display: "flex", animation: "marquee 28s linear infinite", width: "max-content" }}>
//         {items.map((item, i) => (
//           <div key={i} style={{
//             padding: "14px 32px", borderRight: `1px solid ${C.line}`,
//             fontFamily: "'Space Mono',monospace", fontSize: 11,
//             letterSpacing: "0.06em", textTransform: "uppercase", color: C.muted,
//             display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
//             transition: "color 0.4s, border-color 0.4s",
//           }}>
//             <span style={{ width: 4, height: 4, borderRadius: "0%", background: C.lime, display: "inline-block", flexShrink: 0, transition: "background 0.4s" }} />
//             <span style={{ color: C.text, fontWeight: 700 }}>{item.name}</span>
//             <span>mengirim</span>
//             <span style={{ color: C.lime, fontWeight: 700 }}>Rp.{item.amount}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// const PLATFORMS = [
//   { name: "Saweria",    feeDonate: 5.0,  feeWd: 5000,  feeWdLabel: "Rp 5.000", feeMaintenance: "Rp. 10.000",  winner: true },
//   { name: "TapTipTup", feeDonate: 3.5,  feeWd: 4000,  feeWdLabel: "Rp 4.000" },
//   { name: "Sociabuzz",  feeDonate: 5.0,  feeWd: 4500,  feeWdLabel: "Rp 4.500", winner: true },
//   // { name: "TipTap",  feeDonate: 3.0,  feeWd: 6.500,  feeWdLabel: "Rp 6.500" },
// ];

// function OverlayCustom({ C }) {
//   const ITEMS = [
//     { title: "Kustom Tema & Warna", desc: "Pilih 4 tema berbeda. Ubah warna, font, dan animasi sesuai brand stream-mu" },
//     { title: "Suara per Nominal", desc: "Sultan dapat sound kenceng! 16+ preset audio, atur sendiri tiap tier Dukungan" },
//     { title: "Posisi & Ukuran Bebas", desc: "Drag & drop posisi alert, goal bar, dan leaderboard langsung dari dashboard" },
//   ];

//   const TAGS = ["OBS Studio", "Streamlabs OBS", "YouTube Live", "TikTok Live", "Twitch", "Facebook Gaming", "Instagram Live"];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[55px] !py-[64px] !pt-[35px] flex-col justify-center items-center"
//     >
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>

//       <div className="relative w-[90vw] md:w-[83vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-4">
//           <Kicker C={C}>Desain & Akses</Kicker>

//           {/* Judul dengan badge "able" */}
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             lineHeight: 1.05, letterSpacing: "0.01em", color: "white",
//             marginBottom: 16, display: 'flex'
//           }}>
//             KESUKAAN SI<div className="w-4 md:flex hidden"></div>PALING{" "}
//             <span 
//             className="!ml-2 md:!ml-3.5"
//             style={{
//               display: "inline-block",
//               borderRadius: 8,
//             }}>
//               FLEX
//             </span>
//             <span style={{ color: "azure" }}>IBEL</span>
//           </h2>
//         </Reveal>

//         {/* ── CARDS ── */}
//         <StaggerGroup
//           className="grid rounded-xl gap-7 grid-cols-1 md:grid-cols-3 w-full"
//           style={{
//             border: "1px solid rgba(255,255,255,0.08)",
//             alignItems: "start",   // ← TAMBAHKAN INI
//           }}
// >
//           {ITEMS.map((item, i) => {
//             const isLast = i === PLATFORMS.length - 1;
//             return (
//               <StaggerItem
//                 className={'md:!!py-[36px] border border-[azure] md:!px-[28px] !py-[36px] !px-4'}
//                 key={item.num}
//                 style={{
//                   // padding: "36px 28px",
//                   // borderRight: i < ITEMS.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
//                   background: "#0d2b45",
//                   position: "relative",
//                   borderRadius: 14,
//                   // borderRight: !isLast ? `1px solid ${C.line}` : "none",
//                   transition: "background 0.2s",
//                 }}
//               >
//                 <div style={{
//                   fontFamily: "'Bebas Neue', sans-serif",
//                   fontSize: 26, lineHeight: 1.1,
//                   color: "white",
//                   marginBottom: 30,
//                   marginTop: 4
//                 }}>
//                   {item.title}
//                 </div>

//                 <div style={{
//                   height: 1,
//                   background: "azure",
//                   marginBottom: 14,
//                 }} />

//                 <div style={{
//                   fontFamily: "'Space Grotesk', sans-serif",
//                   fontSize: 13.5, lineHeight: 1.65,
//                   color: "white", paddingTop: 2
//                 }}>
//                   {item.desc}
//                 </div>
//               </StaggerItem>
//             )}
//           )}
//         </StaggerGroup>

//         {/* ── TAGS ── */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28, justifyContent: "center" }}>
//           {TAGS.map((t) => (
//             <span key={t} style={{
//               fontFamily: "'Space Mono', monospace", fontSize: 10,
//               letterSpacing: "0.06em", textTransform: "uppercase",
//               padding: "6px 14px",
//               border: "1px solid rgba(173,216,230,0.7)",
//               color: "rgba(173,216,230,1)", borderRadius: 8,
//             }}>
//               {t}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// function NominalSection({ C }) {
//   const ITEMS_GIFT = [
//     { emoji: "💎", name: "Diamond",    price: "10.000"  },
//     { emoji: "🍣", name: "Sushi",      price: "5.000"   },
//     { emoji: "🪷", name: "Kembang",    price: "2.000"   },
//     { emoji: "🚀", name: "Roket",      price: "25.000"  },
//     { emoji: "👑", name: "Mahkota",    price: "50.000"  },
//     { emoji: "🎮", name: "Controller", price: "7.500"   },
//     { emoji: "🔥", name: "Fire",       price: "1.000"   },
//     { emoji: "🏆", name: "Trophy",     price: "100.000" },
//   ];

//   return (
//     <section
//       className="bg-blue-900 relative overflow-hidden flex md:!py-[50px] !py-[20px] !pt-[0px] flex-col justify-center items-center"
//     >

//     {/* Galaxy Stars Decoration (Mobile only) */}
//     <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//         {Array.from({ length: 60 }).map((_, i) => (
//           <circle
//             key={i}
//             cx={`${Math.random() * 100}%`}
//             cy={`${Math.random() * 100}%`}
//             r={Math.random() * 1.4 + 0.3}
//             fill="white"
//             opacity={Math.random() * 0.6 + 0.15}
//             style={{
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Aurora blob kecil untuk mobile */}
//       <div
//         className="aurora-blob"
//         style={{
//           top: "-15%",
//           left: "-20%",
//           width: "70vw",
//           height: "70vw",
//           background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//           animationDuration: "16s",
//         }}
//       />
//       <div
//         className="aurora-blob"
//         style={{
//           bottom: "-10%",
//           right: "-25%",
//           width: "65vw",
//           height: "65vw",
//           background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//           animationDuration: "22s",
//           animationDelay: "-4s",
//         }}
//       />
//     </div>
      
//       {/* Grid bg */}
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="nominal-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#nominal-grid)" />
//         </svg>
//       </div>

//       <div className="relative w-[90vw] mx-auto" style={{ zIndex: 10 }}>

//         {/* ── HEADER ── */}
//         <Reveal className="text-center flex flex-col items-center mb-12">
//           <Kicker C={C}>Cara Kirim Dukungan</Kicker>
//           <h2 style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "clamp(36px, 7vw, 86px)",
//             display: 'flex',
//             lineHeight: 1.05, color: "white", letterSpacing: "0.01em", marginBottom: 16,
//           }}>
//             NOMINAL BISA{" "}
//             <span style={{ color: "azure" }} className="md:flex hidden !mx-3">KIRIM</span>{" "}
//             <span style={{ color: "white" }} className="md:inline"><span className="md:hidden inline">,</span> ITEM <span className="md:inline hidden">JUGA</span> BISA</span>
//           </h2>
//           <p className="!mb-12" style={{
//             fontFamily: "'Space Grotesk', sans-serif",
//             fontSize: "clamp(13px, 1.4vw, 15px)",
//             color: "white", maxWidth: '90vw', lineHeight: 1.7,
//           }}>
//             Kirim nominal <strong style={{ color: "cyan" }}>Rp 10.000</strong> atau <strong style={{ color: "cyan" }}>Rp 150.000</strong>,
//             atau kirim item <strong style={{ color: "cyan" }}>💎 Diamond ×10</strong>, <strong style={{ color: "cyan" }}>🍣 Sushi ×3</strong>, <strong style={{ color: "cyan" }}>🪷 Kembang ×5</strong>
//           </p>
//         </Reveal>

//         {/* ── DUA KOLOM UTAMA ── */}
//         <StaggerGroup className="flex flex-col md:flex-row gap-6 items-stretch mb-10">

//           {/* KIRI — Mode Nominal */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//               className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[14px]"
//               style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>💸</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE NOMINAL</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "white", letterSpacing: "0.06em" }} className="md:flex hidden">KETIK BERAPA SAJA</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">
//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     RizkyGamer99 🎮
//                   </div>
//                 </div>

//                 {/* Input nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NOMINAL — KETIK BEBAS</div>
//                   <div style={{
//                     background: "azure", borderRadius: 8, padding: "12px 16px",
//                     border: '1px solid #0d2b45',
//                     display: "flex", justifyContent: "space-between", alignItems: "center",
//                   }}>
//                     <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "black", lineHeight: 1, position: 'relative', top: 2 }}>Rp 1.275.000</span>
//                   </div>
//                 </div>

//                 {/* Quick pick nominal */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>ATAU PILIH CEPAT</div>
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
//                     {["Rp 1rb", "Rp 5rb", "Rp 10rb", "Rp 25rb", "Rp 50rb", "Rp 100rb"].map((v, i) => (
//                       <div key={v} style={{
//                         padding: "6px 12px", borderRadius: 6,
//                         background: i === 4 ? "#99FFFF" : "#f1f5f9",
//                         border: "1px solid #0d2b45",
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Pesan */}
//                 <div style={{ marginBottom: 20 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>PESAN</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, 
//                     height: '190.5px',
//                     padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: "#000",
//                   }}>
//                     "GG bang, mainnya mantap! 🔥"
//                   </div>
//                 </div>
//               </div>
              
//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Bayar via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>

//           {/* KANAN — Mode Item */}
//           <StaggerItem className="flex-1 rounded-xl overflow-hidden h-[634px]"
//             style={{ border: "1px solid #e2e8f0", background: "azure" }}>

//             {/* Header tab */}
//             <div 
//             className="md:!py-[14px] md:!px-[20px] !px-[16px] !py-[20px]"
//             style={{
//               background: "#0d2b45", 
//               // padding: "14px 20px",
//               display: "flex", alignItems: "center", gap: 10,
//             }}>
//               <span style={{ fontSize: 18 }}>🎁</span>
//               <div className='w-full relative top-[1.6px] flex justify-between items-center'>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "white", lineHeight: 1 }}>MODE ITEM / GIFT</div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em" }} className="md:flex hidden">PILIH ITEM, TENTUKAN JUMLAH</div>
//               </div>
//             </div>

//             <div className="w-full h-full md:!py-[24px] md:!px-[20px] !px-[16px] !py-[24px] flex flex-col justify-between">

//               <div className="w-full h-[84%]">
//                 {/* Nama */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>NAMA DONATUR</div>
//                   <div style={{
//                     background: "#f8fafc", border: "1px solid #0d2b45",
//                     borderRadius: 8, padding: "10px 14px",
//                     fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: "#000",
//                   }}>
//                     SultanStream 👑
//                   </div>
//                 </div>

//                 {/* Grid item */}
//                 <div style={{ marginBottom: 14 }}>
//                   {/* <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 8 }}>PILIH ITEM</div> */}
//                   <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
//                     {ITEMS_GIFT.map((item, i) => (
//                       <div
//                         key={item.name}
//                         className={`${(item.name === "Controller" || item.name === "Fire") ? "hidden md:block" : ""} !pt-[4px] !pb-[10px] md:!py-[10px] md!px-[6px]`}
//                         style={{
//                           borderRadius: 8,
//                           background: i === 0 ? "#99FFFF" : "#f8fafc",
//                           border: i === 0 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                           textAlign: "center", cursor: "pointer",
//                         }}>
//                         <div style={{ fontSize: 22, marginBottom: 4 }}>{item.emoji}</div>
//                         <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 10, fontWeight: 700, color: "#000", marginBottom: 2 }}>{item.name}</div>
//                         <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000" }}>{item.price}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Jumlah item */}
//                 <div style={{ marginBottom: 14 }}>
//                   <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.08em", marginBottom: 7 }}>JUMLAH</div>
//                   <div style={{ display: "flex", gap: 6 }}>
//                     {["×1", "×3", "×5", "×10", "×20"].map((v, i) => (
//                       <div key={v} style={{
//                         flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 6,
//                         background: i === 2 ? "#99FFFF" : "#f1f5f9",
//                         border: i === 2 ? "1px solid #0d2b45" : "1px solid #0d2b45",
//                         fontFamily: "'Bebas Neue',sans-serif", fontSize: 16,
//                         color: "#000",
//                         cursor: "pointer",
//                       }}>
//                         {v}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Total */}
//                 <div style={{
//                   background: "#f0fffe", border: "1px solid #0d2b45",
//                   borderRadius: 8, padding: "21.5px 16px", marginBottom: 16,
//                   display: "flex", justifyContent: "space-between", alignItems: "center",
//                 }}>
//                   <div>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>TOTAL DIKIRIM</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>💎 Diamond ×5</div>
//                   </div>
//                   <div style={{ textAlign: "right" }}>
//                     <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 500, color: "#000", letterSpacing: "0.06em", marginBottom: 4 }}>NILAI</div>
//                     <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#000", lineHeight: 1 }}>Rp 50.000</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full h-[16%]">
//                 <div style={{
//                   background: "#0d2b45", borderRadius: 8, padding: "13px",
//                   textAlign: "center", fontFamily: "'Space Grotesk',sans-serif",
//                   fontWeight: 700, fontSize: 13, color: "white", cursor: "pointer",
//                 }}>
//                   Kirim Item via QRIS / Transfer →
//                 </div>
//               </div>
//             </div>
//           </StaggerItem>
//         </StaggerGroup>

//         {/* CTA */}
//         <div className="flex justify-center !mt-12">
//           <BtnMain href={`${window.location}/donate/taptiptup`} C={C}>Coba Kirim Dukungan Sekarang</BtnMain>
//         </div>
//       </div>
//     </section>
//   );
// }

// function FeeComparison({ C }) {
//   const maxFee = Math.max(...PLATFORMS.map(p => p.fee));

//   return (
//     <section id="biaya" className="md:!pt-[40px] !pt-[10px] md:!px-0 md:!pb-[60px] flex flex-col bg-blue-900 justify-center items-center relative overflow-hidden"
//       style={{ 
//         transition: "border-color 0.4s",
//         '@media (maxWidth: 768px)': {          
//           padding: '10px 0px 30px 0px'
//         }
//       }}>

//       <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path
//                 d="M 40 0 L 0 0 0 40"
//                 fill="none"
//                 stroke="rgba(255,255,255,0.4)"
//                 strokeWidth="0.5"
//               />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#crossgrid)" />
//         </svg>
//       </div>

//       {/* ===== GALAXY / BLACKHOLE EFFECT ===== */}
//       <div className="pointer-events-none select-none absolute inset-0" style={{ zIndex: 0 }}>
//         {/* Bintang-bintang */}
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 80 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.5 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.1}
//             />
//           ))}
//         </svg>

//         {/* Aurora galaxy di sudut */}
//         <div style={{
//           position: "absolute", top: "-20%", left: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 15s ease-in-out infinite alternate",
//         }} />
//         <div style={{
//           position: "absolute", top: "-20%", right: "-10%",
//           width: "50vw", height: "50vw",
//           // borderRadius: "0%",
//           background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)",
//           filter: "blur(60px)",
//           animation: "aurora-drift 18s ease-in-out infinite alternate-reverse",
//         }} />
//       </div>

//       <style>{`
//         @keyframes blackhole-pulse {
//           0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
//           50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.85; }
//         }
//         @keyframes disk-spin {
//           from { transform: translate(-50%, -50%) rotateX(70deg) rotate(0deg); }
//           to   { transform: translate(-50%, -50%) rotateX(70deg) rotate(360deg); }
//         }
//         @keyframes aurora-drift {
//           from { transform: translate(0, 0) scale(1); }
//           to   { transform: translate(5%, 8%) scale(1.1); }
//         }
//         @keyframes star-twinkle {
//           0%, 100% { opacity: 0.7; }
//           50% { opacity: 0.2; }
//         }
//       `}</style>

//       {/* Header */}
//       <Reveal className="select-none text-center flex flex-col justify-center items-center !py-11 !md:py-20 !px-5 transition-colors duration-400 relative z-[2]">
//         <Kicker C={C}>Transparansi Biaya</Kicker>
        
//         <BigTitle C={C}>POTONGAN TERKECIL DI{" "}
//           <span style={{ color: C.lime }}>KELASNYA</span>
//         </BigTitle>
//       </Reveal>

//       {/* Grid perbandingan */}
//       <StaggerGroup className="select-none h-max w-[90vw] relative grid gap-5 grid-cols-1 md:grid-cols-3"
//         style={{ zIndex: 40, borderRadius: 10, }}
//         >
//           {PLATFORMS.map((p, i) => {
//             const barWidth = Math.round((p.feeDonate / maxFee) * 100);
//             const isLast = i === PLATFORMS.length - 1;
//             const isMobile = window.innerWidth < 768;

//             return (
//               <StaggerItem key={p.name}
//                 className={'md:!py-[24px] md:!px-[24px] !py-[24px] !px-4'}
//                 style={{
//                   position: 'relative',
//                   overflow: 'hidden',   // ← wajib agar pita terpotong rapi
//                   // padding: "24px 24px",
//                   borderRadius: 10,
//                   borderBottom: isMobile ? `1px solid ${C.line}` : "none",
//                   background: "azure",
//                   border: '1px solid #ffffff80',
//                   transition: "all 0.4s",
//                 }}>

//                 {/* Ribbon hanya di kartu ke-2 */}
//                 {i === 1 && (
//                   <div 
//                   className="bg-cyan-500"
//                   style={{
//                     position: 'absolute',
//                     top: 10,
//                     right: -24,
//                     width: 90,
//                     // background: '#0d2b45',
//                     color: '#fff',
//                     textAlign: 'center',
//                     fontFamily: "'Space Mono', monospace",
//                     fontSize: 9,
//                     fontWeight: 500,
//                     letterSpacing: '0.08em',
//                     padding: '7.5px 0 5px 0',
//                     transform: 'rotate(45deg)',
//                     textTransform: 'uppercase',
//                     zIndex: 10,
//                   }}>
//                     terkecil
//                   </div>
//                 )}
//                 <div style={{ fontSize: 24, fontWeight: 700, color: "#000000", marginBottom: 28, marginTop: 6, fontFamily: "'Space Grotesk',sans-serif" }}>
//                   {p.name}
//                 </div>

//                 {/* Progress bar */}
//                 <div style={{ height: 1, background: C.line2, borderRadius: 2, marginBottom: 16, marginTop: 14 }}>
//                 </div>

//                 {/* Fee donate */}
//                <div style={{ marginBottom: 12 }}>
//                 <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, lineHeight: 1, color: "#000000" }}>
//                   {p.feeDonate.toFixed(1)}% + {p.feeWdLabel || '—'}{p.name === 'Saweria' ? ` + ${p.feeMaintenance || ''}` : ''}
//                 </div>
//                 <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: "black", letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 10 }}>
//                   {p.name === 'TapTipTup' ? 'Per Dukungan + WD semua metode' : p.name === 'Saweria' ? 'Per Dukungan + WD Bank + Pemeliharaan' : 'Per Dukungan + WD Bank'}
//                 </div>
//               </div>
//               </StaggerItem>
//             );
//           })}
//       </StaggerGroup>
//     </section>
//   );
// }

// function Footer({ C }) {
//   return (
//     <footer className="select-none text-center flex justify-center items-center" style={{ background: C.bg2, display: "grid", gridTemplateColumns: "1fr", transition: "border-color 0.4s" }}>
//       <div className="select-none w-full text-center mx-auto flex flex-col justify-between items-center" style={{ padding: "20px 32px", borderRight: `1px solid ${C.line}`, transition: "border-color 0.4s" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 15, marginTop: 6, marginBottom: 12, color: C.text, transition: "color 0.4s" }}>
//           TapTipTup
//         </div>
//         <div className="md:flex items-center gap-1">
//           <span style={{ fontSize: 11, color: C.muted, transition: "color 0.4s" }}>
//             Platform Dukungan streaming terbaik untuk konten kreator Indonesia.
//           </span>
//           <a href="/privacy-policy" style={{ fontSize: 11, color: '#38bdf8', transition: "color 0.4s", whiteSpace: "nowrap" }}>
//             Kebijakan privasi
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* ─────────────────────────────────────────
//    GLOBAL STYLES
// ───────────────────────────────────────── */
// function buildGlobalStyles(C) {
//   return `
//   @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;1,400&display=swap');
//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//   html { scroll-behavior: smooth; }
//   body { -webkit-font-smoothing: antialiased; overflow-x: hidden; }

//   @keyframes blink {
//     0%, 100% { opacity: 1; }
//     50% { opacity: 0.3; }
//   }
//   @keyframes marquee {
//     from { transform: translateX(0); }
//     to   { transform: translateX(-50%); }
//   }

//   .hide-mobile { display: flex !important; }
//   .show-mobile { display: none !important; }

//   .hero-title {
//     width: 100%;
//     max-width: 90vw;
//     margin-left: auto;
//     margin-right: auto;
//   }

//   @media (max-width: 1024px) {
//     .hero-title {
//       font-size: 7rem !important;
//     }
//   }

//   @media (max-width: 768px) {
//     .hide-mobile { display: none !important; }
//     .show-mobile { display: flex !important; }

//     .hero-title {
//       font-size: 3.5rem !important;
//       line-height: 1 !important;
//       padding: 0 20px;
//       gap: 0.1em !important;
//     }
//    .hero-title span {
//       display: inline-block; /* Gunakan inline-block, jangan block murni */
//       width: auto; /* Biarkan lebar mengikuti konten kecuali yang diberi w-full */
//     }
    
//     /* Hanya span yang merupakan anak langsung dan punya class w-full yang mengambil 1 baris */
//     .hero-title > span.w-full {
//       display: block;
//       width: 100%;
//     }
//     .hero-main-grid { grid-template-columns: 1fr !important; }
//     .how-steps-grid,
//     .testimonials-grid,
//     .pricing-grid,
//     .feat-list-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .how-steps-grid > div,
//     .testimonials-grid > div,
//     .pricing-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//     .cta-grid {
//       grid-template-columns: 1fr !important;
//     }
//     .cta-grid > div {
//       border-right: none !important;
//       border-bottom: 1px solid ${C.line} !important;
//     }
//   }
// `;
// }


// const SHARE_TEMPLATES = {
//   1: {
//     label: "Alert Dukungan Real-Time",
//     ig: [
//       { platform: "Instagram Caption", text: `🎮 Streamer Indo, dengerin dulu!\n\nTired of potongan Dukungan gede?\nTapTipTup cuma ambil 3.5% — sisanya buat kamu! 💸\n\n✅ Alert OBS real-time\n✅ QRIS + Transfer langsung\n✅ Sound kustom per tier\n✅ Gratis selamanya (plan basic)\n\nCoba sekarang di taptiptup.web.id 🔗\n\n#Streamer #StreamingIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Hei streamer! 👋\n\nDukungan kamu dipotong berapa?\n5%? 10%?\n\nTapTipTup: cuma 3.5% ✨\nAlert langsung di OBS-mu!\n\nLink di bio → taptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Streamer Indonesia, ini buat kalian 🧵\n\nTapTipTup = platform Dukungan lokal dengan potongan TERKECIL. Cuma 3.5%.\n\n✅ Alert OBS real-time\n✅ Sound custom per tier\n✅ QRIS & transfer bank\n✅ Gratis untuk mulai\n\nCoba gratis → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Para streamer, pernah ngerasa rugi kena potongan Dukungan gede?\n\nSaya baru cobain TapTipTup — potongannya cuma 3.5%! Setup OBS-nya juga gampang, kurang dari 5 menit udah live.\n\nCoba gratis di taptiptup.web.id 🚀` }
//     ]
//   },
//   2: {
//     label: "Dashboard & Fitur Lengkap",
//     ig: [
//       { platform: "Instagram Caption", text: `Level up stream kamu dengan TapTipTup! 🚀\n\nBukan cuma terima Dukungan —\nDashboard lengkap buat manage semuanya:\n📊 Riwayat Dukungan real-time\n🏆 Leaderboard top donor\n🎯 Milestone & goal tracker\n🗳️ Poll langsung dari penonton\n\nGratis untuk mulai. Pro mulai 49rb/bulan.\n\ntaptiptup.web.id ✨\n\n#ContentCreator #StreamerIndonesia #TapTipTup` },
//       { platform: "Instagram Story", text: `Dashboard Dukungan streamer terlengkap 📊\n\n→ Real-time analytics\n→ Top donor leaderboard\n→ Poll & subathon timer\n→ Setup OBS < 5 menit\n\nGratis di taptiptup.web.id 🔥` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Nggak nyangka ada platform Dukungan streamer lokal sekeren ini.\n\nTapTipTup punya:\n📊 Dashboard analytics real-time\n🏆 Leaderboard gamifikasi donor\n🎯 Milestone tracker di OBS\n🗳️ Live poll & subathon timer\n🖼️ Media alert dari donor\n\nDan setupnya literally 5 menit.\nGratis untuk mulai → taptiptup.web.id` },
//       { platform: "Facebook / Komunitas", text: `Sharing pengalaman pakai TapTipTup buat stream:\n\nFitur favoritku? Leaderboard donor langsung muncul di OBS. Penonton jadi kompetitif sendiri, malah bikin Dukungan naik! 😂\n\nPlus ada poll live yang bisa divotin penonton real-time, dan milestone goal yang keliatan progressnya.\n\ntaptiptup.web.id` }
//     ]
//   },
//   3: {
//     label: "Community & Streamer Network",
//     ig: [
//       { platform: "Instagram Caption", text: `Gabung komunitas streamer Indonesia bareng TapTipTup! 👥\n\nBukan cuma Dukungan —\nkamu bisa discover & follow sesama streamer,\nbangun network, dan collab bareng!\n\nMulai gratis, tanpa kartu kredit.\nLink di bio → taptiptup.web.id\n\nTag temen streamer kamu di sini! 👇\n\n#StreamerIndonesia #KomunitasStreamer #TapTipTup` },
//       { platform: "Instagram Story", text: `Streamer Indonesia berkembang bareng! 🤝\n\nTapTipTup punya fitur:\n✅ Temukan sesama streamer\n✅ Bangun network kolaborasi\n✅ Dukungan dengan potongan 3.5% aja\n\nTag temen streamer kamu!\ntaptiptup.web.id` }
//     ],
//     desktop: [
//       { platform: "Twitter / X", text: `Shoutout buat semua streamer Indonesia 🇮🇩\n\nKalian deserve platform Dukungan yang:\n✅ Buatan lokal, paham kebutuhan kita\n✅ Potongan kecil (cuma 3.5%)\n✅ Ada komunitas sesama streamer\n✅ Setup OBS gampang & cepat\n\nTapTipTup hadir buat itu semua.\nGratis untuk mulai → taptiptup.web.id\n\nRT kalau bermanfaat! 🙏` },
//       { platform: "Facebook / Komunitas", text: `Buat semua streamer di grup ini —\n\nKalau kalian cari platform Dukungan yang:\n• Buatan Indonesia (paham ekosistem kita)\n• Potongan paling kecil (3.5%)\n• Ada fitur komunitas streamer\n• Setup simpel dan cepat\n\nTapTipTup jawabannya. Saya udah coba dan rekomendasinya 10/10 untuk streamer lokal.\n\nCoba gratis sekarang di taptiptup.web.id 🙏` }
//     ]
//   },
// };

// // Tambahkan komponen ini di file yang sama, setelah SharePromo dan sebelum export default

// // ─── DATA FAQ ───────────────────────────────────────────────────────────────
// const FAQ_DATA = [
//   {
//     q: "Saweria itu apa? Bedanya sama TapTipTup?",
//     a: "Saweria adalah platform Dukungan lokal yang sudah ada lebih dulu. TapTipTup hadir dengan potongan lebih kecil — hanya 3.5% — dibanding Saweria yang memotong 5%. Fitur kami juga lebih lengkap: Auto-inject OBS, leaderboard, poll live, subathon timer, dan sound tier kustom",
//   },
//   {
//     q: "Apakah saya bisa menggunakan TapTipTup tanpa live streaming?",
//     a: "Tentu bisa! Dukungan masuk ke akun kamu meskipun kamu tidak sedang live. Semua riwayat Dukungan bisa dicek di menu Transaksi kapan saja",
//   },
//   {
//     q: "Platform live streaming apa saja yang bisa diintegrasikan?",
//     a: "TapTipTup terintegrasi dengan semua software broadcasting yang mendukung Browser Source, seperti OBS Studio dan Streamlabs OBS (SLOBS). Bisa dipakai untuk YouTube Live, TikTok Live, Twitch, Facebook Gaming, dan Instagram Live",
//   },
//   {
//     q: "Berapa minimal Dukungan dan minimal penarikan dana?",
//     a: "Minimal Dukungan adalah Rp 1.000. Minimal penarikan dana adalah Rp 20.000. Biaya penarikan hanya Rp 4.000 — lebih murah dari platform lain",
//   },
//   {
//     q: "Berapa lama proses konfirmasi Dukungan sampai bisa dicairkan?",
//     a: "Memakan waktu 2 hari kerja untuk konfirmasi oleh Payment Gateway. Setelah itu saldo bertambah dan siap dicairkan. Contoh: Dukungan masuk 10 Januari jam 12.00 WIB, dana bisa dicairkan 12 Januari jam 12.00 WIB",
//   },
//   {
//     q: "Apakah dana Dukungan yang sudah dikirim bisa ditarik kembali?",
//     a: "Tidak. Dana Dukungan yang sudah dikirimkan tidak dapat ditarik kembali. Pastikan kamu sudah yakin sebelum mengirim Dukungan",
//   },
//   {
//     q: "Biaya apa saja yang dipotong dari Dukungan yang masuk?",
//     a: "Potongan platform TapTipTup hanya 3.5% dari setiap Dukungan. Biaya penarikan semua metode hanya sebesar Rp 4.000 saja. Tidak ada biaya tersembunyi lainnya",
//   },
//   {
//     q: "Bagaimana cara memasang overlay TapTipTup di OBS?",
//     a: "Masuk ke dashboard, salin URL overlay yang tersedia, lalu tambahkan sebagai Browser Source di OBS Studio. Prosesnya tidak lebih dari 5 menit. Tersedia video tutorial lengkap di halaman tutorial kami",
//   },
// ];

// const THEMES2 = [
//   { id: "modern",  label: "Taptip 1" },
//   // { id: "minimal", label: "Taptip 2" },
//   { id: "smooth",  label: "Taptip 3" },
//   { id: "gifCard", label: "Pop Card" },
// ];
 
// const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
// const ANIM_OPTIONS = [
//   { id: "bounce", label: "Bounce" },
//   { id: "slide",  label: "Slide"  },
//   { id: "fade",   label: "Fade"   },
// ];
 
// const PRESETS = [
//   { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
//   { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
//   { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
// ];
 
// const DEMO_DONORS = [
//   { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
//   { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
//   { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
//   { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
// ];
 
// const ANIM_VARIANTS = {
//   bounce: {
//     initial: { scale: 0.5, opacity: 0 },
//     animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
//     exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
//   },
//   slide: {
//     initial: { x: -60, opacity: 0 },
//     animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
//     exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
//   },
//   fade: {
//     initial: { y: -18, opacity: 0 },
//     animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
//     exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
//   },
// };

// const MEDIA_PRESETS = [
//   { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
//   { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
//   { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
//   { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
// ];

// function detectMediaType(url) {
//   if (!url) return 'image';
//   if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
//   if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
//   return 'image';
// }

// function getYouTubeEmbedUrl(url) {
//   const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
//   const id = match ? match[1] : '';
//   return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
// }

//  // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
// function AlertPreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;  // ← tambah ini
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const settings = {
//     theme:           cfg.theme,
//     primaryColor:    cfg.bg,
//     highlightColor:  cfg.hl,
//     textColor:       cfg.tx,
//     customIcon:      cfg.icon,
//     borderColor:     cfg.hl + "40",
//     progressBarColor: cfg.hl,
//     showTimestamp:   false,
//   };

//   const hl = settings.highlightColor;
//   const fg = settings.textColor;
//   const bg = settings.primaryColor;

//   const renderIconPreview = (icon) => {
//     if (!icon) return "❤️";
//     if (icon.startsWith("http") || icon.startsWith("/")) {
//       return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
//     }
//     return icon;
//   };

//   const scanlineStyle = {
//     position: "absolute", inset: 0,
//     backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
//     pointerEvents: "none", zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;
//   const dimBorder   = `1px solid ${hl}40`;

//   // ── MODERN ──────────────────────────────────────────────────────────────────
//   const modernInner = (
//     <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
//       <div style={scanlineStyle} />
//       <div style={{
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         background: hl + "18", borderBottom: pixelBorder,
//         padding: "7px 14px", position: "relative", zIndex: 2,
//       }}>
//         <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
//           {["#ff4444", "#ffaa00", hl].map((c, i) => (
//             <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
//           ))}
//         </div>
//       </div>
//       <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
//           <div style={{ flex: 1, minWidth: 0 }}>
//             <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
//               {donor.name}
//             </div>
//           </div>
//           <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
//             {renderIconPreview(settings.customIcon)}
//           </div>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
//           Rp {donor.amount.toLocaleString("id-ID")}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
//           <div style={{ display: "flex", gap: 3 }}>
//             {Array.from({ length: 8 }).map((_, i) => (
//               <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   const minimalInner = (
//     <div style={{ position: "relative", overflow: "hidden" }}>
//       <div style={scanlineStyle} />
//       <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
//           <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </span>
//         </div>
//         <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
//           {donor.name}
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   const smoothInner = (
//     <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
//         <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
//         <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
//           {renderIconPreview(settings.customIcon)}
//         </div>
//       </div>
//       <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
//       <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
//         Rp {donor.amount.toLocaleString("id-ID")}
//       </div>
//       {donor.msg && (
//         <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
//       )}
//       <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
//       </div>
//     </div>
//   );

//   // ── GIF CARD ──────────────────────────────────────────────────────────────────
//   const gifCardInner = (
//     <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
//       <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
//         {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
//           <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
//         ) : (
//           <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
//         )}
//       </div>
//       <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
//             {donor.name} mengirim
//           </div>
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//             Rp {donor.amount.toLocaleString("id-ID")}
//           </div>
//         </div>
//         {donor.msg && (
//           <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
//             {donor.msg}
//           </div>
//         )}
//         <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
//           <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
//         </div>
//       </div>
//     </div>
//   );

//   const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

//   const cardStyle = {
//     backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
//     color: fg,
//     borderRadius: 24,
//     width: "100%",
//     maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//     border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
//   };

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={animKey + "-" + cfg.theme + "-" + cfg.anim}
//         initial={variants.initial}
//         animate={variants.animate}
//         exit={variants.exit}
//         style={cardStyle}
//       >
//         {innerMap[settings.theme] ?? modernInner}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// // ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
// function MediaSharePreview({ cfg, animKey }) {
//   const isMobile = window.innerWidth < 800;
//   const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
//   const hl = cfg.hl;
//   const fg = cfg.tx;
//   const bg = cfg.bg;
//   const monospace = "'Inter', 'Courier New', monospace";
//   const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
//   const mType = detectMediaType(mediaUrl);

//   // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
//   const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

//   const scanlineStyle = {
//     position: 'absolute', inset: 0,
//     backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
//     pointerEvents: 'none', zIndex: 1,
//   };
//   const pixelBorder = `2px solid ${hl}`;

//   const MediaBlock = () => (
//     <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
//       {mType === 'youtube' ? (
//         <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
//           allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//       ) : (
//         <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//       )}
//     </div>
//   );

//   const wrapperBase = {
//     backgroundColor: bg, color: fg,
//     width: '100%',
//     overflow: 'hidden',
//   };

//   const theme = cfg.theme || 'modern';

//   // ── GIF CARD ──────────────────────────────────────────────────────────────
//   if (theme === 'gifCard') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
//           <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
//             {mType === 'youtube' ? (
//               <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
//             ) : (
//               <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             )}
//           </div>
//           <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
//                 {donor.name} mengirim
//               </div>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </div>
//             </div>
//             {donor.msg && (
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── SMOOTH ──────────────────────────────────────────────────────────────────
//   if (theme === 'smooth') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
//           <MediaBlock />
//           <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//             <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
//               <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
//               <span> mengirim </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MINIMAL ──────────────────────────────────────────────────────────────────
//   if (theme === 'minimal') {
//     return (
//       <AnimatePresence mode="wait">
//         <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
//           initial={variants.initial} animate={variants.animate} exit={variants.exit}
//           style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//           <div style={scanlineStyle} />
//           <MediaBlock />
//           <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//             <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
//               <span style={{ fontWeight: 500 }}>{donor.name} - </span>
//               <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
//                 Rp {donor.amount.toLocaleString('id-ID')}
//               </span>
//             </div>
//             {donor.msg && (
//               <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
//                 {donor.msg}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: '60%', background: hl }} />
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     );
//   }

//   // ── MODERN (default) ─────────────────────────────────────────────────────────
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div key={animKey + '-media-modern-' + cfg.anim}
//         initial={variants.initial} animate={variants.animate} exit={variants.exit}
//         style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
//         <div style={scanlineStyle} />
//         <MediaBlock />
//         <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//           <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
//             <span style={{ fontWeight: 500 }}>{donor.name}</span>
//             <span> mengirim </span>
//             <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
//               Rp {donor.amount.toLocaleString('id-ID')}
//             </span>
//           </div>
//           {donor.msg && (
//             <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
//               {donor.msg}
//             </div>
//           )}
//           <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//             <div style={{ height: '100%', width: '60%', background: hl }} />
//           </div>
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }
 
// function ColorRow({ label, colorKey, value, onChange }) {
//   const handleHex = (e) => {
//     const v = e.target.value;
//     if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
//   };
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//       <div style={{ position: "relative", width: 38, height: 38, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(0,0,0,.15)", flexShrink: 0, background: value }}>
//         <input type="color" value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)}
//           style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
//       </div>
//       <span className="md:w-max 2xl:w-[100px] w-[70px]" style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#1e3a5f", textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</span>
//       <input value={value} onChange={handleHex}
//         style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#0d2b45", background: "rgba(0,0,0,.07)", border: "1px solid rgba(0,0,0,.15)", borderRadius: 6, padding: "8px 8px", height: 38, width: "81%", outline: "none" }}
//         maxLength={9} />
//     </div>
//   );
// }
 
// export function OverlayCustomizer({ C }) {
//   const [cfg, setCfg] = useState({
//     theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
//     icon: "❤️", anim: "bounce",
//     mediaUrl: MEDIA_PRESETS[0].url, // ← tambahan untuk Media Share
//   });
//   const isMobile = window.innerWidth < 800;
//   const [animKey, setAnimKey] = useState(0);
//   const [donorLabel, setDonorLabel] = useState(1);
//   const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare" ← tambahan

//   const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
 
//   const fire = () => {
//     setAnimKey(k => k + 1);
//     setDonorLabel(l => (l % DEMO_DONORS.length) + 1);
//   };
 
//   useEffect(() => { fire(); }, []);
 
//   const obsGridStyle = {
//     position: "absolute", inset: 0, pointerEvents: "none",
//     backgroundImage: "linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)",
//     backgroundSize: "40px 40px",
//   };
 
//   const sectionLabel = {
//     fontFamily: "'Space Mono',monospace", fontSize: 12, letterSpacing: ".1em",
//     textTransform: "uppercase", color: "#1e3a5f", marginBottom: 10, display: "block",
//     fontWeight: 700,
//   };
 
//   const ctrlCard = {
//     background: "rgba(255,255,255,0.45)",
//     border: "1px solid rgba(255,255,255,0.7)",
//     borderRadius: 12,
//     padding: "2px 16px",
//     display: "flex",
//     flexDirection: "column",
//     gap: 14,
//   };
 
//   return (
//     <section className="bg-blue-900 relative overflow-hidden md:!pb-[80px] !pb-[56px]" style={{ padding: "64px 0 80px" }}>
//       <div className="select-none hidden md:flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="overlay-cust-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#overlay-cust-grid)" />
//         </svg>
//       </div>

//       {/* Galaxy Stars Decoration (Mobile only) */}
//       <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//           {Array.from({ length: 60 }).map((_, i) => (
//             <circle
//               key={i}
//               cx={`${Math.random() * 100}%`}
//               cy={`${Math.random() * 100}%`}
//               r={Math.random() * 1.4 + 0.3}
//               fill="white"
//               opacity={Math.random() * 0.6 + 0.15}
//               style={{
//                 animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                 animationDelay: `${Math.random() * 3}s`,
//               }}
//             />
//           ))}
//         </svg>

//         {/* Aurora blob kecil untuk mobile */}
//         <div
//           className="aurora-blob"
//           style={{
//             top: "-15%",
//             left: "-20%",
//             width: "70vw",
//             height: "70vw",
//             background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//             animationDuration: "16s",
//           }}
//         />
//         <div
//           className="aurora-blob"
//           style={{
//             bottom: "-10%",
//             right: "-25%",
//             width: "65vw",
//             height: "65vw",
//             background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//             animationDuration: "22s",
//             animationDelay: "-4s",
//           }}
//         />
//       </div>
 
//       <div className="md:w-[83vw] w-[90vw]" style={{ position: "relative", zIndex: 10, margin: "0 auto" }}>

//         <Reveal style={{ textAlign: "center", marginBottom: 48 }}>
//           <Kicker C={C}>Kustomisasi Overlay</Kicker>
//           <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,7vw,80px)", lineHeight: 1.05, letterSpacing: "0.01em", color: "white", marginBottom: 14 }}>
//             DESAIN OVERLAY <span style={{ color: "azure" }}>SESUKAMU</span>
//           </h2>
//         </Reveal>

//         {/* Tab switch Alert / Media Share */}
//         <div className="md:flex grid grid-cols-2 gap-3 md:gap-4" style={{ justifyContent: "center", marginBottom: 24 }}>
//           {[
//             { id: "alert", label: "💬 Alert Dukungan" },
//             { id: "mediaShare", label: "🖼️ Media Share" },
//           ].map(m => (
//             <button key={m.id} 
//               className="  text-slate-900 dark:text-white 
//                               -translate-y-[3px] translate-x-[-3px]
//                               [box-shadow:4px_6px_0_#f1f5f9]
//                               dark:[box-shadow:4px_4px_0_#99a3b1]
//                               hover:translate-y-0 hover:translate-x-0
//                               border border-slate-300
//                               hover:[box-shadow:0_0_0_#f1f5f9]
//                               dark:hover:[box-shadow:0_0_0_#94a3b8]
//                               active:translate-y-[2px] active:translate-x-[2px]
//                               active:[box-shadow:none]
//                               active:bg-slate-300 dark:active:bg-slate-800"
//               onClick={() => setPreviewMode(m.id)}
//               style={{
//                 padding: "12px 20px", 
//                 borderRadius: 12,
//                 minWidth: isMobile ? '100%' : 170,
//                 border: previewMode === m.id ? "2px solid azure" : "1.5px solid rgba(255,255,255",
//                 background: previewMode === m.id ? "azure" : "#162556",
//                 color: previewMode === m.id ? "#0d2b45" : "rgba(255,255,255,.7)",
//                 fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                 cursor: "pointer", transition: "all .15s",
//               }}>
//               {m.label}
//             </button>
//           ))}
//         </div>
 
//         <div className="overlay-builder-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
 
//           {/* ── KIRI: Controls ── */}
//           <Reveal x={-40} y={0} delay={0.05} className='md:!p-[16px] !p-[4px] !py-[17px] md:!w-full !w-[90vw]' style={{ background: "azure", borderRadius: 14, display: "flex", flexDirection: "column", gap: 12 }}>
 
//             {/* Tema */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Tema Alert</span>
//               <div className="grid-cols-1 md:grid-cols-3" style={{ display: "grid", gap: 8 }}>
//                 {THEMES2.map(t => (
//                   <button key={t.id} onClick={() => upd("theme", t.id)}
//                     style={{
//                       padding: "10px 8px", borderRadius: 8,
//                       border: cfg.theme === t.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                       background: cfg.theme === t.id ? "#0d2b45" : "rgba(255,255,255,.6)",
//                       color: cfg.theme === t.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 12,
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {t.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {/* Warna */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Warna Alert</span>
//               <div className="grid md:grid-cols-3 grid-cols-1" style={{ gap: 10, width: "100%" }}>
//                 <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
//                 <ColorRow label="Highlights"  colorKey="hl" value={cfg.hl} onChange={upd} />
//                 <ColorRow label="TextColors"       colorKey="tx" value={cfg.tx} onChange={upd} />
//               </div>
//               <div style={{ height: 1, background: "rgba(0,0,0,.1)", margin: "4px 0" }} />
//               <span style={{ ...sectionLabel, marginBottom: 8 }}>Preset Warna</span>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
//                 {PRESETS.map(p => (
//                   <button key={p.label} onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}
//                     style={{
//                       padding: "8px 6px", borderRadius: 8,
//                       border: `1.5px solid ${p.hl}80`,
//                       background: p.bg, color: p.hl,
//                       fontFamily: "'Space Mono',monospace", fontSize: 9,
//                       letterSpacing: ".05em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s",
//                     }}>
//                     {p.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
 
//             {previewMode === "alert" ? (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Icon Alert</span>
//                 <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
//                   {ICONS.map(ic => (
//                     <button key={ic} onClick={() => upd("icon", ic)}
//                       style={{
//                         padding: "8px 4px", borderRadius: 8, fontSize: 18, textAlign: "center",
//                         border: cfg.icon === ic ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                         background: cfg.icon === ic ? "#0d2b45" : "rgba(255,255,255,.5)",
//                         cursor: "pointer", transition: "all .15s",
//                       }}>
//                       {ic}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div style={ctrlCard}>
//                 <span style={sectionLabel}>Pilih Media</span>
//                 <div className="md:!grid-cols-4 !grid-cols-2" style={{ display: "grid", gap: 8 }}>
//                   {MEDIA_PRESETS.map(m => (
//                     <button key={m.url} onClick={() => upd("mediaUrl", m.url)}
//                       className="h-[96px] w-full"
//                       style={{
//                         borderRadius: 10, overflow: "hidden", position: "relative",
//                         border: cfg.mediaUrl === m.url ? "2.5px solid #0d2b45" : "1.5px solid rgba(0,0,0,.15)",
//                         cursor: "pointer", padding: 0, background: "#000", aspectRatio: "1/1",
//                       }}>
//                       {m.type === "youtube" ? (
//                         <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", fontSize: 22 }}>▶️</div>
//                       ) : (
//                         <img src={m.url} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
//                       )}
//                       <span style={{
//                         position: "absolute", bottom: 0, left: 0, right: 0,
//                         background: "rgba(0,0,0,.6)", color: "#fff",
//                         fontSize: 9, fontFamily: "'Space Mono',monospace",
//                         textAlign: "center", padding: "3px 0",
//                       }}>
//                         {m.label}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
 
//             {/* Animasi */}
//             <div style={ctrlCard}>
//               <span style={sectionLabel}>Animasi Masuk</span>
//               <div style={{ display: "flex", gap: 8 }}>
//                 {ANIM_OPTIONS.map(a => (
//                   <button key={a.id} onClick={() => upd("anim", a.id)}
//                     style={{
//                       flex: 1, padding: "9px 8px", borderRadius: 8,
//                       border: cfg.anim === a.id ? "2px solid #0d2b45" : "1.5px solid rgba(0,0,0,.12)",
//                       background: cfg.anim === a.id ? "#0d2b45" : "rgba(255,255,255,.5)",
//                       color: cfg.anim === a.id ? "azure" : "#1e3a5f",
//                       fontFamily: "'Space Mono',monospace", fontSize: 10,
//                       letterSpacing: ".06em", textTransform: "uppercase",
//                       cursor: "pointer", transition: "all .15s", fontWeight: 700,
//                     }}>
//                     {a.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
 
//           {/* ── KANAN: Preview OBS ── */}
//           <Reveal x={40} y={0} delay={0.15} className="h-full md:!bg-[rgba(0,0,0,.25)] !bg-transparent" style={{ borderRadius: 14, overflow: "hidden", position: "sticky", top: 100 }}>
//             <div className="md:!bg-[azure] !bg-transparent" style={{ 
//               position: "relative", 
//               height: '100%', 
//               display: "flex", 
//               alignItems: "center", 
//               justifyContent: "center", 
//               overflow: "hidden" 
//             }}>
//               <div className="md:flex hidden" style={obsGridStyle} />
//               <div style={{ 
//                 position: "relative", 
//                 zIndex: 10, 
//                 width: "100%",      // ← tambah ini
//                 maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
//               }}>
//                 {previewMode === "alert"
//                   ? <AlertPreview cfg={cfg} animKey={animKey} />
//                   : <MediaSharePreview cfg={cfg} animKey={animKey} />}
//               </div>
//             </div>
//           </Reveal>
//         </div>
 
//         {/* CTA */}
//         <div style={{ textAlign: "center", marginTop: 48 }}>
//           <a href="/register"
//             className="
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:translate-y-0 hover:translate-x-0
//             border border-slate-300
//             bg-[#162556]
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//             rounded-xl hover:bg-blue-800 active:scale-[0.98] text-[azure] select-none"
//             style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", padding: "16px 46px", border: "1px solid azure", cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "all .2s" }}>
//             Mulai Kustomisasi Gratis
//           </a>
//         </div>
//       </div>
 
//       <style>{`
//         @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
//         @media (max-width: 768px) { .overlay-builder-grid { grid-template-columns: 1fr !important; } }
//       `}</style>
//     </section>
//   );
// }
 
// /* ─────────────────────────────────────────
//    ROOT
// ───────────────────────────────────────── */
// export default function TapTipTup() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [trigger, setTrigger] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   // Inisialisasi dari localStorage atau preferensi sistem
//   const [isDark, setIsDark] = useState(() => {
//     try {
//       const saved = localStorage.getItem("taptiptup-theme");
//       if (saved !== null) return saved === "dark";
//     } catch {}
//     return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
//   });

//   const C = isDark ? THEMES.dark : THEMES.light;

//   // Modal Intro Logic
//   useEffect(() => {
//     setShowModal(true);
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setTrigger(true);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const closeModal = () => {
//     setShowModal(false);
//     localStorage.setItem("hasSeenIntro", "true");
//   };

//   function handleToggleTheme() {
//     setIsDark(prev => {
//       const next = !prev;
//       try { localStorage.setItem("taptiptup-theme", next ? "dark" : "light"); } catch {}
//       return next;
//     });
//   }

//   return (
//     <div
//       className="select-none overflow-hidden w-[100vw]"
//       style={{
//         minHeight: "100vh",
//         background: 'white',
//         color: C.text,
//         fontFamily: "'Space Grotesk', sans-serif",
//         overflowX: "hidden",
//         transition: "background 0.4s, color 0.4s",
//       }}
//     >
//       <style>{buildGlobalStyles(C)}</style>
//       <div className="md:flex hidden">
//         <Marquee C={C} />
//       </div>
//       <Hero C={C} isDark={isDark} />
//       <FeeComparison C={C} /> 
//       <OverlayCustomizer C={C} /> 
//       <NominalSection C={C} />
//       <OverlayCustom C={C} />
      
//       <section className="w-screen md:!min-h-[70vh] !pb-20 !pt-0 md:!pt-14 flex flex-col justify-center items-center bg-blue-900 !px-[20px] gap-6 relative overflow-hidden">

//         {/* Galaxy Stars Decoration (Mobile only) */}
//         <div className="select-none flex md:hidden absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
//             {Array.from({ length: 60 }).map((_, i) => (
//               <circle
//                 key={i}
//                 cx={`${Math.random() * 100}%`}
//                 cy={`${Math.random() * 100}%`}
//                 r={Math.random() * 1.4 + 0.3}
//                 fill="white"
//                 opacity={Math.random() * 0.6 + 0.15}
//                 style={{
//                   animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
//                   animationDelay: `${Math.random() * 3}s`,
//                 }}
//               />
//             ))}
//           </svg>

//           {/* Aurora blob kecil untuk mobile */}
//           <div
//             className="aurora-blob"
//             style={{
//               top: "-15%",
//               left: "-20%",
//               width: "70vw",
//               height: "70vw",
//               background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
//               animationDuration: "16s",
//             }}
//           />
//           <div
//             className="aurora-blob"
//             style={{
//               bottom: "-10%",
//               right: "-25%",
//               width: "65vw",
//               height: "65vw",
//               background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)",
//               animationDuration: "22s",
//               animationDelay: "-4s",
//             }}
//           />
//         </div>

//         <div className="select-none flex absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
//           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//             <defs>
//               <pattern id="crossgrid" width="40" height="40" patternUnits="userSpaceOnUse">
//                 <path
//                   d="M 40 0 L 0 0 0 40"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.4)"
//                   strokeWidth="0.5"
//                 />
//               </pattern>
//             </defs>
//             <rect width="100%" height="100%" fill="url(#crossgrid)" />
//           </svg>
//         </div>
//         {/* Animasi love TikTok */}
//         <style>{`
//           @keyframes floatUp {
//             0%   { transform: translateY(0) scale(0.5) rotate(var(--rot)); opacity: 0; }
//             10%  { opacity: 1; }
//             80%  { opacity: 0.8; }
//             100% { transform: translateY(-130vh) scale(1.2) rotate(calc(var(--rot) + 20deg)); opacity: 0; }
//           }
//           .love-float {
//             position: absolute;
//             bottom: -40px;
//             animation: floatUp var(--dur) ease-in infinite;
//             animation-delay: var(--delay);
//             pointer-events: none;
//             user-select: none;
//             z-index: 1;
//             font-size: var(--size);
//             filter: drop-shadow(0 0 4px rgba(255,100,150,0.6));
//           }
//         `}</style>

//         {[
//           { left: "3.5%",  size: "30px", dur: "4.2s", delay: "0s",    rot: "-12deg", emoji: "❤️" },
//           { left: "8%",  size: "30px", dur: "5.1s", delay: "0.8s",  rot: "8deg",   emoji: "🔁" },
//           { left: "14%", size: "30px", dur: "3.8s", delay: "1.5s",  rot: "-5deg",  emoji: "❤️" },
//           { left: "20%", size: "30px", dur: "6.0s", delay: "0.3s",  rot: "15deg",  emoji: "🔁" },
//           { left: "27%", size: "30px", dur: "4.5s", delay: "2.1s",  rot: "-20deg", emoji: "❤️" },
//           { left: "33.5%", size: "30px", dur: "5.5s", delay: "1.0s",  rot: "6deg",   emoji: "🔁" },
//           { left: "40%", size: "30px", dur: "4.8s", delay: "0.5s",  rot: "-10deg", emoji: "❤️" },
//           { left: "47%", size: "30px", dur: "3.6s", delay: "1.8s",  rot: "18deg",  emoji: "🔁" },
//           { left: "54%", size: "30px", dur: "5.2s", delay: "0.2s",  rot: "-8deg",  emoji: "❤️" },
//           { left: "61%", size: "30px", dur: "4.0s", delay: "2.5s",  rot: "12deg",  emoji: "🔁" },
//           { left: "68%", size: "30px", dur: "5.8s", delay: "0.9s",  rot: "-15deg", emoji: "❤️" },
//           { left: "74%", size: "30px", dur: "3.9s", delay: "1.3s",  rot: "5deg",   emoji: "🔁" },
//           { left: "80%", size: "30px", dur: "6.2s", delay: "0.6s",  rot: "-18deg", emoji: "❤️" },
//           { left: "86%", size: "30px", dur: "4.3s", delay: "2.0s",  rot: "10deg",  emoji: "🔁" },
//           { left: "91%", size: "30px", dur: "5.0s", delay: "0.4s",  rot: "-6deg",  emoji: "❤️" },
//           { left: "96%", size: "30px", dur: "4.7s", delay: "1.6s",  rot: "14deg",  emoji: "🔁" },
//           { left: "5%",  size: "30px", dur: "5.3s", delay: "3.0s",  rot: "9deg",   emoji: "❤️" },
//           { left: "11%", size: "30px", dur: "4.1s", delay: "3.5s",  rot: "-11deg", emoji: "🔁" },
//           { left: "24%", size: "30px", dur: "6.4s", delay: "2.8s",  rot: "16deg",  emoji: "❤️" },
//           { left: "37%", size: "30px", dur: "3.7s", delay: "3.2s",  rot: "-7deg",  emoji: "🔁" },
//           { left: "50%", size: "30px", dur: "5.6s", delay: "2.4s",  rot: "20deg",  emoji: "❤️" },
//           { left: "63.5%", size: "30px", dur: "4.4s", delay: "3.8s",  rot: "-14deg", emoji: "🔁" },
//           { left: "76%", size: "30px", dur: "5.9s", delay: "1.1s",  rot: "7deg",   emoji: "❤️" },
//           { left: "89%", size: "30px", dur: "4.6s", delay: "2.7s",  rot: "-9deg",  emoji: "🔁" },
//         ].map((item, i) => (
//           <span
//             key={i}
//             className="love-float"
//             style={{
//               left: item.left,
//               "--size": item.size,
//               "--dur": item.dur,
//               "--delay": item.delay,
//               "--rot": item.rot,
//             }}
//           >
//             {item.emoji}
//           </span>
//         ))}
//         {/* Judul */}
//         <Reveal className="text-center" style={{ zIndex: 2 }}>
//           <Kicker C={C}>Setup Cepat</Kicker>
//           <BigTitle C={C}>
//             LIVE BARENG{" "}
//             <span style={{ color: C.lime }}>TAPTIPTUP</span>
//           </BigTitle>
//         </Reveal>

//         <Reveal delay={0.15} y={60} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
//           <video className="!w-[90vw] rounded-xl md:!w-[80vw] h-[100%] !border !p-4 !border-white" src="/live2.mp4" autoPlay muted loop playsInline />
//         </Reveal>
//       </section>

//       <SuggestionForm C={C} />

//       {/* ===== FOOTER ===== */}
//      <footer className="text-center flex justify-center gap-8 items-center w-full px-0 !pt-[20px] !pb-[0px] md:!pt-[90px] md:!pb-[60px]" 
//         style={{
//           background: "#0a0f1e",
//           borderTop: `1px solid rgba(255,255,255,0.08)`,
//         }}>

//         <div className="w-full md:max-w-max md:!pb-[0px] !pb-5.5 text-center flex  justify-center items-center">
//           {/* Kolom 1 — Brand */}
//           <div className="w-full flex items-center justify-center md:pt-0 !pt-[1.5px] md:justify-between mx-auto text-center text-[11px] md:text-[12px]">
//             <div 
//             style={{
//               fontFamily: "'Space Mono', sans-serif",
//               color: "white",
//             }}>
//               SIARAN LANGSUNG PAKAI TAPTIPTUP
//             </div>
//           </div>
//         </div>
       
//         {/* Bottom bar */}
//         <div className="md:flex hidden" style={{
//           justifyContent: "space-center", alignItems: "center"
//         }}>
//           <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.06em" }}>
//             2026 taptiptup.web.id — All Rights Reserved
//           </span>
//         </div>
        
//         <a href="/privacy-policy" className="md:block hidden" style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "white", letterSpacing: "0.1em", textDecoration: "none" }}>
//           KEBIJAKAN PRIVASI TAPTIPTUP
//         </a>

//       </footer>
//     </div>
//   );
// }





import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SuggestionForm from "../components/FormSuggestion";

// Cek berkala di situs resmi tiap platform sebelum dipublikasikan
const FEES = [
  { name: "Sociabuzz", donate: "5%", wd: "Rp 4.500" },
  { name: "TapTipTup", donate: "3,5%", wd: "Rp 4.000", us: true },
  { name: "TipTap", donate: "3%", wd: "Rp 6.500" },
];

const STATS = [
  { value: "3,5%", label: "Potongan per dukungan" },
  { value: "Rp 1rb", label: "Minimal dukungan" },
  { value: "Rp 4rb", label: "Biaya penarikan" },
];

const MODES = [
  { tag: "Nominal", title: "Ketik berapa saja", desc: "Penonton bebas menentukan jumlahnya", sample: "Rp 1.275.000" },
  { tag: "Item / Gift", title: "Kirim hadiah", desc: "Diamond, Sushi, Roket, Mahkota, dan lainnya", sample: "💎 × 5" },
];

const FEATURES = [
  ["Kustom tema & warna", "Ubah warna, font, dan animasi sesuai brand stream-mu."],
  ["Suara per nominal", "Atur sound berbeda untuk tiap tier dukungan."],
  ["Posisi & ukuran bebas", "Geser posisi alert, goal bar, dan leaderboard dari dashboard."],
];

const PLATFORMS = ["OBS Studio", "Streamlabs", "YouTube", "TikTok", "Twitch", "Facebook Gaming", "Instagram"];

function Reveal({ children, delay = 0, y = 40, x = 0, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Kicker({ children, C }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
      color: C.lime, marginBottom: 16, display: "block",
    }}>
      {children}
    </span>
  );
}

const THEMES2 = [
  { id: "modern",  label: "Taptip 1" },
  // { id: "minimal", label: "Taptip 2" },
  { id: "smooth",  label: "Taptip 3" },
  { id: "gifCard", label: "Pop Card" },
];
 
const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
const ANIM_OPTIONS = [
  { id: "bounce", label: "Bounce" },
  { id: "slide",  label: "Slide"  },
  { id: "fade",   label: "Fade"   },
];
 
const PRESETS = [
  { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
  { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
  { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
];
 
const DEMO_DONORS = [
  { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
  { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
  { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
  { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
];
 
const ANIM_VARIANTS = {
  bounce: {
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
    exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
  },
  slide: {
    initial: { x: -60, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
    exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
  },
  fade: {
    initial: { y: -18, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
    exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
  },
};

const MEDIA_PRESETS = [
  { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
  { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
  { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
  { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
];

function detectMediaType(url) {
  if (!url) return 'image';
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
  return 'image';
}

function getYouTubeEmbedUrl(url) {
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  const id = match ? match[1] : '';
  return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
}

 // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
function AlertPreview({ cfg, animKey }) {
  const isMobile = window.innerWidth < 800;  // ← tambah ini
  const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
  const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

  const settings = {
    theme:           cfg.theme,
    primaryColor:    cfg.bg,
    highlightColor:  cfg.hl,
    textColor:       cfg.tx,
    customIcon:      cfg.icon,
    borderColor:     cfg.hl + "40",
    progressBarColor: cfg.hl,
    showTimestamp:   false,
  };

  const hl = settings.highlightColor;
  const fg = settings.textColor;
  const bg = settings.primaryColor;

  const renderIconPreview = (icon) => {
    if (!icon) return "❤️";
    if (icon.startsWith("http") || icon.startsWith("/")) {
      return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
    }
    return icon;
  };

  const scanlineStyle = {
    position: "absolute", inset: 0,
    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
    pointerEvents: "none", zIndex: 1,
  };
  const pixelBorder = `2px solid ${hl}`;
  const dimBorder   = `1px solid ${hl}40`;

  // ── MODERN ──────────────────────────────────────────────────────────────────
  const modernInner = (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
      <div style={scanlineStyle} />
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: hl + "18", borderBottom: pixelBorder,
        padding: "7px 14px", position: "relative", zIndex: 2,
      }}>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {["#ff4444", "#ffaa00", hl].map((c, i) => (
            <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
              {donor.name}
            </div>
          </div>
          <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
            {renderIconPreview(settings.customIcon)}
          </div>
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
          Rp {donor.amount.toLocaleString("id-ID")}
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ── MINIMAL ──────────────────────────────────────────────────────────────────
  const minimalInner = (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <div style={scanlineStyle} />
      <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
            Rp {donor.amount.toLocaleString("id-ID")}
          </span>
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
          {donor.name}
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
          <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
        </div>
      </div>
    </div>
  );

  // ── SMOOTH ──────────────────────────────────────────────────────────────────
  const smoothInner = (
    <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
        <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
        <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
          {renderIconPreview(settings.customIcon)}
        </div>
      </div>
      <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
      <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
        Rp {donor.amount.toLocaleString("id-ID")}
      </div>
      {donor.msg && (
        <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
      )}
      <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
      </div>
    </div>
  );

  // ── GIF CARD ──────────────────────────────────────────────────────────────────
  const gifCardInner = (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
        {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
          <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
        ) : (
          <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
        )}
      </div>
      <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
            {donor.name} mengirim
          </div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
            Rp {donor.amount.toLocaleString("id-ID")}
          </div>
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
          <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
        </div>
      </div>
    </div>
  );

  const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

  const cardStyle = {
    backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
    color: fg,
    borderRadius: 24,
    width: "100%",
    maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
    border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={animKey + "-" + cfg.theme + "-" + cfg.anim}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        style={cardStyle}
      >
        {innerMap[settings.theme] ?? modernInner}
      </motion.div>
    </AnimatePresence>
  );
}

// ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
function MediaSharePreview({ cfg, animKey }) {
  const isMobile = window.innerWidth < 800;
  const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
  const hl = cfg.hl;
  const fg = cfg.tx;
  const bg = cfg.bg;
  const monospace = "'Inter', 'Courier New', monospace";
  const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
  const mType = detectMediaType(mediaUrl);

  // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
  const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

  const scanlineStyle = {
    position: 'absolute', inset: 0,
    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
    pointerEvents: 'none', zIndex: 1,
  };
  const pixelBorder = `2px solid ${hl}`;

  const MediaBlock = () => (
    <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
      {mType === 'youtube' ? (
        <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
          allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
      ) : (
        <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      )}
    </div>
  );

  const wrapperBase = {
    backgroundColor: bg, color: fg,
    width: '100%',
    overflow: 'hidden',
  };

  const theme = cfg.theme || 'modern';

  // ── GIF CARD ──────────────────────────────────────────────────────────────
  if (theme === 'gifCard') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
          <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
            {mType === 'youtube' ? (
              <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
            ) : (
              <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
          <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
                {donor.name} mengirim
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
                Rp {donor.amount.toLocaleString('id-ID')}
              </div>
            </div>
            {donor.msg && (
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── SMOOTH ──────────────────────────────────────────────────────────────────
  if (theme === 'smooth') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
          <MediaBlock />
          <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
              <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
              <span> mengirim </span>
              <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
            </div>
            {donor.msg && (
              <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── MINIMAL ──────────────────────────────────────────────────────────────────
  if (theme === 'minimal') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
          <div style={scanlineStyle} />
          <MediaBlock />
          <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
            <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
              <span style={{ fontWeight: 500 }}>{donor.name} - </span>
              <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
                Rp {donor.amount.toLocaleString('id-ID')}
              </span>
            </div>
            {donor.msg && (
              <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── MODERN (default) ─────────────────────────────────────────────────────────
  return (
    <AnimatePresence mode="wait">
      <motion.div key={animKey + '-media-modern-' + cfg.anim}
        initial={variants.initial} animate={variants.animate} exit={variants.exit}
        style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
        <div style={scanlineStyle} />
        <MediaBlock />
        <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
            <span style={{ fontWeight: 500 }}>{donor.name}</span>
            <span> mengirim </span>
            <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
              Rp {donor.amount.toLocaleString('id-ID')}
            </span>
          </div>
          {donor.msg && (
            <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
              {donor.msg}
            </div>
          )}
          <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '60%', background: hl }} />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
 
function ColorRow({ label, colorKey, value, onChange }) {
  const handleHex = (e) => {
    const v = e.target.value;
    if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
  };
  return (
    <div className="ttx-color">
      <div className="ttx-swatch" style={{ background: value }}>
        <input type="color" aria-label={label} value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)} />
      </div>
      <span>{label}</span>
      <input value={value} onChange={handleHex} maxLength={9} />
    </div>
  );
}
 
function OverlayCustomizer({ C }) {
  const [cfg, setCfg] = useState({
    theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
    icon: "❤️", anim: "bounce",
    mediaUrl: MEDIA_PRESETS[0].url, // ← tambahan untuk Media Share
  });
  const [animKey, setAnimKey] = useState(0);
  const [donorLabel, setDonorLabel] = useState(1);
  const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare" ← tambahan

  const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
 
  const fire = () => {
    setAnimKey(k => k + 1);
    setDonorLabel(l => (l % DEMO_DONORS.length) + 1);
  };
 
  useEffect(() => { fire(); }, []);
 
  const pick = (active) => ({ type: "button", className: "ttx-opt", "aria-pressed": active });

  return (
    <section className="ttx-section ttx-center">
      <Reveal>
        <small>Kustomisasi overlay</small>
        <h2>Desain overlay sesukamu</h2>
      </Reveal>

      <div className="ttx-tabs">
        {[["alert", "Alert Dukungan"], ["mediaShare", "Media Share"]].map(([id, label]) => (
          <button key={id} {...pick(previewMode === id)} onClick={() => setPreviewMode(id)}>{label}</button>
        ))}
      </div>

      <div className="ttx-builder">
        <Reveal className="ttx-box">
          <div>
            <small>Tema alert</small>
            <div className="ttx-row">
              {THEMES2.map(t => (
                <button key={t.id} {...pick(cfg.theme === t.id)} onClick={() => upd("theme", t.id)}>{t.label}</button>
              ))}
            </div>
          </div>

          <div>
            <small>Warna alert</small>
            <div className="ttx-colors">
              <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
              <ColorRow label="Highlight" colorKey="hl" value={cfg.hl} onChange={upd} />
              <ColorRow label="Teks" colorKey="tx" value={cfg.tx} onChange={upd} />
            </div>
            <div className="ttx-row">
              {PRESETS.map(p => (
                <button key={p.label} type="button" className="ttx-opt" style={{ background: p.bg, color: p.hl, borderColor: p.hl + "80" }}
                  onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {previewMode === "alert" ? (
            <div>
              <small>Icon alert</small>
              <div className="ttx-icons">
                {ICONS.map(ic => (
                  <button key={ic} {...pick(cfg.icon === ic)} onClick={() => upd("icon", ic)}>{ic}</button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <small>Pilih media</small>
              <div className="ttx-media">
                {MEDIA_PRESETS.map(m => (
                  <button key={m.url} {...pick(cfg.mediaUrl === m.url)} onClick={() => upd("mediaUrl", m.url)}>
                    <img src={m.url} alt={m.label} />
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <small>Animasi masuk</small>
            <div className="ttx-row">
              {ANIM_OPTIONS.map(a => (
                <button key={a.id} {...pick(cfg.anim === a.id)} onClick={() => upd("anim", a.id)}>{a.label}</button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="ttx-box ttx-preview">
          <div>
            {previewMode === "alert"
              ? <AlertPreview cfg={cfg} animKey={animKey} />
              : <MediaSharePreview cfg={cfg} animKey={animKey} />}
          </div>
        </Reveal>
      </div>

      <Link to="/register" className="ttx-btn ttx-btn-solid ttx-builder-cta">Mulai kustomisasi gratis</Link>
    </section>
  );
}
 
const MENU = [
  ["top", "Beranda"],
  ["biaya", "Biaya"],
  ["cara-dukung", "Cara Dukung"],
  ["overlay", "Overlay"],
  ["fitur", "Fitur"],
  ["saran", "Saran"],
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const { scrollYProgress } = useScroll();

  // Tandai menu sesuai section yang sedang dilihat
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    MENU.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = MENU.map(([id, label]) => (
    <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={() => setOpen(false)}>
      {label}
    </a>
  ));

  return (
    <header className="ttx-nav">
      <div className="ttx-bar">
        <a href="#top" className="ttx-logo">
          <img src="/jellyfish.png" alt="" />
          TAPTIPTUP
          <span className="ttx-badge">3,5%</span>
        </a>
        <nav className="ttx-menu">{links}</nav>
        <div className="ttx-nav-actions">
          <Link to="/login" className="ttx-login">Masuk</Link>
          <Link to="/register" className="ttx-cta-btn">Daftar gratis</Link>
          <button type="button" className="ttx-burger" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
        <motion.div className="ttx-progress" style={{ scaleX: scrollYProgress }} />
      </div>
      {open && (
        <nav className="ttx-drawer">
          {links}
          <Link to="/login">Masuk</Link>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="ttx-hero">
      {/* <motion.img className="ttx-hero-media" style={{ scale }} src="/gold.gif" alt="" /> */}
      <TwinkleDots />
      <div className="ttx-shade" />
      <motion.div style={{ opacity }} className="ttx-hero-content">
        <h1>TapTipTup</h1>
        <p>Streamingnya jadi lebih cuan. Potongan hanya 3,5%.</p>
        <div className="ttx-actions">
          <Link to="/register" className="ttx-btn ttx-btn-solid">Mulai gratis</Link>
          <Link to="/donate/taptiptup" className="ttx-btn">Coba kirim dukungan</Link>
        </div>
      </motion.div>
    </section>
  );
}

function TwinkleDots({ fade = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 11;
    let dots = [], w = 0, h = 0, raf = 0, last = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const d of dots) {
        // gelombang lambat membentuk gumpalan terang yang bergerak
        const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
        const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
        ctx.globalAlpha = d.strength * Math.min(0.6, 0.04 + Math.max(0, cloud) * 0.13 * (0.4 + blink) + blink ** 12 * 0.35);
        ctx.fillRect(d.x, d.y, 3, 3);
      }
    };

    const loop = (t) => {
      if (t - last > 50) { draw(t); last = t; }
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = 0; y < h; y += GAP) {
        const depth = fade ? y / h : 1; // 0 = paling atas, 1 = paling bawah
        for (let x = 0; x < w; x += GAP) {
          if (Math.random() > depth) continue; // makin ke atas makin jarang
          dots.push({ x, y, strength: Math.sqrt(depth), phase: Math.random() * 6.28, speed: 0.0008 + Math.random() * 0.0025 });
        }
      }
      draw(last);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // animasi hanya jalan saat area terlihat
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [fade]);

  return <canvas ref={ref} className="ttx-dots" aria-hidden="true" />;
}

export default function LandingModern() {
  return (
    <div className="ttx">
      <style>{CSS}</style>
      <Nav />
      <Hero />

      <section className="ttx-section ttx-center">
        <Reveal>
          <p className="ttx-statement">
            Platform dukungan streamer asal Indonesia. <span>Lebih banyak yang sampai ke kamu.</span>
          </p>
        </Reveal>
        <div className="ttx-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <strong>{s.value}</strong>
              <small>{s.label}</small>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="biaya" className="ttx-section">
        <Reveal className="ttx-center">
          <small>Transparansi biaya</small>
          <h2>Bandingkan biayanya</h2>
        </Reveal>
        <div className="ttx-cards">
          {FEES.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1} className={`ttx-card ${f.us ? "ttx-us" : ""}`}>
              <h3>{f.name}</h3>
              <strong>{f.donate}</strong>
              <span>per dukungan</span>
              <strong>{f.wd}</strong>
              <span>per penarikan</span>
            </Reveal>
          ))}
        </div>
        <p className="ttx-note">
          Total TapTipTup lebih hemat daripada TipTap jika dukungan yang ditarik sekali jalan di bawah Rp 500.000.
          Biaya dapat berubah, cek situs resmi masing-masing platform.
        </p>
      </section>

      <section id="cara-dukung" className="ttx-section ttx-center">
        <Reveal>
          <small>Cara dukung</small>
          <h2>Pilih cara mendukung</h2>
        </Reveal>
        <div className="ttx-modes">
          {MODES.map((m, i) => (
            <Reveal key={m.tag} delay={i * 0.1} className="ttx-mode">
              <small>{m.tag}</small>
              <div className="ttx-sample">{m.sample}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <div id="overlay">
        <OverlayCustomizer C={{ lime: "#a5f3fc", text: "#ffffff" }} />
      </div>

      <section id="fitur" className="ttx-section ttx-center">
        <Reveal>
          <small>Fitur</small>
          <h2>Dibuat untuk fleksibel</h2>
        </Reveal>
        <div className="ttx-features">
          {FEATURES.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.1} className="ttx-feature">
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
        <div className="ttx-tags">
          {PLATFORMS.map((p) => <span key={p}>{p}</span>)}
        </div>
      </section>

      <div id="saran">
        <SuggestionForm C={{ lime: "#a5f3fc", text: "#ffffff", muted: "#a1a1aa", line: "#27272a", line2: "#3f3f46", bg: "#000000", bg2: "#09090b", bg3: "#18181b", dim: "#52525b" }} />
      </div>

      <section className="ttx-section ttx-center ttx-cta">
        <TwinkleDots fade />
        <Reveal className="ttx-cta-body">
          <h2>Live bareng TapTipTup</h2>
          <Link to="/register" className="ttx-btn ttx-btn-solid">Daftar sekarang</Link>
        </Reveal>
      </section>

      <footer className="ttx-footer">
        <span>© 2026 taptiptup.web.id</span>
        <Link to="/privacy-policy">Kebijakan Privasi</Link>
      </footer>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&family=Bebas+Neue&family=Space+Mono&display=swap');
.ttx{background:#000;color:#fff;font-family:'Space Grotesk',sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}
.ttx a{text-decoration:none;color:inherit}
html{scroll-behavior:smooth}
.ttx [id]{scroll-margin-top:80px}
.ttx-nav{position:fixed;inset:12px 0 auto;z-index:50;padding:0 2vw}
.ttx-bar{position:relative;overflow:hidden;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:8px 8px 8px 16px;background:rgba(12,12,14,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #ffffff1f;border-radius:14px;box-shadow:0 10px 30px #0008}
.ttx-logo{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.18em;font-size:13px}
.ttx-logo img{width:28px;height:28px;object-fit:contain}
.ttx-badge{letter-spacing:0;font-size:10px;padding:2px 7px;border-radius:99px;background:#a5f3fc;color:#000}
.ttx-menu{display:flex;gap:2px;padding:4px;background:#ffffff0a;border-radius:10px}
.ttx-menu a,.ttx-drawer a{padding:8px 14px;border-radius:7px;font-size:13px;color:#a1a1aa;transition:.2s}
.ttx .ttx-menu a:hover,.ttx .ttx-drawer a:hover{color:#fff;background:#ffffff14}
.ttx .ttx-menu a.is-active,.ttx .ttx-drawer a.is-active{color:#000;background:#fff}
.ttx-nav-actions{display:flex;align-items:center;gap:6px}
.ttx-login{padding:9px 14px;font-size:13px}
.ttx .ttx-cta-btn{padding:9px 16px;border-radius:9px;background:#a5f3fc;color:#000;font-size:13px;font-weight:700;white-space:nowrap}
.ttx-burger{display:none;width:36px;height:36px;border:1px solid #ffffff26;border-radius:9px;background:transparent;color:#fff;cursor:pointer}
.ttx-progress{position:absolute;left:0;right:0;bottom:0;height:2px;background:#a5f3fc;transform-origin:left}
.ttx-drawer{display:none}
@media(max-width:1023px){
  .ttx-menu,.ttx-login{display:none}
  .ttx-burger{display:block}
  .ttx-drawer{display:grid;gap:4px;margin-top:8px;padding:8px;background:#0c0c0ef5;border:1px solid #ffffff1f;border-radius:14px}
}
.ttx .ttx-btn{display:inline-block;padding:14px 30px;border:1px solid #fff6;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:.25s}
.ttx .ttx-btn:hover{background:#fff;color:#000}
.ttx .ttx-btn-solid{background:#fff;color:#000;border-color:#fff}
.ttx .ttx-btn-solid:hover{background:transparent;color:#fff}
.ttx-hero{position:relative;height:100svh;min-height:560px;overflow:hidden}
.ttx-hero-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}
.ttx-shade{position:absolute;inset:0;background:linear-gradient(#0009,#0007 55%,#000)}
.ttx-hero-content{position:relative;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 5vw}
.ttx h1{font-size:clamp(52px,12vw,180px);font-weight:500;letter-spacing:-.05em;line-height:1;margin:0}
.ttx-hero p{font-size:clamp(15px,2vw,22px);color:#d4d4d8;margin:18px 0 32px}
.ttx-actions{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.ttx-section{max-width:100vw;margin:0 auto;padding:clamp(90px,14vw,30px) 6vw}
.ttx-center{text-align:center}
.ttx h2{font-size:clamp(34px,6vw,76px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0 56px}
.ttx h3{font-size:clamp(22px,2.6vw,32px);font-weight:500;margin:0 0 10px}
.ttx small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttx-statement{font-size:clamp(28px,4.6vw,56px);line-height:1.2;letter-spacing:-.025em;margin:0}
.ttx-statement span{color:#71717a}
.ttx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:100px;border-top:1px solid #27272a;padding-top:48px}
.ttx-stats strong{display:block;font-size:clamp(34px,7vw,88px);font-weight:300;letter-spacing:-.04em;margin-bottom:10px}
.ttx-cards{padding: 10px;border-radius: 17px;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#27272a;border:1px solid #27272a}
.ttx-card{border-radius: 30px;background:#000;padding:clamp(28px,4vw,56px)}
.ttx-card strong{display:block;font-size:clamp(34px,4.5vw,64px);font-weight:300;letter-spacing:-.04em;margin-top:32px}
.ttx-card span{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}
.ttx-us{background:#fff;color:#000}
.ttx-note{margin:24px 0 0;color:#a1a1aa;font-size:13px;line-height:1.7}
.ttx-modes,.ttx-features{display:grid;gap:16px;max-width:100vw;margin:0 auto;padding: 8px;border-radius: 17px;display:grid;grid-template-columns:repeat(3,1fr);gap:0px;background:#27272a;border:1px solid #27272a;}
.ttx-modes{grid-template-columns:repeat(2,minmax(0,1fr))}
.ttx-features{grid-template-columns:repeat(3,minmax(0,1fr))}
.ttx-modes>*,.ttx-features>*{display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #27272a;border-radius:32px}
.ttx-mode{padding:40px 28px}
.ttx-sample{display:flex;align-items:center;justify-content:center;min-height:120px;font-size:clamp(36px,4.5vw,60px);font-weight:300;letter-spacing:-.04em;white-space:nowrap}
.ttx-mode p,.ttx-feature p{color:#a1a1aa;line-height:1.7;margin:0;max-width:34ch}
.ttx-feature{padding:40px 24px;gap:14px;background-color: black;}
.ttx-feature h3{font-size:22px;margin:0}
.ttx .ttx-feature:nth-child(2){background:#fff;border-color:#fff}
.ttx .ttx-feature:nth-child(2) :is(small,h3,p){color:#000}
.ttx-tabs{display:inline-flex;gap:4px;padding:4px;background:#ffffff0a;border-radius:10px;margin-bottom:24px}
.ttx-builder{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:100vw;margin:0 auto}
.ttx-box{border:1px solid #27272a;border-radius:14px;padding:24px;display:flex;flex-direction:column;gap:28px;min-width:0}
.ttx-box small{margin-bottom:12px}
.ttx-preview{justify-content:center;align-items:center;min-height:420px;background:#09090b;overflow:hidden}
.ttx-preview>div{width:100%;display:flex;justify-content:center;text-align:left}
.ttx-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ttx-opt{padding:10px 8px;background:transparent;border:1px solid #3f3f46;border-radius:8px;color:#a1a1aa;font:500 12px 'Space Grotesk',sans-serif;cursor:pointer;transition:.2s}
.ttx-opt:hover{color:#fff;border-color:#fff}
.ttx-opt[aria-pressed="true"]{background:#fff;border-color:#fff;color:#000}
.ttx-tabs .ttx-opt{border-color:transparent;padding:10px 18px}
.ttx-icons{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.ttx-icons .ttx-opt{font-size:18px}
.ttx-icons .ttx-opt[aria-pressed="true"]{background:#a5f3fc26;border-color:#a5f3fc}
.ttx-colors{display:grid;gap:8px;margin-bottom:12px}
.ttx-color{display:flex;align-items:center;gap:10px}
.ttx-swatch{position:relative;width:38px;height:38px;flex-shrink:0;border:1px solid #3f3f46;border-radius:8px;overflow:hidden}
.ttx-swatch input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.ttx-color span{width:96px;flex-shrink:0;text-align:left;font-size:12px;color:#a1a1aa}
.ttx-color>input{flex:1;min-width:0;height:38px;padding:0 12px;background:#09090b;border:1px solid #3f3f46;border-radius:8px;color:#fff;font:13px monospace;outline:none}
.ttx-color>input:focus{border-color:#a5f3fc}
.ttx-media{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ttx-media .ttx-opt{position:relative;aspect-ratio:1;padding:0;overflow:hidden}
.ttx-media .ttx-opt[aria-pressed="true"]{border:2px solid #a5f3fc}
.ttx-media img{width:100%;height:100%;object-fit:cover;display:block}
.ttx-media span{position:absolute;inset:auto 0 0;padding:3px 0;background:#000a;color:#fff;font-size:9px}
.ttx .ttx-builder-cta{margin-top:40px}
.ttx-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:100vw;margin:40px auto 0}
.ttx-tags span{border:1px solid #3f3f46;padding:8px 14px;font-size:12px;color:#a1a1aa}
// .ttx-cta{border-top:1px solid #27272a}
.ttx .ttx-cta{position:relative;max-width:none;max-height:420px;display:flex;align-items:center;justify-content:center}
.ttx-dots{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ttx-cta-body{position:relative}
.ttx-footer{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;padding:32px 6vw;font-size:12px;color:#71717a}
@keyframes twinkle{0%{opacity:.35}50%{opacity:.95}100%{opacity:.45}}
.ttx .aurora-blob{position:absolute;border-radius:50%;filter:blur(100px);opacity:.4}
@media(max-width:768px){
  .ttx-modes,.ttx-features,.ttx-builder{grid-template-columns:1fr}
  .ttx-box{padding:18px}
  .ttx-media{grid-template-columns:repeat(2,1fr)}
  .ttx-stats{grid-template-columns:1fr;gap:40px;margin-top:64px}
  .ttx-cards{grid-template-columns:1fr}
}
`;