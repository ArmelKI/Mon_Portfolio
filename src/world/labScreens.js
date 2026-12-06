import { CanvasTexture, Color, SRGBColorSpace } from 'three';
import { initialBarriers, shortestPath } from '../data/atelier';
import matching from '../data/fasopport-sample.json';
import { coordinate, crossingAgents, obstructions, positionsAt } from './coordination';

const board = coordinate(crossingAgents, obstructions);
const pigments = ['#7addff', '#e3acff', '#ffc083'];

function line(ctx, color, points, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  points.forEach(([x, y], i) => { if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
  ctx.stroke();
}

function tiles(ctx, size, columns, rows, blocked, top = 33) {
  for (let i = 0; i < columns * rows; i++) {
    const x = 25 + i % columns * size, y = top + Math.floor(i / columns) * size;
    ctx.fillStyle = blocked.includes(i) ? '#473963' : '#1a3148';
    ctx.fillRect(x, y, size - 2, size - 2);
  }
  return cell => [24 + (cell % columns + .5) * size, top + (Math.floor(cell / columns) + .5) * size];
}

function panel(context, id, step) {
  const ctx = context;
  ctx.fillStyle = '#081a30';
  ctx.fillRect(0,0,320,178);
  ctx.strokeStyle = '#51caf3';
  ctx.lineWidth = 2;
  ctx.strokeRect(4,4,312,170);
  ctx.fillStyle = '#6bd6ff';
  ctx.fillRect(12,13,38,3);
  ctx.fillRect(12,20,20,2);
  ctx.font = '22px ui-monospace, monospace';
  if (id === 'agents') {
    const project = tiles(ctx, 19, 7, 7, obstructions, 31);
    board.paths.forEach((route, i) => line(ctx, pigments[i], route.cells.map(project), 1.4));
    positionsAt(board, step).forEach(({ cell }, i) => {
      const [x,y] = project(cell);
      ctx.beginPath();
      ctx.fillStyle = pigments[i];
      ctx.arc(x,y,5.1,0,Math.PI*2);
      ctx.fill();
    });
    ctx.fillStyle = '#d2eefe';
    ctx.fillText(`t = ${step}`, 192, 88);
  } else if (id === 'algorithm') {
    const points = tiles(ctx, 25, 6, 4, initialBarriers, 40);
    const route = shortestPath(initialBarriers);
    line(ctx, '#a98bff', route.map(points), 3);
    ctx.fillStyle = '#d2eefe';
    ctx.fillText('BFS', 203, 86);
    ctx.fillText(String(route.length-1), 205, 116);
  } else if (id === 'matching') {
    const scores = Object.values(matching).flatMap(value => typeof value === 'object' && value !== null ? Object.values(value) : [])
      .filter(value => typeof value?.score === 'number').map(value => value.score);
    const effectiveScores = scores.slice(0, 6);
    effectiveScores.forEach((score, i) => {
      ctx.fillStyle = pigments[i%3];
      ctx.fillRect(24+i*45, 136-score, 29, score);
      ctx.fillText(String(score), 23+i*45, 159);
    });
  } else {
    ctx.fillStyle = '#e2f4ff';
    ctx.font = '49px Georgia, serif';
    ctx.fillText('∫ x eˣ² dx', 77, 103);
  }
}

export function workstationTexture(id) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 178;
  const context = canvas.getContext('2d');
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  panel(context, id, 0);
  return {
    texture, color: new Color('#fff'),
    update(step) { panel(context, id, step % (board.duration + 1)); texture.needsUpdate = true; },
  };
}
