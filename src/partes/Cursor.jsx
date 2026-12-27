// O cursor com nome, o mesmo dos vídeos do João. A ponta fica no canto de cima, à esquerda.
export default function Cursor({ nome = "João", fala, className = "", ...resto }) {
  return (
    <span className={"cursor " + className} aria-hidden="true" {...resto}>
      <svg viewBox="0 0 118 176">
        {[8, 7, 6, 5, 4, 3, 2, 1].map((i) => <path key={i} d="M4 0V150L38 118 57 169 88 155 68 106H116Z" transform={`translate(${-i * 1.1} ${i * 1.1})`} fill="#0e8a3d" />)}
        <path d="M4 0V150L38 118 57 169 88 155 68 106H116Z" fill="url(#verde)" stroke="#8ff0b0" strokeOpacity=".7" strokeWidth="1.6" strokeLinejoin="round" />
        <defs><linearGradient id="verde" x1="0" y1="0" x2=".6" y2="1"><stop stopColor="#3ddc74" /><stop offset="1" stopColor="#17a94a" /></linearGradient></defs>
      </svg>
      <b>{nome}</b>{fala && <span className="fala">{fala}</span>}
    </span>
  );
}
