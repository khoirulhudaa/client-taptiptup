// import { useLayoutEffect, useRef, useState } from 'react';

// // fill = kartu mengisi Width x Height (butuh baseWidth & baseHeight)
// const FitToScreen = ({ children, baseWidth, baseHeight, fill = false, padding = 10 }) => {
//   const ref = useRef(null);
//   const [box, setBox] = useState({ scale: 1 });

//   useLayoutEffect(() => {
//     const el = ref.current;
//     const fit = () => {
//       const availW = window.innerWidth - padding * 2;
//       const availH = window.innerHeight - padding * 2;

//       // ukur tinggi asli isi (lepas tinggi paksaan sebentar)
//       const prev = el.style.height;
//       el.style.height = 'auto';
//       const contentH = el.offsetHeight;
//       el.style.height = prev;

//       const w = fill ? baseWidth : el.offsetWidth;
//       const h = fill ? Math.max(baseHeight || 0, contentH) : contentH;
//       if (!w || !h) return;

//       const scale = Math.min(availW / w, availH / h);
//       setBox(fill ? { scale, width: availW / scale, height: availH / scale } : { scale });
//     };

//     fit();
//     const resizeObserver = new ResizeObserver(fit);
//     resizeObserver.observe(el);
//     // panel dibuka/ditutup tidak selalu mengubah ukuran pembungkus
//     const mutationObserver = new MutationObserver(fit);
//     mutationObserver.observe(el, { childList: true, subtree: true });
//     window.addEventListener('resize', fit);

//     return () => {
//       resizeObserver.disconnect();
//       mutationObserver.disconnect();
//       window.removeEventListener('resize', fit);
//     };
//   }, [fill, baseWidth, baseHeight, padding]);

//   return (
//     <>
//       <style>{`
//         html, body { margin: 0 !important; padding: 0 !important; background: transparent !important; overflow: hidden !important; }
//         .fit-fill > * { width: 100% !important; height: 100% !important; max-width: none !important; box-sizing: border-box; }
//       `}</style>
//       <div style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
//         <div
//           ref={ref}
//           className={fill ? 'fit-fill' : undefined}
//           style={{
//             position: 'absolute',
//             top: '50%',
//             left: '50%',
//             width: box.width || baseWidth || 'max-content',
//             height: box.height,
//             transform: `translate(-50%, -50%) scale(${box.scale})`,
//           }}
//         >
//           {children}
//         </div>
//       </div>
//     </>
//   );
// };

// export default FitToScreen;


import { useLayoutEffect, useRef, useState, Children, isValidElement, cloneElement } from 'react';

const FitToScreen = ({ children, baseWidth, baseHeight, fill = false, padding = 10 }) => {
  const ref = useRef(null);
  const [box, setBox] = useState({ scale: 1 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      const availW = window.innerWidth - padding * 2;
      const availH = window.innerHeight - padding * 2;

      const prev = el.style.height;
      el.style.height = 'auto';
      const contentH = el.offsetHeight;
      el.style.height = prev;

      const w = fill ? baseWidth : el.offsetWidth;
      const h = fill ? Math.max(baseHeight || 0, contentH) : contentH;
      if (!w || !h) return;

      const scale = Math.min(availW / w, availH / h);
      setBox(fill ? { scale, width: availW / scale, height: availH / scale } : { scale });
    };

    fit();
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(el);
    const mutationObserver = new MutationObserver(fit);
    mutationObserver.observe(el, { childList: true, subtree: true });
    window.addEventListener('resize', fit);

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [fill, baseWidth, baseHeight, padding]);

  // Inject fitScale ke children
  const childrenWithScale = Children.map(children, (child) => {
    if (isValidElement(child)) {
      return cloneElement(child, { fitScale: box.scale || 1 });
    }
    return child;
  });

  return (
    <>
      <style>{`
        html, body { margin: 0 !important; padding: 0 !important; background: transparent !important; overflow: hidden !important; }
        .fit-fill > * { width: 100% !important; height: 100% !important; max-width: none !important; box-sizing: border-box; }
      `}</style>
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
        <div
          ref={ref}
          className={fill ? 'fit-fill' : undefined}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: box.width || baseWidth || 'max-content',
            height: box.height,
            transform: `translate(-50%, -50%) scale(${box.scale})`,
          }}
        >
          {childrenWithScale}
        </div>
      </div>
    </>
  );
};

export default FitToScreen;