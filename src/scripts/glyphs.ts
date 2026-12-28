// Draws a picture in a grid of characters. The characters are the project's own stack, typed in a loop.
const LENS = 13; // radius of the pointer lens, in rows
const NOISE = '01<>[]{}/\\|=+*#%&$?;:';

interface Frame {
  fg: string[];
  bg: string[];
  text: string;
}

export class GlyphScreen {
  private ctx: CanvasRenderingContext2D;
  private cw = 7;
  private ch = 12;
  private cols = 0;
  private rows = 0;
  private next: Frame | null = null;
  private last: Frame | null = null;
  private image: HTMLImageElement | null = null;
  private text = '';
  private start = 0;
  private raf = 0;
  private token = 0;
  private pointer = { x: 0, y: 0, power: 0, target: 0 };
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private cache = new Map<string, HTMLImageElement>();
  private playing = false;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    new ResizeObserver(() => this.resize()).observe(canvas);
    if (!this.still) {
      canvas.addEventListener('pointermove', (e) => {
        const box = canvas.getBoundingClientRect();
        this.pointer.x = (e.clientX - box.left) / this.cw;
        this.pointer.y = (e.clientY - box.top) / this.ch;
        this.pointer.target = 1;
        this.wake();
      });
      canvas.addEventListener('pointerleave', () => {
        this.pointer.target = 0;
        this.wake();
      });
    }
  }

  preload(src: string): Promise<HTMLImageElement> {
    const known = this.cache.get(src);
    const img = known ?? new Image();
    if (!known) {
      img.src = src;
      this.cache.set(src, img);
    }
    return img.decode().then(() => img);
  }

  async show(src: string, text: string) {
    const token = ++this.token;
    const [img] = await Promise.all([this.preload(src), document.fonts.load('11px "Departure Mono"')]);
    if (token !== this.token) return; // a later choice won
    this.last = this.next;
    this.image = img;
    this.text = text;
    this.next = this.sample();
    this.start = performance.now();
    this.wake();
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Finer characters on a small screen, so the picture stays readable.
    [this.cw, this.ch] = w < 560 ? [5, 8] : [7, 12];
    this.cols = Math.ceil(w / this.cw);
    this.rows = Math.ceil(h / this.ch);
    this.last = null;
    if (this.image) {
      this.next = this.sample();
      if (!this.playing) this.draw(Infinity);
    }
  }

  private sample(): Frame | null {
    const { cols, rows, image } = this;
    if (!cols || !rows || !image) return null;
    const small = document.createElement('canvas');
    small.width = cols;
    small.height = rows;
    const c = small.getContext('2d', { willReadFrequently: true })!;
    // Fit the picture in real pixels, then squash it to the grid.
    const scale = Math.min((cols * this.cw) / image.width, (rows * this.ch) / image.height);
    const w = (image.width * scale) / this.cw;
    const h = (image.height * scale) / this.ch;
    c.imageSmoothingQuality = 'high';
    c.drawImage(image, (cols - w) / 2, (rows - h) / 2, w, h);
    const px = c.getImageData(0, 0, cols, rows).data;
    const fg: string[] = [];
    const bg: string[] = [];
    for (let i = 0; i < px.length; i += 4) {
      const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
      const light = Math.max(r, g, b);
      if (light < 26) {
        fg.push('');
        bg.push('');
        continue;
      }
      // Inverse video on bright cells, so the letters never wash the picture out.
      const k = light > 150 ? 0.42 : Math.min(1.9, 255 / light);
      fg.push(`rgb(${(r * k) | 0},${(g * k) | 0},${(b * k) | 0})`);
      bg.push(`rgba(${r},${g},${b},${light > 150 ? 0.95 : 0.8})`);
    }
    return { fg, bg, text: this.text };
  }

  private wake() {
    if (!this.raf && !this.playing) this.raf = requestAnimationFrame(this.tick);
  }

  // Runs only while something changes, then stops.
  private tick = (now: number) => {
    this.raf = 0;
    if (this.playing) return;
    const p = this.pointer;
    p.power += (p.target - p.power) * 0.14;
    if (Math.abs(p.target - p.power) < 0.01) p.power = p.target;
    const elapsed = this.still ? Infinity : now - this.start;
    this.draw(elapsed);
    if (elapsed < 1000 || p.power !== p.target) this.wake();
  };

  private draw(elapsed: number) {
    const { ctx, cols, rows, next, last, pointer } = this;
    if (!next) return;
    ctx.clearRect(0, 0, cols * this.cw, rows * this.ch);
    ctx.font = `${this.cw === 5 ? 8 : 11}px "Departure Mono"`;
    ctx.textBaseline = 'top';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        // Each cell switches at its own time: a sweep from the left, roughened.
        const at = (x / cols) * 520 + ((i * 7919) % 97) * 3;
        const frame = elapsed < at ? last : next;
        if (!frame) continue;
        let from = i;
        if (pointer.power > 0) {
          const dx = ((x - pointer.x) * this.cw) / this.ch;
          const dy = y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < LENS) {
            const pull = pointer.power * 0.55 * (1 - d / LENS);
            const sx = Math.round(x - ((dx * this.ch) / this.cw) * pull);
            const sy = Math.round(y - dy * pull);
            if (sx >= 0 && sx < cols && sy >= 0 && sy < rows) from = sy * cols + sx;
          }
        }
        if (!frame.fg[from]) continue;
        ctx.fillStyle = frame.bg[from];
        ctx.fillRect(x * this.cw, y * this.ch, this.cw, this.ch);
        const turning = elapsed >= at && elapsed < at + 150;
        ctx.fillStyle = frame.fg[from];
        ctx.fillText(turning ? NOISE[(i + ((elapsed / 50) | 0)) % NOISE.length] : frame.text[i % frame.text.length], x * this.cw, y * this.ch);
      }
    }
  }

  /** Snake on the same screen. Resolves with the score when the game ends. */
  snake(words: string): Promise<number> {
    if (this.playing) return Promise.resolve(0);
    this.playing = true;
    const { ctx, canvas } = this;
    const size = 22;
    const w = Math.floor(canvas.clientWidth / size);
    const h = Math.floor(canvas.clientHeight / size);
    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue('--screen-ink');
    const hot = css.getPropertyValue('--screen-hot');
    let body = [[4, h >> 1], [3, h >> 1], [2, h >> 1]];
    let dir = [1, 0];
    let turn = dir;
    let score = 0;
    let food = [w >> 1, h >> 1];
    const steer = (x: number, y: number) => {
      if (x !== -dir[0] || y !== -dir[1]) turn = [x, y];
    };
    return new Promise((done) => {
      const end = () => {
        clearInterval(timer);
        removeEventListener('keydown', key, true);
        canvas.removeEventListener('pointerdown', tap);
        this.playing = false;
        this.draw(Infinity);
        done(score);
      };
      const key = (e: KeyboardEvent) => {
        const to = ({ ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] } as Record<string, number[]>)[e.key];
        if (e.key === 'Escape') end();
        else if (to) steer(to[0], to[1]);
        else return;
        e.preventDefault();
        e.stopPropagation();
      };
      // On a phone: tap the side the snake should turn to.
      const tap = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        const x = e.clientX - box.left - (body[0][0] + 0.5) * size;
        const y = e.clientY - box.top - (body[0][1] + 0.5) * size;
        if (dir[0]) steer(0, Math.sign(y) || 1);
        else steer(Math.sign(x) || 1, 0);
      };
      const step = () => {
        dir = turn;
        const head = [body[0][0] + dir[0], body[0][1] + dir[1]];
        if (head[0] < 0 || head[1] < 0 || head[0] >= w || head[1] >= h || body.some(([x, y]) => x === head[0] && y === head[1])) return end();
        body = [head, ...body];
        if (head[0] === food[0] && head[1] === food[1]) {
          score++;
          do food = [Math.floor(Math.random() * w), Math.floor(Math.random() * h)];
          while (body.some(([x, y]) => x === food[0] && y === food[1]));
        } else body.pop();
        paint();
      };
      const paint = () => {
        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
        ctx.font = '22px "Departure Mono"';
        ctx.textBaseline = 'top';
        ctx.fillStyle = ink;
        ctx.strokeStyle = ink;
        ctx.strokeRect(0.5, 0.5, w * size - 1, h * size - 1);
        // The snake eats the letters of the project names and carries them.
        body.forEach(([x, y], i) => ctx.fillText(i ? words[(i - 1) % words.length] : '@', x * size + 4, y * size));
        ctx.fillStyle = hot;
        ctx.fillText(words[(body.length - 1) % words.length], food[0] * size + 4, food[1] * size);
      };
      addEventListener('keydown', key, true);
      canvas.addEventListener('pointerdown', tap);
      paint();
      const timer = setInterval(step, 125);
    });
  }
}
