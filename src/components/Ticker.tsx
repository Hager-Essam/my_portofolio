import './Ticker.css';

const ITEMS = [
  'Software Engineer',
  'Full-Stack Developer',
  'React',
  'Angular',
  'Node.js',
  'TypeScript',
  'Problem Solver',
  'Clean Architecture',
];

const Ticker = () => {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group}>
            {ITEMS.map((item) => (
              <span className="ticker-item" key={`${group}-${item}`}>
                <span className="ticker-star">✦</span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
