import "./LearningStats.css";

function ProgressRing({ title, value, goal, color, icon, unit }) {
  const radius = 39;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(value / goal, 0), 1);

  return (
    <div className="stats-item">
      <div className="stats-ring">
        <svg viewBox="0 0 100 100">
          <circle className="stats-ring-track" cx="50" cy="50" r={radius} />

          <circle
            className="stats-ring-progress"
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            transform="rotate(-90 50 50)"
          />
        </svg>

        <div className="stats-ring-content">
          <span className="stats-icon">{icon}</span>
          <strong>
            {value}
            {unit}
          </strong>
        </div>
      </div>

      <span className="stats-label">{title}</span>

      <span className="stats-description">
        {value >= goal ? "목표 달성!" : `목표까지 ${goal - value}일`}
      </span>
    </div>
  );
}

function LearningStats({ stats }) {
  if (!stats) return null;

  return (
    <section className="home-learning-stats">
      <h2>나의 학습 기록</h2>

      <div className="stats-card">
        <ProgressRing
          title="연속 학습"
          value={stats.streak ?? 0}
          goal={7}
          color="#F5AD83"
          icon="🔥"
          unit="일"
        />

        <ProgressRing
          title="이번 주 학습"
          value={stats.weeklyCompletedDays ?? 0}
          goal={7}
          color="#83B6EC"
          icon="📖"
          unit="/7"
        />

        <ProgressRing
          title="누적 학습"
          value={stats.completedDays ?? 0}
          goal={30}
          color="#F3CB76"
          icon="⭐"
          unit="일"
        />
      </div>
    </section>
  );
}

export default LearningStats;
