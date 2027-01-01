// components/pageHero.jsx
import { motion } from 'framer-motion';

// title & subtitle opsional: isi hanya kalau gambar banner belum ada teksnya
const PageHero = ({ image, alt, title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    className="relative w-full md:flex hidden overflow-hidden rounded-[16px] border border-slate-100 dark:border-slate-800 shadow-xs"
  >
    <img src={image} alt={alt} className="block w-full h-max object-contain object-center" />
    {title && (
      <div className="absolute inset-0 flex flex-col justify-center p-4 md:p-8 bg-gradient-to-r from-black/70 via-black/30 to-transparent">
        <h2 className="text-lg md:text-3xl font-black text-white tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 max-w-md text-xs md:text-sm font-medium text-white/80">{subtitle}</p>}
      </div>
    )}
  </motion.div>
);

export default PageHero;