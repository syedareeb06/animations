import { useState } from 'react';
import './templates.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarMiniPicker() {
  const [month, setMonth] = useState(11);
  const [year, setYear] = useState(2026);
  const [selectedDay, setSelectedDay] = useState(24);

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const shift = delta => {
    let m = month + delta;
    let y = year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth(m);
    setYear(y);
    setSelectedDay(1);
  };

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1)
  ];

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <strong>{MONTHS[month]} {year}</strong>
        <div className="tpl-lb-btns">
          <button type="button" onClick={() => shift(-1)} aria-label="Previous month">‹</button>
          <button type="button" onClick={() => shift(1)} aria-label="Next month">›</button>
        </div>
      </div>

      <div className="tpl-cal-grid">
        {DAYS.map((d, i) => (
          <span key={i} className="tpl-cal-dow">{d}</span>
        ))}
        {cells.map((day, i) =>
          day === null ? (
            <span key={`e-${i}`} />
          ) : (
            <button
              key={day}
              type="button"
              className={`tpl-cal-day ${day === selectedDay ? 'active' : ''}`}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          )
        )}
      </div>

      <small className="tpl-chart-sub" style={{ margin: 0 }}>
        Selected: <strong style={{ color: '#38bdf8' }}>{MONTHS[month]} {selectedDay}, {year}</strong>
      </small>
    </div>
  );
}
