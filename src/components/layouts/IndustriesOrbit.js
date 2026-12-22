'use client';

import { useEffect, useRef } from 'react';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';

const LAND = [
  [[-168, 66], [-160, 71], [-140, 70], [-128, 71], [-110, 74], [-95, 74], [-82, 73], [-70, 68], [-62, 60], [-56, 52], [-64, 47], [-70, 45], [-67, 44], [-70, 42], [-74, 40], [-76, 35], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-94, 29], [-97, 26], [-97, 22], [-105, 22], [-110, 24], [-114, 28], [-117, 32], [-120, 34], [-124, 40], [-124, 48], [-128, 51], [-132, 55], [-136, 58], [-148, 60], [-158, 58], [-165, 61], [-168, 66]],
  [[-73, 78], [-68, 76], [-60, 82], [-45, 83], [-30, 82], [-20, 76], [-22, 70], [-30, 68], [-42, 60], [-50, 62], [-55, 66], [-62, 70], [-68, 74], [-73, 78]],
  [[-80, 9], [-77, 8], [-75, 10], [-71, 12], [-67, 11], [-62, 10], [-60, 8], [-55, 6], [-51, 4], [-50, 0], [-48, -2], [-44, -2], [-35, -5], [-35, -8], [-39, -13], [-39, -18], [-40, -22], [-42, -23], [-48, -28], [-52, -32], [-53, -34], [-57, -38], [-62, -40], [-65, -45], [-68, -52], [-68, -55], [-72, -52], [-74, -48], [-73, -42], [-72, -36], [-71, -30], [-71, -18], [-76, -14], [-77, -12], [-79, -6], [-80, -2], [-79, 2], [-78, 7], [-80, 9]],
  [[-9, 37], [-9, 42], [-8, 43], [-2, 43], [3, 42], [0, 39], [-5, 36], [-9, 37]],
  [[-5, 50], [-6, 55], [-5, 58], [-3, 59], [0, 58], [2, 53], [1, 51], [-2, 50], [-5, 50]],
  [[-10, 52], [-10, 55], [-7, 55], [-6, 52], [-8, 51], [-10, 52]],
  [[5, 58], [5, 62], [8, 63], [12, 65], [16, 69], [21, 70], [25, 71], [28, 70], [31, 70], [28, 66], [24, 65], [22, 60], [18, 59], [12, 58], [10, 57], [8, 58], [5, 58]],
  [[-4, 48], [-2, 51], [2, 51], [4, 52], [7, 53], [8, 55], [10, 54], [14, 54], [14, 51], [12, 49], [8, 49], [7, 47], [6, 45], [3, 43], [0, 43], [-1, 46], [-4, 47], [-4, 48]],
  [[7, 44], [10, 44], [12, 42], [14, 41], [16, 41], [18, 40], [16, 38], [15, 37], [13, 38], [12, 41], [10, 43], [7, 44]],
  [[13, 45], [16, 46], [19, 45], [20, 42], [19, 40], [16, 41], [14, 42], [13, 45]],
  [[20, 40], [22, 42], [26, 42], [28, 41], [29, 41], [28, 38], [26, 36], [23, 36], [21, 38], [20, 40]],
  [[14, 54], [18, 55], [22, 55], [24, 57], [28, 59], [30, 60], [28, 56], [24, 52], [22, 49], [20, 49], [18, 50], [16, 51], [14, 54]],
  [[-17, 21], [-16, 16], [-17, 14], [-16, 12], [-14, 10], [-10, 6], [-8, 5], [-5, 5], [0, 5], [5, 4], [9, 4], [10, 2], [9, -1], [12, -5], [13, -8], [12, -14], [12, -17], [14, -22], [15, -27], [18, -34], [20, -35], [26, -34], [28, -33], [32, -29], [33, -26], [35, -22], [40, -16], [40, -11], [43, -2], [43, 2], [51, 12], [43, 12], [42, 15], [40, 15], [38, 18], [34, 28], [32, 31], [25, 32], [20, 32], [10, 33], [10, 37], [3, 37], [-2, 35], [-6, 35], [-9, 32], [-13, 28], [-17, 21]],
  [[43, -12], [47, -13], [50, -16], [47, -25], [44, -25], [43, -20], [43, -12]],
  [[27, 36], [30, 37], [34, 36], [36, 36], [36, 32], [34, 31], [32, 31], [29, 33], [27, 36]],
  [[34, 31], [36, 33], [36, 36], [40, 37], [44, 37], [48, 30], [50, 27], [52, 26], [56, 26], [58, 24], [56, 22], [52, 17], [48, 14], [44, 12], [43, 13], [42, 16], [39, 18], [38, 22], [36, 28], [34, 31]],
  [[44, 37], [46, 39], [48, 40], [50, 39], [49, 37], [46, 36], [44, 37]],
  [[50, 40], [54, 42], [58, 42], [62, 40], [66, 38], [70, 38], [74, 37], [74, 32], [70, 28], [66, 25], [62, 25], [58, 26], [54, 28], [52, 32], [50, 36], [50, 40]],
  [[68, 24], [70, 22], [72, 21], [73, 16], [76, 10], [77, 8], [80, 10], [80, 14], [82, 16], [80, 20], [78, 22], [74, 24], [70, 24], [68, 24]],
  [[80, 6], [81, 9], [82, 7], [81, 6], [80, 6]],
  [[74, 37], [80, 36], [86, 34], [90, 28], [92, 27], [94, 28], [97, 28], [98, 25], [100, 22], [102, 18], [105, 16], [107, 14], [109, 14], [109, 18], [108, 21], [106, 22], [109, 21], [110, 18], [109, 12], [106, 10], [104, 10], [102, 14], [100, 16], [98, 12], [97, 8], [98, 4], [100, 2], [102, 2], [104, 1], [103, 4], [100, 7], [98, 10], [97, 14], [95, 16], [92, 21], [90, 22], [88, 22], [86, 21], [80, 22], [78, 24], [80, 28], [84, 28], [88, 27], [90, 28], [92, 28], [94, 29], [96, 28], [97, 26], [94, 24], [90, 24], [86, 26], [80, 28], [76, 30], [74, 32], [72, 34], [74, 37]],
  [[78, 32], [82, 32], [86, 30], [90, 28], [92, 28], [94, 30], [96, 32], [98, 34], [100, 36], [104, 38], [108, 40], [112, 40], [116, 40], [120, 40], [122, 38], [122, 32], [120, 28], [118, 24], [114, 22], [110, 20], [108, 21], [106, 22], [104, 23], [100, 22], [98, 24], [97, 28], [94, 28], [90, 28], [86, 28], [82, 30], [78, 32]],
  [[126, 34], [128, 35], [129, 37], [129, 39], [127, 39], [126, 38], [125, 36], [126, 34]],
  [[130, 31], [132, 32], [135, 33.5], [138, 34.8], [140.2, 35.6], [141.4, 37.5], [141.8, 40.5], [141.2, 42.8], [140.2, 41.5], [139.2, 38.2], [138.2, 36.4], [136.2, 35.2], [134, 34.2], [132, 33.2], [130.4, 32.2], [130, 31]],
  [[95, 6], [98, 4], [100, 2], [103, 1], [104, 2], [102, 4], [99, 6], [95, 6]],
  [[105, -6], [110, -7], [114, -8], [116, -8], [114, -6], [110, -6], [105, -6]],
  [[114, 4], [117, 5], [119, 2], [117, -2], [114, -3], [110, -2], [109, 1], [111, 3], [114, 4]],
  [[120, 6], [122, 10], [124, 12], [122, 16], [120, 18], [120, 14], [119, 10], [120, 6]],
  [[130, -2], [136, -2], [141, -4], [147, -6], [150, -8], [147, -10], [141, -8], [136, -6], [132, -4], [130, -2]],
  [[113, -22], [114, -28], [116, -34], [120, -34], [124, -33], [128, -32], [132, -32], [136, -35], [138, -36], [140, -38], [144, -38], [146, -39], [150, -37], [153, -32], [153, -28], [150, -24], [146, -20], [142, -12], [136, -12], [132, -12], [128, -14], [124, -16], [116, -20], [113, -22]],
  [[166, -46], [168, -46], [171, -44], [174, -41], [176, -38], [178, -38], [176, -41], [173, -44], [170, -46], [166, -46]],
  [[30, 60], [32, 64], [40, 67], [50, 70], [60, 72], [70, 73], [80, 74], [100, 76], [120, 74], [140, 72], [160, 70], [170, 68], [180, 66], [180, 62], [170, 60], [160, 59], [150, 58], [142, 54], [140, 50], [135, 46], [132, 43], [128, 42], [120, 42], [110, 44], [100, 48], [90, 50], [80, 52], [70, 54], [60, 55], [50, 54], [40, 52], [32, 56], [30, 60]],
];

const PINS = [
  { lon: 72.6, lat: 23.3 },
  { lon: -79.4, lat: 43.7 },
  { lon: -74.0, lat: 40.7 },
  { lon: 55.3, lat: 25.2 },
  { lon: 103.8, lat: 1.3 },
  { lon: 151.2, lat: -33.9 },
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const crosses = yi > lat !== yj > lat;
    if (crosses && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 0.0000001) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function isLand(lon, lat) {
  if (lat < -60) return lat < -72;
  return LAND.some((poly) => pointInPoly(lon, lat, poly));
}

function latLonToPoint(lat, lon) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

function buildLandPoints() {
  const points = [];

  let row = 0;
  for (let lat = -56; lat <= 76; lat += 1.45) {
    const lonStep = 1.45 / Math.max(0.28, Math.cos((lat * Math.PI) / 180));
    const offset = row % 2 === 0 ? 0 : lonStep / 2;
    for (let lon = -180 + offset; lon < 180; lon += lonStep) {
      if (isLand(lon, lat)) points.push(latLonToPoint(lat, lon));
    }
    row += 1;
  }

  return points;
}

function buildStars(count) {
  const stars = [];
  let seed = 17;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: next(),
      y: next(),
      r: 0.4 + next() * 0.9,
      a: 0.18 + next() * 0.45,
    });
  }

  return stars;
}

const LAND_POINTS = buildLandPoints();
const STARS = buildStars(70);
const PIN_POINTS = PINS.map((pin) => latLonToPoint(pin.lat, pin.lon));

function rotateY(point, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x * cos - point.z * sin,
    y: point.y,
    z: point.x * sin + point.z * cos,
  };
}

export default function IndustriesOrbit({ active }) {
  const canvasRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    let frame = 0;
    let running = true;
    const started = performance.now();

    const draw = (now) => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth || canvas.clientWidth;
      const height = parent?.clientHeight || canvas.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      context.fillStyle = '#02040a';
      context.fillRect(0, 0, width, height);

      STARS.forEach((star) => {
        context.beginPath();
        context.fillStyle = `rgba(226, 236, 255, ${star.a})`;
        context.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
        context.fill();
      });

      const angle = reduceMotion ? 1.92 : 1.92 + ((now - started) / 18000) * Math.PI * 2;
      const cx = width * 0.5;
      const cy = height * 0.96;
      const radius = Math.min(width, height) * 0.56;

      context.beginPath();
      context.fillStyle = '#05070d';
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.fill();

      context.save();
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.clip();
      context.strokeStyle = 'rgba(186, 204, 230, 0.16)';
      context.lineWidth = 0.7;

      for (let lat = -60; lat <= 60; lat += 20) {
        context.beginPath();
        let drawing = false;
        for (let lon = -180; lon <= 180; lon += 3) {
          const point = rotateY(latLonToPoint(lat, lon), angle);
          if (point.z < 0.02) {
            drawing = false;
            continue;
          }
          const x = cx + point.x * radius;
          const y = cy - point.y * radius;
          if (!drawing) {
            context.moveTo(x, y);
            drawing = true;
          } else {
            context.lineTo(x, y);
          }
        }
        context.stroke();
      }

      for (let lon = -180; lon < 180; lon += 20) {
        context.beginPath();
        let drawing = false;
        for (let lat = -80; lat <= 80; lat += 3) {
          const point = rotateY(latLonToPoint(lat, lon), angle);
          if (point.z < 0.02) {
            drawing = false;
            continue;
          }
          const x = cx + point.x * radius;
          const y = cy - point.y * radius;
          if (!drawing) {
            context.moveTo(x, y);
            drawing = true;
          } else {
            context.lineTo(x, y);
          }
        }
        context.stroke();
      }
      context.restore();

      context.beginPath();
      context.strokeStyle = 'rgba(210, 222, 240, 0.28)';
      context.lineWidth = 1;
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.stroke();

      const projected = LAND_POINTS.map((point) => {
        const rotated = rotateY(point, angle);
        return {
          x: cx + rotated.x * radius,
          y: cy - rotated.y * radius,
          z: rotated.z,
        };
      }).sort((a, b) => a.z - b.z);

      projected.forEach((point) => {
        if (point.y > height + 4 || point.y < 0) return;
        const depth = (point.z + 1) / 2;
        const front = point.z > 0.02;
        if (!front && point.z < -0.15) return;
        const size = (front ? 0.85 : 0.55) + depth * 0.7;
        const alpha = front ? 0.42 + depth * 0.55 : 0.12;
        context.beginPath();
        context.fillStyle = `rgba(236, 242, 255, ${alpha})`;
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fill();
      });

      PIN_POINTS.forEach((pin) => {
        const rotated = rotateY(pin, angle);
        if (rotated.z < 0.12) return;
        const x = cx + rotated.x * radius;
        const y = cy - rotated.y * radius;
        if (y > height - 2) return;
        const pulse = reduceMotion ? 1 : 0.7 + Math.sin(now / 380) * 0.3;
        context.strokeStyle = `rgba(255, 92, 78, ${0.55 * pulse})`;
        context.lineWidth = 1.2;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + rotated.x * 16, y - rotated.y * 16 - 10);
        context.stroke();
        context.beginPath();
        context.fillStyle = `rgba(255, 92, 78, ${0.22 * pulse})`;
        context.arc(x, y, 6.5, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.fillStyle = '#ff6a5c';
        context.arc(x, y, 2.1, 0, Math.PI * 2);
        context.fill();
      });
    };

    const tick = (now) => {
      if (!running) return;
      draw(now);
      if (active && !reduceMotion) frame = requestAnimationFrame(tick);
    };

    draw(performance.now());
    if (active && !reduceMotion) frame = requestAnimationFrame(tick);

    const observer = new ResizeObserver(() => draw(performance.now()));
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active, reduceMotion]);

  return (
    <span className="industries-orbit">
      <canvas ref={canvasRef} className="industries-orbit-canvas" aria-hidden="true" />
      <span className="industries-orbit-brand">
        <span className="industries-orbit-logo" />
      </span>
    </span>
  );
}
