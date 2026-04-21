import { createChart, ColorType } from 'lightweight-charts';

const chart = createChart(document.getElementById('chart'), {
  layout: {
    background: { type: ColorType.Solid, color: '#131722' },
    textColor: '#d1d4dc',
  },
  grid: {
    vertLines: { color: '#2B2B43' },
    horzLines: { color: '#363C4E' },
  },
  width: window.innerWidth,
  height: window.innerHeight,
});

const candleSeries = chart.addCandlestickSeries({
  upColor: '#26a69a',
  downColor: '#ef5350',
  borderVisible: false,
  wickUpColor: '#26a69a',
  wickDownColor: '#ef5350',
});

candleSeries.setData([
  { time: '2024-01-01', open: 100, high: 110, low: 95, close: 105 },
  { time: '2024-01-02', open: 105, high: 115, low: 100, close: 108 },
  { time: '2024-01-03', open: 108, high: 120, low: 105, close: 118 },
  { time: '2024-01-04', open: 118, high: 125, low: 110, close: 112 },
  { time: '2024-01-05', open: 112, high: 118, low: 105, close: 107 },
]);

chart.timeScale().fitContent();

window.addEventListener('resize', () => {
  chart.applyOptions({ width: window.innerWidth, height: window.innerHeight });
});
