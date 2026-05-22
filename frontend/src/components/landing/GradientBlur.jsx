export default function GradientBlur({ variant = 'hero' }) {
  const blobs = variant === 'hero' ? [
    { color: 'var(--blob-a)', size: 420, top: '-120px', left: '-80px', delay: 0 },
    { color: 'var(--blob-b)', size: 360, top: '120px', right: '-90px', delay: 4 },
    { color: 'var(--blob-c)', size: 300, bottom: '-100px', left: '40%', delay: 8 },
  ] : [
    { color: 'var(--blob-a)', size: 320, top: '-60px', right: '-60px', delay: 0 },
    { color: 'var(--blob-b)', size: 260, bottom: '-80px', left: '-40px', delay: 5 },
  ];

  return (
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
    }}>
      {blobs.map((b, i) => (
        <div key={i} className="blob" style={{
          width: b.size, height: b.size, background: b.color,
          top: b.top, left: b.left, right: b.right, bottom: b.bottom,
          animationDelay: `${b.delay}s`,
        }} />
      ))}
    </div>
  );
}
