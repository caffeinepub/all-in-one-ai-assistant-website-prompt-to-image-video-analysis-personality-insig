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

export async function generateProceduralVideo(prompt: string): Promise<string> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  canvas.width = 640;
  canvas.height = 640;

  const seed = hashString(prompt);
  const rng = new SeededRandom(seed);

  // Animation parameters derived from prompt
  const particleCount = 20 + rng.nextInt(0, 30);
  const baseHue = rng.nextInt(0, 360);
  const animationSpeed = 0.5 + rng.next() * 1.5;

  const particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    hue: number;
  }> = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: rng.next() * canvas.width,
      y: rng.next() * canvas.height,
      vx: (rng.next() - 0.5) * 2 * animationSpeed,
      vy: (rng.next() - 0.5) * 2 * animationSpeed,
      size: 10 + rng.next() * 30,
      hue: (baseHue + rng.nextInt(-30, 30)) % 360,
    });
  }

  const stream = canvas.captureStream(30);
  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: 'video/webm;codecs=vp9',
  });

  const chunks: Blob[] = [];
  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  return new Promise((resolve, reject) => {
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      resolve(url);
    };

    mediaRecorder.onerror = (e) => {
      reject(e);
    };

    mediaRecorder.start();

    let frame = 0;
    const totalFrames = 90; // 3 seconds at 30fps

    const animate = () => {
      if (frame >= totalFrames) {
        mediaRecorder.stop();
        return;
      }

      // Background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 2
      );
      gradient.addColorStop(0, `oklch(0.15 0.05 ${baseHue})`);
      gradient.addColorStop(1, `oklch(0.08 0.08 ${(baseHue + 60) % 360})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        const pulse = Math.sin(frame * 0.1 + p.x * 0.01) * 0.3 + 0.7;
        const size = p.size * pulse;

        ctx.fillStyle = `oklch(0.6 0.2 ${p.hue} / 0.6)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `oklch(0.8 0.15 ${p.hue} / 0.3)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      frame++;
      requestAnimationFrame(animate);
    };

    animate();
  });
}
