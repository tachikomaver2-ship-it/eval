import { useId } from "react";
import "./TrendChart.css";

interface TrendChartProps {
  title: string;
  dates: string[];
  series: number[];
  prevSeries?: number[];
  showPrev?: boolean;
  height?: number;
}

export function TrendChart({
  title,
  dates,
  series,
  prevSeries,
  showPrev = true,
  height = 220,
}: TrendChartProps) {
  const gradId = `area-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const width = 760;
  const padL = 48;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allValues = showPrev && prevSeries ? [...series, ...prevSeries] : series;
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);
  const span = maxVal - minVal || 1;
  const yMin = Math.max(0, minVal - span * 0.15);
  const yMax = maxVal + span * 0.12;
  const ySpan = yMax - yMin || 1;

  const toX = (i: number) =>
    padL + (series.length > 1 ? (i / (series.length - 1)) * plotW : plotW / 2);
  const toY = (v: number) => padT + plotH - ((v - yMin) / ySpan) * plotH;

  const points = series.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
  const areaPath = `M ${toX(0).toFixed(1)},${(padT + plotH).toFixed(1)} L ${series
    .map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`)
    .join(" L ")} L ${toX(series.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const prevPoints =
    showPrev && prevSeries
      ? prevSeries.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ")
      : "";

  const ticks = [0, 0.33, 0.66, 1].map((t) => yMin + ySpan * t);

  const fmtTick = (v: number) => {
    if (v >= 10000) return `${(v / 1000).toFixed(0)}k`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
    if (v >= 100) return v.toFixed(0);
    return v.toFixed(1);
  };

  return (
    <div className="trend-chart-wrap">
      <div className="trend-chart-legend">
        <span className="legend-title">{title}</span>
        <div className="legend-items">
          <span>
            <i className="swatch solid" /> 当前周期
          </span>
          {showPrev && prevSeries && (
            <span>
              <i className="swatch dashed" /> 上月同期
            </span>
          )}
        </div>
      </div>
      <svg
        className="trend-svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${title} 趋势图`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0099ff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0099ff" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {ticks.map((tick, idx) => {
          const y = toY(tick);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="#e8eaed"
                strokeDasharray={idx === 0 ? undefined : "3 4"}
              />
              <text x={padL - 8} y={y + 4} textAnchor="end" className="chart-axis-text">
                {fmtTick(tick)}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill={`url(#${gradId})`} />
        {prevPoints && (
          <polyline
            fill="none"
            stroke="#98a2b3"
            strokeWidth="1.75"
            strokeDasharray="5 4"
            points={prevPoints}
          />
        )}
        <polyline fill="none" stroke="#0099ff" strokeWidth="2.25" points={points} />
        {series.map((v, i) => (
          <circle
            key={i}
            cx={toX(i)}
            cy={toY(v)}
            r="3"
            fill="#ffffff"
            stroke="#0099ff"
            strokeWidth="2"
          />
        ))}
        {dates.map((d, i) =>
          i % 2 === 0 || i === dates.length - 1 ? (
            <text key={d} x={toX(i)} y={height - 8} textAnchor="middle" className="chart-axis-text">
              {d}
            </text>
          ) : null,
        )}
      </svg>
    </div>
  );
}
