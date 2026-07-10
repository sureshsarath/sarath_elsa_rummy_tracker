import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { calculateCumulativeSeries } from '../../utils/gameLogic';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const colors = ['#F2875C', '#76AB00', '#D9A441', '#4F8F2F', '#A4B000', '#8A6F2A'];
const MAX_SCORE_LINE = 300;
const SCORE_AXIS_MAX = 350;

const maxScoreLinePlugin = {
  id: 'maxScoreLine',
  afterDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    const y = scales.y.getPixelForValue(MAX_SCORE_LINE);

    if (y < chartArea.top || y > chartArea.bottom) return;

    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#dc2626';
    ctx.moveTo(chartArea.left, y);
    ctx.lineTo(chartArea.right, y);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.fillStyle = '#dc2626';
    ctx.font = '700 12px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${MAX_SCORE_LINE} max`, chartArea.right, y - 8);
    ctx.restore();
  },
};

ChartJS.register(maxScoreLinePlugin);

export default function LiveChart({ game, title = 'Score Chart' }) {
  const series = calculateCumulativeSeries(game);
  const labels = series.map((point) => `R${point.roundNumber}`);
  const chartWidth = Math.max(980, labels.length * 44);
  const data = {
    labels,
    datasets: game.players.map((player, index) => ({
      label: player,
      data: series.map((point) => point.totals[index]),
      borderColor: colors[index % colors.length],
      backgroundColor: colors[index % colors.length],
      tension: 0.35,
    })),
  };

  return (
    <section className="card chart-card">
      <div className="section-title">
        <div>
          <p className="eyebrow">Progress</p>
          <h2>{title}</h2>
        </div>
      </div>
      {series.length ? (
        <div className="chart-scroll">
          <div className="chart-body" style={{ width: `${chartWidth}px` }}>
            <Line
              data={data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                resizeDelay: 120,
                animation: { duration: 300 },
                plugins: {
                  legend: { position: 'bottom' },
                  maxScoreLine: true,
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    min: 0,
                    max: SCORE_AXIS_MAX,
                    ticks: { stepSize: 50 },
                    title: { display: true, text: 'Cumulative score' },
                  },
                  x: {
                    ticks: { autoSkip: false, maxRotation: 0 },
                    title: { display: true, text: 'Round number' },
                  },
                },
              }}
            />
          </div>
        </div>
      ) : (
        <div className="empty-chart">Add the first round to start the chart.</div>
      )}
    </section>
  );
}
