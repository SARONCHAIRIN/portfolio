const rnd = (n: number) => Math.random() * n;
const STARS = Array.from({ length: 120 }, () => ({
  left: `${rnd(100)}%`, top: `${rnd(100)}%`, width: 2 + rnd(2.5), height: 0,
  animationDelay: `-${rnd(5)}s`, animationDuration: `${2 + rnd(3)}s`,
})).map((s) => ({ ...s, height: s.width }));

export default function StarField() {
  return (
    <div className="starfield" aria-hidden="true">
      {STARS.map((style, i) => <i key={i} style={style} />)}
      <b style={{ top: '8%', left: '70%' }} />
      <b style={{ top: '30%', left: '95%', animationDelay: '3s' }} />
      <b style={{ top: '5%', left: '40%', animationDelay: '5s' }} />
    </div>
  );
}
