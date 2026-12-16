import type { Chart, ChartConfiguration } from 'chart.js';
import { formatCompactRupiah, formatRupiah } from '@/core/utils/money';

const FONT_FAMILY = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

export interface ChartSeries {
  label: string;
  data: number[];
  color: string;
  fillColor?: string;
  fill?: boolean;
}

export interface ChartOptions {
  currency?: boolean;
  signal?: AbortSignal;
}

async function loadChart(): Promise<typeof Chart> {
  const module = await import('chart.js/auto');
  return module.default;
}

function commonOptions(series: ChartSeries[], options: ChartOptions): ChartConfiguration['options'] {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    animation: { duration: 300 },
    plugins: {
      legend: {
        display: series.length > 1,
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'rect',
          boxWidth: 10,
          boxHeight: 10,
          padding: 16,
          color: '#0A0A0A',
          font: { size: 12, weight: 700 },
        },
      },
      tooltip: {
        backgroundColor: '#0A0A0A',
        titleColor: '#FFD43B',
        bodyColor: '#FFFFFF',
        padding: 12,
        cornerRadius: 0,
        titleFont: { weight: 700 },
        bodyFont: { weight: 600 },
        displayColors: true,
        callbacks: {
          label: (context) => {
            const raw = context.parsed.y;
            const value = typeof raw === 'number' ? raw : 0;
            const formatted = options.currency ? formatRupiah(value) : String(value);
            return ` ${context.dataset.label ?? ''}: ${formatted}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: '#0A0A0A',
          font: { size: 11, weight: 600 },
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 8,
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: 'rgba(10, 10, 10, 0.16)' },
        ticks: {
          color: '#0A0A0A',
          font: { size: 11, weight: 600 },
          callback: (value) => {
            const numeric = typeof value === 'number' ? value : Number(value);
            return options.currency ? formatCompactRupiah(numeric) : String(numeric);
          },
        },
      },
    },
  };
}

export async function renderLineChart(
  canvas: HTMLCanvasElement,
  labels: string[],
  series: ChartSeries[],
  options: ChartOptions = {},
): Promise<Chart<'line', number[], string> | null> {
  if (options.signal?.aborted) return null;
  const ChartClass = await loadChart();
  if (options.signal?.aborted) return null;
  ChartClass.defaults.font.family = FONT_FAMILY;
  ChartClass.defaults.color = '#0A0A0A';

  const configuration: ChartConfiguration<'line', number[], string> = {
    type: 'line',
    data: {
      labels,
      datasets: series.map((item) => ({
        label: item.label,
        data: item.data,
        borderColor: item.color,
        backgroundColor: item.fillColor ?? 'transparent',
        fill: item.fill ?? false,
        tension: 0,
        borderWidth: 3,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointBackgroundColor: item.color,
        pointBorderColor: '#0A0A0A',
        pointBorderWidth: 2,
      })),
    },
    options: commonOptions(series, options) as ChartConfiguration<'line', number[], string>['options'],
  };
  return new ChartClass(canvas, configuration);
}

export async function renderBarChart(
  canvas: HTMLCanvasElement,
  labels: string[],
  series: ChartSeries[],
  options: ChartOptions = {},
): Promise<Chart<'bar', number[], string> | null> {
  if (options.signal?.aborted) return null;
  const ChartClass = await loadChart();
  if (options.signal?.aborted) return null;
  ChartClass.defaults.font.family = FONT_FAMILY;
  ChartClass.defaults.color = '#0A0A0A';

  const configuration: ChartConfiguration<'bar', number[], string> = {
    type: 'bar',
    data: {
      labels,
      datasets: series.map((item) => ({
        label: item.label,
        data: item.data,
        backgroundColor: item.color,
        borderColor: '#0A0A0A',
        borderWidth: 2,
        borderRadius: 0,
        maxBarThickness: 42,
      })),
    },
    options: commonOptions(series, options) as ChartConfiguration<'bar', number[], string>['options'],
  };
  return new ChartClass(canvas, configuration);
}
