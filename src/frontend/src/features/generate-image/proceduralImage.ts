function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed % 2147483647;
    if (this.seed <= 0) this.seed += 2147483646;
  }

  next(): number {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

export async function generateProceduralImage(prompt: string): Promise<string> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  canvas.width = 800;
  canvas.height = 800;

  const seed = hashString(prompt);
  const rng = new SeededRandom(seed);

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  const hue1 = rng.nextInt(0, 360);
  const hue2 = (hue1 + rng.nextInt(30, 90)) % 360;
  gradient.addColorStop(0, `oklch(${0.2 + rng.next() * 0.3} 0.15 ${hue1})`);
  gradient.addColorStop(1, `oklch(${0.3 + rng.next() * 0.3} 0.15 ${hue2})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Generate shapes based on prompt characteristics
  const shapeCount = 5 + rng.nextInt(0, 10);
  
  for (let i = 0; i < shapeCount; i++) {
    const x = rng.next() * canvas.width;
    const y = rng.next() * canvas.height;
    const size = 50 + rng.next() * 200;
    const hue = rng.nextInt(0, 360);
    const lightness = 0.4 + rng.next() * 0.4;
    const chroma = 0.1 + rng.next() * 0.15;
    const alpha = 0.3 + rng.next() * 0.4;

    ctx.fillStyle = `oklch(${lightness} ${chroma} ${hue} / ${alpha})`;
    ctx.strokeStyle = `oklch(${lightness + 0.1} ${chroma + 0.05} ${hue} / ${alpha + 0.2})`;
    ctx.lineWidth = 2 + rng.next() * 4;

    const shapeType = rng.nextInt(0, 3);
    
    ctx.beginPath();
    if (shapeType === 0) {
      // Circle
      ctx.arc(x, y, size, 0, Math.PI * 2);
    } else if (shapeType === 1) {
      // Rectangle
      ctx.rect(x - size / 2, y - size / 2, size, size);
    } else if (shapeType === 2) {
      // Triangle
      ctx.moveTo(x, y - size / 2);
      ctx.lineTo(x + size / 2, y + size / 2);
      ctx.lineTo(x - size / 2, y + size / 2);
      ctx.closePath();
    } else {
      // Polygon
      const sides = rng.nextInt(5, 8);
      for (let j = 0; j < sides; j++) {
        const angle = (j / sides) * Math.PI * 2;
        const px = x + Math.cos(angle) * size;
        const py = y + Math.sin(angle) * size;
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
    
    ctx.fill();
    ctx.stroke();
  }

  // Add some noise/texture
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (rng.next() - 0.5) * 10;
    data[i] += noise;
    data[i + 1] += noise;
    data[i + 2] += noise;
  }
  ctx.putImageData(imageData, 0, 0);

  return canvas.toDataURL('image/png');
}
