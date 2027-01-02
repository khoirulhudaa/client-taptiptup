const PATTERN = /(\*\*\*.+?\*\*\*|\*\*.+?\*\*|\*(?![\s*])[^*\n]*?[^\s*]\*|\*[^\s*]\*)/g;

const parse = (text) =>
  text.split(PATTERN).map((part, i) => {
    if (i % 2 === 0) return part; // teks biasa
    if (part.startsWith('***') && part.endsWith('***'))
      return <strong key={i}><em>{parse(part.slice(3, -3))}</em></strong>;
    if (part.startsWith('**'))
      return <strong key={i} className="font-black">{parse(part.slice(2, -2))}</strong>;
    return <em key={i}>{parse(part.slice(1, -1))}</em>;
  });

export default function FormattedText({ text = '', className = '' }) {
  return <div className={`whitespace-pre-wrap break-words ${className}`}>{parse(text)}</div>;
}