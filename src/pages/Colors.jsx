import React, { useState } from 'react'

const themes = [
  {
    name: "Purple",
    colors: {
      "--purple": "#a259ff",
      "--blue": "#3fa7ff",
      "--muted": "#888",
      "--background": "#fff",
      "--text": "#1a1a1a"
    }
  },
  {
    name: "Blue",
    colors: {
      "--purple": "#7b61ff",
      "--blue": "#007bff",
      "--muted": "#888",
      "--background": "#f0f8ff",
      "--text": "#1a1a1a"
    }
  },
  {
    name: "Info",
    colors: {
      "--purple": "#0dcaf0",
      "--blue": "#0dcaf0",
      "--muted": "#888",
      "--background": "#e0f7fa",
      "--text": "#1a1a1a"
    }
  }
];

function applyTheme(colors) {
  for (const key in colors) {
    document.documentElement.style.setProperty(key, colors[key]);
  }
}

export default function Colors() {
  const [active, setActive] = useState(0);

  React.useEffect(() => {
    // Set default theme on mount
    applyTheme(themes[active].colors);
  }, [active]);

  const handleThemeClick = (idx) => {
    setActive(idx);
    applyTheme(themes[idx].colors);
  };

  return (
    <div className="container">
      <h3>Theme Colors</h3>
      <div className="d-flex gap-3 flex-wrap mt-3">
        {themes.map((theme, idx) => (
          <div
            key={theme.name}
            className="color-swatch"
            style={{
              background: theme.colors["--purple"],
              color: "#fff",
              border: active === idx ? "3px solid #ffd600" : "2px solid #eee",
              cursor: "pointer",
              minWidth: 80,
              textAlign: "center",
              padding: "12px 0",
              borderRadius: 8,
              fontWeight: 600,
              boxShadow: active === idx ? "0 2px 8px rgba(0,0,0,0.08)" : "none"
            }}
            onClick={() => handleThemeClick(idx)}
          >
            {theme.name}
            {active === idx && (
              <span style={{ marginLeft: 6, fontSize: 16 }}>✓</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
