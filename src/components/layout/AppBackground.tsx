const PARTICLES = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 17 + 9) % 100}%`,
  delay: `${(index * 1.7) % 14}s`,
  duration: `${16 + (index % 6) * 3.5}s`,
  size: `${2 + (index % 3)}px`,
}))

/**
 * Многослойный фон приложения: световые пятна, сетка, абстрактные кривые,
 * геометрические фигуры и медленно поднимающиеся частицы.
 * Все слои декоративные и не перехватывают события.
 */
export function AppBackground() {
  return (
    <div className="space-backdrop" aria-hidden="true">
      <div className="space-backdrop__aurora" />
      <div className="space-backdrop__grid" />
      <div className="space-backdrop__glow space-backdrop__glow--blue" />
      <div className="space-backdrop__glow space-backdrop__glow--violet" />
      <div className="space-backdrop__glow space-backdrop__glow--cyan" />
      <div className="space-backdrop__particles">
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="space-backdrop__particle"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <svg
        className="space-backdrop__curves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="curve-blue" x1="0" y1="0" x2="1440" y2="900">
            <stop stopColor="#6f8cff" stopOpacity="0.34" />
            <stop offset="0.55" stopColor="#8f7bff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#38d6ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="curve-cyan" x1="1440" y1="0" x2="0" y2="900">
            <stop stopColor="#38d6ff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#6f8cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-120 620C180 470 380 690 650 545C900 410 1080 150 1560 210"
          stroke="url(#curve-blue)"
          strokeWidth="1.5"
        />
        <path
          d="M-80 760C230 610 470 830 760 660C1010 510 1180 300 1580 360"
          stroke="url(#curve-blue)"
          strokeWidth="1"
        />
        <path
          d="M1560 540C1230 400 1080 610 820 520C560 430 380 250 -80 300"
          stroke="url(#curve-cyan)"
          strokeWidth="1"
        />
        <circle cx="232" cy="712" r="120" stroke="#7c9cff" strokeOpacity="0.08" />
        <circle cx="1192" cy="176" r="180" stroke="#9b6cff" strokeOpacity="0.07" />
      </svg>

      <svg
        className="space-backdrop__shapes"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <rect
          x="1130"
          y="604"
          width="190"
          height="190"
          rx="34"
          stroke="#7c9cff"
          strokeOpacity="0.07"
          transform="rotate(-14 1225 699)"
        />
        <path
          d="M188 170L286 92L354 218L228 250Z"
          stroke="#9b6cff"
          strokeOpacity="0.06"
        />
        <path
          d="M1094 90L1176 146L1140 236L1042 196Z"
          stroke="#38d6ff"
          strokeOpacity="0.05"
        />
      </svg>
    </div>
  )
}
