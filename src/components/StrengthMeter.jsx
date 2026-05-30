import './StrengthMeter.css';

export default function StrengthMeter({ strength }) {
  const { score, level, label, color, suggestions } = strength;

  return (
    <div className="strength-meter">
      <div className="strength-header">
        <span className="strength-label-text">Güç:</span>
        <span className="strength-level" style={{ color }}>
          {label}
        </span>
        <span className="strength-score" style={{ color }}>
          {score}/100
        </span>
      </div>

      <div className="strength-bar-container">
        <div className="strength-bar-bg">
          <div
            className="strength-bar-fill"
            style={{
              width: `${score}%`,
              background: `linear-gradient(90deg, ${color}, ${color}88)`,
              boxShadow: `0 0 15px ${color}66, 0 0 30px ${color}33`,
            }}
          />
        </div>
        <div className="strength-segments">
          {[1, 2, 3, 4, 5].map((seg) => (
            <div
              key={seg}
              className={`strength-segment ${seg <= level ? 'active' : ''}`}
              style={seg <= level ? { borderColor: color } : {}}
            />
          ))}
        </div>
      </div>

      <div className="strength-indicators">
        {[1, 2, 3, 4, 5].map((dot) => (
          <div
            key={dot}
            className={`strength-dot ${dot <= level ? 'active' : ''}`}
            style={dot <= level ? {
              background: color,
              boxShadow: `0 0 8px ${color}88`,
            } : {}}
          />
        ))}
      </div>

      {suggestions.length > 0 && (
        <div className="strength-suggestions">
          {suggestions.slice(0, 3).map((s, i) => (
            <span key={i} className="suggestion-tag">
              💡 {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
