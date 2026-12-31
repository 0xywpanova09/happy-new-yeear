import ScrollReveal from './ScrollReveal.jsx';

export default function Polaroid({ emoji = '📸', label = 'a little memory', className = '', image = '', style }) {
  return (
    <ScrollReveal as="figure" className={`photo ${className}`} style={style}>
      {image ? (
        <img className="photo-img" src={image} alt={label} loading="lazy" />
      ) : (
        <div className="photo-art">{emoji}</div>
      )}
      <figcaption>{label}</figcaption>
    </ScrollReveal>
  );
}
