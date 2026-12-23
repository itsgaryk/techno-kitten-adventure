// The parts of XNA 4.0 that the game uses, on WebGL 2, Web Audio and browser input.
// Names and behaviour follow XNA; members in lower case at the end of a class are for main.js.

// ---- language helpers for the converted code ----

/** A C# `ref` argument. */
export class Ref {
	constructor(get, set) { this.get = get; this.set = set; }
	get v() { return this.get(); }
	set v(value) { this.set(value); }
}

export const combine = (a, b) => (a ? (...args) => { a(...args); b(...args); } : b);

export class Dictionary {
	map = new Map();
	Add(key, value) { this.map.set(key, value); }
	get(key) { return this.map.get(key); }
}

export class Queue {
	items = [];
	get length() { return this.items.length; }
	Enqueue(item) { this.items.push(item); }
	Dequeue() { return this.items.shift(); }
	Clear() { this.items.length = 0; }
}

export class Random {
	NextDouble() { return Math.random(); }
	Next(min, max) {
		if (max === undefined) { max = min; min = 0; }
		return min + Math.floor(Math.random() * (max - min));
	}
}

export class EventArgs { static Empty = new EventArgs(); $ctor() { return this; } }

// ---- maths ----

export class Vector2 {
	constructor(x = 0, y = 0) { this.X = x; this.Y = y; }
	static get Zero() { return new Vector2(0, 0); }
	static get One() { return new Vector2(1, 1); }
	static add(a, b) { return new Vector2(a.X + b.X, a.Y + b.Y); }
	static sub(a, b) { return new Vector2(a.X - b.X, a.Y - b.Y); }
	static neg(a) { return new Vector2(-a.X, -a.Y); }
	static mul(a, b) { return typeof a === 'number' ? new Vector2(a * b.X, a * b.Y) : new Vector2(a.X * b, a.Y * b); }
	static div(a, b) { return new Vector2(a.X / b, a.Y / b); }
	static Distance(a, b) { return Math.hypot(a.X - b.X, a.Y - b.Y); }
	static Lerp(a, b, t) { return new Vector2(a.X + (b.X - a.X) * t, a.Y + (b.Y - a.Y) * t); }
	static Normalize(a) { return Vector2.div(a, a.Length()); }
	Length() { return Math.hypot(this.X, this.Y); }
	c() { return new Vector2(this.X, this.Y); }
}

export class Vector3 {
	constructor(x = 0, y = 0, z = 0) { this.X = x; this.Y = y; this.Z = z; }
	static get One() { return new Vector3(1, 1, 1); }
	c() { return new Vector3(this.X, this.Y, this.Z); }
}

export class Vector4 {
	constructor(x = 0, y = 0, z = 0, w = 0) {
		if (x instanceof Vector3) { w = y; ({ X: x, Y: y, Z: z } = x); }
		this.X = x; this.Y = y; this.Z = z; this.W = w;
	}
	c() { return new Vector4(this.X, this.Y, this.Z, this.W); }
}

export class Rectangle {
	constructor(x = 0, y = 0, width = 0, height = 0) { this.X = x; this.Y = y; this.Width = width; this.Height = height; }
	Intersects(r) {
		return r.X < this.X + this.Width && this.X < r.X + r.Width && r.Y < this.Y + this.Height && this.Y < r.Y + r.Height;
	}
	c() { return new Rectangle(this.X, this.Y, this.Width, this.Height); }
}

const byte = v => (v <= 0 ? 0 : v >= 255 ? 255 : v | 0);

/** Never changed after it is made, so it needs no copying. */
export class Color {
	constructor(r, g, b, a = 255) {
		if (r === undefined) { this.packed = 0; return; }
		if (typeof r === 'object') {
			a = r instanceof Vector4 ? byte(r.W * 255 + 0.5) : 255;
			({ X: r, Y: g, Z: b } = r);
			r = r * 255 + 0.5; g = g * 255 + 0.5; b = b * 255 + 0.5;
		}
		this.packed = (byte(r) | byte(g) << 8 | byte(b) << 16 | a << 24) >>> 0;
	}
	static of(packed) { const c = new Color(); c.packed = packed >>> 0; return c; }
	static mul(c, scale) {
		const p = c.packed;
		return new Color((p & 255) * scale, (p >> 8 & 255) * scale, (p >> 16 & 255) * scale, byte((p >>> 24) * scale));
	}
	static eq(a, b) { return a.packed === b.packed; }
	static ne(a, b) { return a.packed !== b.packed; }
	ToVector3() { const p = this.packed; return new Vector3((p & 255) / 255, (p >> 8 & 255) / 255, (p >> 16 & 255) / 255); }
}
for (const [name, rgb] of Object.entries({
	Black: 0x000000, Blue: 0x0000ff, Green: 0x008000, GreenYellow: 0xadff2f, Indigo: 0x4b0082, LimeGreen: 0x32cd32,
	Orange: 0xffa500, Red: 0xff0000, Violet: 0xee82ee, White: 0xffffff, Yellow: 0xffff00
})) Color[name] = new Color(rgb >> 16, rgb >> 8 & 255, rgb & 255);

// ---- loading ----

export const loader = {
	base: 'content/',
	/** Raise this when a file in content/ changes, because browsers keep those files for a day. */
	version: 7,
	manifest: null,
	/** Everything still loading. */
	pending: new Set(),
	/** The part of it that the next frame needs. */
	urgent: new Set(),
	/** What could not be loaded, with the function that tries again. */
	broken: new Map(),
	async open() { this.manifest = JSON.parse(await (await this.fetch('manifest.json')).text()); },
	/** Fetch a file as a blob. How far it is goes into item.progress. */
	async fetch(path, item = {}) {
		for (let attempt = 0; ; attempt++) {
			try {
				const response = await fetch(`${this.base}${path}?v=${this.version}`);
				if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
				const progress = item.progress = { loaded: 0, total: +response.headers.get('content-length') };
				const parts = [];
				for (let reader = response.body.getReader(), part; !(part = await reader.read()).done;) {
					parts.push(part.value);
					progress.loaded += part.value.length;
				}
				return new Blob(parts, { type: response.headers.get('content-type') ?? '' });
			} catch (error) {
				if (attempt === 2) throw error;
				await new Promise(done => setTimeout(done, 500 * (attempt + 1)));
			}
		}
	},
	/** Load an item, after `start` if that is given. The promise ends when it has loaded or failed. */
	track(item, urgent, load, start) {
		this.pending.add(item);
		if (urgent) this.urgent.add(item);
		const run = () => load().then(() => this.forget(item), error => {
			console.error(error);
			if (this.pending.has(item)) this.broken.set(item, run);
		});
		return start ? start.then(run) : run();
	},
	forget(item) { for (const list of [this.pending, this.urgent, this.broken]) list.delete(item); },
	retry() {
		const again = [...this.broken.values()];
		this.broken.clear();
		for (const run of again) run();
	}
};

/** Menu art is fetched first; the rest starts once that has arrived. */
let menuArt = Promise.resolve();

export class ContentManager {
	constructor(services, root) { this.RootDirectory = root; this.loaded = new Map(); }
	Load(name) {
		const path = `${this.RootDirectory}/${name}`.split(/[\\/]+/).filter(Boolean).slice(1).join('/');
		if (!this.loaded.has(path)) this.loaded.set(path, this.create(path));
		return this.loaded.get(path);
	}
	create(path) {
		if (path.startsWith('Effects/')) return new Effect(+path.at(-1));
		if (path.startsWith('Music/')) return new Song(path);
		const texture = Texture2D.load(path);
		return loader.manifest.fonts[path] ? new SpriteFont(texture, loader.manifest.fonts[path]) : texture;
	}
	Unload() {
		for (const item of this.loaded.values()) item.Dispose?.();
		this.loaded.clear();
	}
}

// ---- graphics ----

const HEIGHT = 720;

/** The part of the game's space that is on screen. The original always showed x from 0 to 1280. A wider window shows more on
 *  both sides, so x runs from -margin to 1280 + margin, and y stays 0 to 720. */
export const view = {
	width: 1280,
	margin: 0,
	/** Width compared with the original. */
	get ratio() { return this.width / 1280; },
	resize(aspect) {
		this.width = 2 * Math.round(HEIGHT * Math.min(32 / 9, Math.max(16 / 10, aspect)) / 2);
		this.margin = (this.width - 1280) / 2;
	}
};

const MAX_QUADS = 4096;
let gl;

const VERTEX = `#version 300 es
in vec2 aPosition; in vec2 aUv; in vec4 aColor; in vec4 aBounds;
uniform float uFlip; uniform float uMargin;
out vec2 vUv; out vec4 vColor; flat out vec4 vBounds;
void main() {
	vUv = aUv; vColor = aColor; vBounds = aBounds;
	gl_Position = vec4((aPosition.x + uMargin) / (640.0 + uMargin) - 1.0, uFlip * (1.0 - aPosition.y / ${HEIGHT / 2}.0), 0.0, 1.0);
}`;

// Images are uploaded with premultiplied alpha; the scene texture holds the plain values the game drew.
// Reading stays inside the sprite's own part of the texture. Otherwise its edges mix with whatever lies next to it there,
// which shows as a thin line when the canvas is not exactly 1280x720.
const SPRITE = `uniform bool uPremultiplied;
flat in vec4 vBounds;
void main() {
	vec4 t = texture(uTexture, clamp(vUv, vBounds.xy, vBounds.zw));
	if (!uPremultiplied) t.rgb *= t.a;
	oColor = vec4(t.rgb * vColor.rgb * vColor.a, t.a * vColor.a);
}`;

// Rewritten by hand from the Xbox 360 shader code in assets/Effects/effect0.fxo to effect4.fxo.
const EFFECTS = [
	// BlurDirectional
	`uniform vec2 Offset;
	void main() {
		vec2 stepUv = Offset * 0.01 * vColor.a / vec2(uWide, 1.0);
		vec4 sum = vec4(0.0, 0.0, 0.0, 1.0);
		for (int i = 1; i <= 9; i++) sum += texture(uTexture, vUv - float(i) * stepUv);
		oColor = sum / 9.0;
	}`,
	// EdgeDetectDark
	`const vec2 INTERVAL = vec2(0.00078125, 0.00138889);
	void main() {
		vec3 sum = 9.0 * texture(uTexture, vUv).rgb;
		for (int x = -1; x <= 1; x++)
			for (int y = -1; y <= 1; y++) sum -= texture(uTexture, vUv + vec2(x, y) * INTERVAL / vec2(uWide, 1.0)).rgb;
		oColor = vec4(sum, 1.0);
	}`,
	// Warp: inverts the colours inside a staggered grid of dots
	`uniform float Offset;
	const vec2 CELL = vec2(0.0390625, 0.0555556);
	void main() {
		vec4 t = texture(uTexture, vUv);
		float x = vUv.x * uWide + Offset;
		if (mod(vUv.y, 2.0 * CELL.y) > CELL.y) x += CELL.x / 2.0;
		vec2 d = vec2(mod(x, CELL.x), mod(vUv.y, CELL.y)) - CELL / 2.0;
		d.y *= 0.5625;
		if (length(d) < 0.0140625) t.rgb = 1.0 - t.rgb;
		oColor = t;
	}`,
	// SinWaves
	`uniform vec2 WaveDimensions; uniform float Timer;
	void main() {
		float wave = sin(vUv.x * uWide * WaveDimensions.x + Timer * 30.0 * vColor.a);
		oColor = texture(uTexture, vec2(vUv.x, vUv.y + wave * WaveDimensions.y));
	}`,
	// Drunk
	`uniform float Timer; uniform float Strength;
	void main() {
		oColor = texture(uTexture, vUv + Strength * vec2(cos(5.799924 * Timer) / uWide, sin(2.899962 * Timer)));
	}`
];

function program(fragment) {
	const p = gl.createProgram();
	const header = '#version 300 es\nprecision highp float;\nuniform sampler2D uTexture; uniform float uWide;\nin vec2 vUv; in vec4 vColor; out vec4 oColor;\n';
	for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, header + fragment]]) {
		const shader = gl.createShader(type);
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
		gl.attachShader(p, shader);
	}
	['aPosition', 'aUv', 'aColor', 'aBounds'].forEach((name, i) => gl.bindAttribLocation(p, i, name));
	gl.linkProgram(p);
	if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
	const uniforms = {};
	for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
		const { name } = gl.getActiveUniform(p, i);
		uniforms[name] = gl.getUniformLocation(p, name);
	}
	return { p, uniforms };
}

let sprite;
let stream;
/** Position, texture coordinates, colour and the bounds of the sprite in the texture. */
const VERTEX_WORDS = 9;
const VERTEX_BYTES = VERTEX_WORDS * 4;
const vertices = new ArrayBuffer(MAX_QUADS * 4 * VERTEX_BYTES);
const floats = new Float32Array(vertices);
const words = new Uint32Array(vertices);

function openGraphics(canvas) {
	gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
	if (!gl) throw new Error('This browser does not support WebGL 2.');
	sprite = program(SPRITE);
	stream = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, stream);
	gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
	gl.vertexAttribPointer(0, 2, gl.FLOAT, false, VERTEX_BYTES, 0);
	gl.vertexAttribPointer(1, 2, gl.FLOAT, false, VERTEX_BYTES, 8);
	gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, VERTEX_BYTES, 16);
	gl.vertexAttribPointer(3, 4, gl.FLOAT, false, VERTEX_BYTES, 20);
	for (let i = 0; i < 4; i++) gl.enableVertexAttribArray(i);
	const indices = new Uint16Array(MAX_QUADS * 6);
	for (let i = 0; i < MAX_QUADS; i++) indices.set([0, 1, 2, 2, 1, 3].map(k => i * 4 + k), i * 6);
	gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
	gl.enable(gl.BLEND);
}

export class BlendState { static NonPremultiplied = new BlendState(); }

export class Texture2D {
	premultiplied = true;
	ready = false;
	constructor(device, width, height) {
		this.Width = width;
		this.Height = height;
		this.id = gl.createTexture();
		this.bind();
		for (const [name, value] of [
			[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
			[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
		]) gl.texParameteri(gl.TEXTURE_2D, name, value);
	}
	bind() { gl.bindTexture(gl.TEXTURE_2D, this.id); }
	/** The game only does this for its one white pixel. */
	SetData(colors) {
		this.bind();
		const data = new Uint8Array(new Uint32Array(colors.map(c => c.packed)).buffer);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, this.Width, this.Height, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
		this.ready = true;
	}
	Dispose() {
		if (this.id) gl.deleteTexture(this.id);
		this.id = null;
		loader.forget(this);
	}
	static load(path) {
		const [width, height, type] = loader.manifest.textures[path];
		const texture = new Texture2D(null, width, height);
		const isMenu = !path.startsWith('Graphics/') || path.startsWith('Graphics/Menu/');
		const read = async () => {
			const blob = await loader.fetch(`${path}.${type}`, texture);
			const bitmap = await createImageBitmap(blob, { premultiplyAlpha: 'premultiply' });
			if (texture.id) {
				texture.bind();
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
				texture.ready = true;
			}
			bitmap.close();
		};
		const loaded = loader.track(texture, isMenu, read, isMenu ? undefined : menuArt);
		if (isMenu) menuArt = Promise.all([menuArt, loaded]);
		return texture;
	}
}

export class RenderTarget2D extends Texture2D {
	premultiplied = false;
	constructor(device, width, height) {
		super(device, width, height);
		this.fit(width);
		this.framebuffer = gl.createFramebuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.id, 0);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		this.ready = true;
	}
	fit(width) {
		this.Width = width;
		this.bind();
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, this.Height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
	}
}

let target = null;

class GraphicsDevice {
	SetRenderTarget(renderTarget) {
		target = renderTarget;
		if (target && target.Width !== view.width) target.fit(view.width);
		gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.framebuffer : null);
		if (target) gl.viewport(0, 0, target.Width, HEIGHT);
		else gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
		if (target) this.Clear(Color.Black);
	}
	Clear(color) {
		const { X, Y, Z } = color.ToVector3();
		gl.clearColor(X, Y, Z, 1);
		gl.clear(gl.COLOR_BUFFER_BIT);
	}
}

class Effect {
	constructor(index) {
		this.program = program(EFFECTS[index]);
		this.values = {};
		this.Parameters = { get: name => ({ SetValue: value => { this.values[name] = value; } }) };
	}
	apply() {
		gl.useProgram(this.program.p);
		for (const [name, value] of Object.entries(this.values)) {
			const at = this.program.uniforms[name];
			if (typeof value === 'number') gl.uniform1f(at, value);
			else gl.uniform2f(at, value.X, value.Y);
		}
	}
}

export class SpriteFont {
	constructor(texture, data) {
		this.texture = texture;
		this.lineSpacing = data.lineSpacing;
		this.spacing = data.spacing;
		this.glyphs = new Map(data.glyphs.map(g => [g.char, { ...g, rect: new Rectangle(...g.rect) }]));
	}
	/** Calls draw(glyph, x, y) for each character and returns the size of the text. */
	layout(text, draw) {
		let x = 0;
		let y = 0;
		let width = 0;
		let first = true;
		for (const char of text) {
			if (char === '\r') continue;
			if (char === '\n') { x = 0; y += this.lineSpacing; first = true; continue; }
			const glyph = this.glyphs.get(char);
			if (!glyph) throw new Error(`The font has no "${char}".`);
			const [left, middle, right] = glyph.kerning;
			x = first ? Math.max(left, 0) : x + this.spacing + left;
			first = false;
			draw?.(glyph, x + glyph.cropping[0], y + glyph.cropping[1]);
			x += middle;
			width = Math.max(width, x + Math.max(right, 0));
			x += right;
		}
		return new Vector2(width, text ? y + this.lineSpacing : 0);
	}
	MeasureString(text) { return this.layout(text); }
}

export class SpriteBatch {
	count = 0;
	texture = null;
	effect = null;
	/** Moves the points that sprites are placed at away from the middle, without changing the sprites. */
	spread = 1;
	/** Enlarges everything around the point (640, zoomY). */
	zoom = 1;
	zoomY = 360;
	Begin(sortMode, blendState, sampler, depth, rasterizer, effect = null) {
		this.effect = effect;
		// XNA's NonPremultiplied, allowing for textures that are premultiplied already. An effect gets AlphaBlend.
		if (effect) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		else gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
	}
	/** (texture, position | rectangle, color), (texture, position, source, color), or either with
	 *  source, color, rotation, origin, [scale when given a position], effects, depth. */
	Draw(texture, at, source, color, rotation = 0, origin = null, a = 1, b = 0) {
		if (source instanceof Color) { color = source; source = null; }
		if (at instanceof Rectangle) {
			const w = source ? source.Width : texture.Width;
			const h = source ? source.Height : texture.Height;
			const flip = arguments.length === 8 ? a : 0;
			this.quad(texture, at.X, at.Y, source, color, rotation, origin ? origin.X : 0, origin ? origin.Y : 0, at.Width / w, at.Height / h, flip);
		} else this.quad(texture, at.X, at.Y, source, color, rotation, origin ? origin.X : 0, origin ? origin.Y : 0, a, a, b);
	}
	DrawString(font, text, position, color, rotation, origin, scale) {
		font.layout(text, (glyph, x, y) =>
			this.quad(font.texture, position.X, position.Y, glyph.rect, color, rotation, origin.X - x, origin.Y - y, scale, scale, 0));
	}
	quad(texture, x, y, source, color, rotation, originX, originY, scaleX, scaleY, flip) {
		if (!texture.ready) {
			if (loader.pending.has(texture)) loader.urgent.add(texture);
			return;
		}
		if (texture instanceof RenderTarget2D) {
			// The game places the scene as if it were 1280 wide. A turned scene needs a little more size to keep the
			// corners covered when it is wider than that.
			originX += view.margin;
			if (rotation && view.margin > 0) {
				const cos = Math.cos(rotation);
				const sin = Math.abs(Math.sin(rotation));
				const grow = (cos + view.width / HEIGHT * sin) / (cos + 16 / 9 * sin);
				scaleX *= grow;
				scaleY *= grow;
			}
		}
		if (this.spread !== 1) x = 640 + (x - 640) * this.spread;
		if (this.zoom !== 1) {
			x = 640 + (x - 640) * this.zoom;
			y = this.zoomY + (y - this.zoomY) * this.zoom;
			scaleX *= this.zoom;
			scaleY *= this.zoom;
		}
		if (texture !== this.texture || this.count === MAX_QUADS) { this.flush(); this.texture = texture; }
		const sx = source ? source.X : 0;
		const sy = source ? source.Y : 0;
		const w = source ? source.Width : texture.Width;
		const h = source ? source.Height : texture.Height;
		const cos = rotation ? Math.cos(rotation) : 1;
		const sin = rotation ? Math.sin(rotation) : 0;
		const left = -originX * scaleX;
		const top = -originY * scaleY;
		const right = left + w * scaleX;
		const bottom = top + h * scaleY;
		let u0 = sx / texture.Width;
		let u1 = (sx + w) / texture.Width;
		let v0 = sy / texture.Height;
		let v1 = (sy + h) / texture.Height;
		const minU = u0 + 0.5 / texture.Width;
		const minV = v0 + 0.5 / texture.Height;
		const maxU = u1 - 0.5 / texture.Width;
		const maxV = v1 - 0.5 / texture.Height;
		if (flip & 1) [u0, u1] = [u1, u0];
		if (flip & 2) [v0, v1] = [v1, v0];
		let i = this.count++ * 4 * VERTEX_WORDS;
		const corner = (px, py, u, v) => {
			floats[i] = x + px * cos - py * sin;
			floats[i + 1] = y + px * sin + py * cos;
			floats[i + 2] = u;
			floats[i + 3] = v;
			words[i + 4] = color.packed;
			floats[i + 5] = minU;
			floats[i + 6] = minV;
			floats[i + 7] = maxU;
			floats[i + 8] = maxV;
			i += VERTEX_WORDS;
		};
		corner(left, top, u0, v0);
		corner(right, top, u1, v0);
		corner(left, bottom, u0, v1);
		corner(right, bottom, u1, v1);
	}
	flush() {
		if (this.count) {
			const { uniforms } = this.effect ? this.effect.program : sprite;
			if (this.effect) this.effect.apply();
			else {
				gl.useProgram(sprite.p);
				gl.uniform1i(uniforms.uPremultiplied, this.texture.premultiplied ? 1 : 0);
			}
			// The scene is drawn upside down so that its first row is the top, as in an uploaded image.
			gl.uniform1f(uniforms.uFlip, target ? -1 : 1);
			gl.uniform1f(uniforms.uMargin, view.margin);
			gl.uniform1f(uniforms.uWide, view.ratio);
			this.texture.bind();
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, floats, 0, this.count * 4 * VERTEX_WORDS);
			gl.drawElements(gl.TRIANGLES, this.count * 6, gl.UNSIGNED_SHORT, 0);
		}
		this.count = 0;
	}
	End() { this.flush(); this.texture = null; }
}

// ---- audio ----

let audio;
const cues = {};

class Song {
	constructor(path) {
		const read = async () => {
			const blob = await loader.fetch(`${path}.ogg`, this);
			if (!this.disposed) this.url = URL.createObjectURL(blob);
		};
		// The menu can start without its music; a stage cannot, because the song times its events.
		loader.track(this, false, read, path.endsWith('/MenuSong') ? menuArt : undefined);
	}
	Dispose() {
		this.disposed = true;
		loader.forget(this);
		if (this.url) URL.revokeObjectURL(this.url);
	}
}

function openAudio() {
	const context = new AudioContext();
	const element = new Audio();
	const music = context.createGain();
	const sounds = context.createGain();
	const master = context.createGain();
	const analyser = context.createAnalyser();
	analyser.fftSize = 512;
	analyser.minDecibels = -90;
	analyser.maxDecibels = -15;
	context.createMediaElementSource(element).connect(analyser).connect(music).connect(master).connect(context.destination);
	sounds.connect(master);
	audio = { context, element, master, music, sounds, analyser, bins: new Uint8Array(256) };
	for (const name of ['cat_01', 'cat_02', 'cat_03', 'cat_04'])
		menuArt.then(() => loader.fetch(`Cues/${name}.ogg`)).then(blob => blob.arrayBuffer()).then(b => context.decodeAudioData(b))
			.then(buffer => { cues[name] = buffer; }, console.error);
}

/** Set how loud "master", "music" or "sounds" is, from 0 to 100. Squared, because that sounds even to the ear. */
export function setVolume(name, percent) { audio[name].gain.value = (percent / 100) ** 2; }

export class MediaPlayer {
	static song = null;
	static state = 'stopped';
	static hidden = false;
	static set IsRepeating(value) { audio.element.loop = value; }
	static set IsVisualizationEnabled(value) { }
	static set Volume(value) { } // the sliders in Options set it, see setVolume
	static get PlayPosition() { return { TotalMilliseconds: this.state === 'stopped' ? 0 : audio.element.currentTime * 1000 }; }
	static GetVisualizationData(data) {
		audio.analyser.getByteFrequencyData(audio.bins);
		for (let i = 0; i < 256; i++) data.Frequencies[i] = audio.bins[i] / 255;
	}
	static Play(song) {
		if (song !== this.song || !song.url) audio.element.removeAttribute('src');
		else audio.element.currentTime = 0;
		this.song = song;
		this.state = 'playing';
		this.sync();
	}
	static Pause() { if (this.state === 'playing') this.state = 'paused'; this.sync(); }
	static Resume() { if (this.state === 'paused') this.state = 'playing'; this.sync(); }
	static Stop() { this.state = 'stopped'; this.sync(); if (audio.element.src) audio.element.currentTime = 0; }

	/** Bring the audio element in line with the state above. Called every frame, since a browser
	 *  refuses to play before the first key or click and songs arrive while the game runs. */
	static sync() {
		const { element, context } = audio;
		if (this.song?.url && !element.src) element.src = this.song.url;
		const play = this.state === 'playing' && !this.hidden && !!element.src && context.state === 'running';
		if (play && element.paused) element.play().catch(() => { });
		if (!play && !element.paused) element.pause();
	}
	static unlock() { if (audio.context.state !== 'running') audio.context.resume(); }
}

export class VisualizationData { Frequencies = new Array(256).fill(0); }

export class AudioEngine {
	Update() { }
}

export class WaveBank { }

export class SoundBank {
	PlayCue(name) {
		if (!cues[name] || audio.context.state !== 'running') return;
		const source = audio.context.createBufferSource();
		source.buffer = cues[name];
		source.connect(audio.sounds);
		source.start();
	}
}

// ---- input ----

const held = new Set();
const tapped = new Set();

export class KeyboardState {
	keys = new Set();
	IsKeyDown(key) { return this.keys.has(key); }
	IsKeyUp(key) { return !this.keys.has(key); }
}

export class Keyboard {
	static GetState() {
		const state = new KeyboardState();
		state.keys = new Set([...held, ...tapped]); // a tap shorter than one frame still counts
		tapped.clear();
		return state;
	}
	static press(key) { held.add(key); tapped.add(key); }
	static release(key) { held.delete(key); }
	static releaseAll() { held.clear(); tapped.clear(); }
}

// XNA button flags in the order of the browser's standard gamepad layout.
const PAD_BUTTONS = [0x1000, 0x2000, 0x4000, 0x8000, 0x100, 0x200, 0x800000, 0x400000, 0x20, 0x10, 0x40, 0x80, 1, 2, 4, 8];

export class GamePadState {
	buttons = 0;
	ThumbSticks = { Left: new Vector2() };
	IsButtonDown(button) { return (this.buttons & button) !== 0; }
	IsButtonUp(button) { return (this.buttons & button) === 0; }
}

const rumble = [0, 0, 0, 0];

export class GamePad {
	static GetState(player) {
		const state = new GamePadState();
		const pad = navigator.getGamepads?.()[player];
		if (!pad) return state;
		pad.buttons.forEach((b, i) => { if (b.pressed) state.buttons |= PAD_BUTTONS[i] ?? 0; });
		state.ThumbSticks.Left = new Vector2(pad.axes[0] ?? 0, -(pad.axes[1] ?? 0));
		return state;
	}
	static SetVibration(player, left, right) { rumble[player] = Math.max(left, right); return true; }
	static vibrate() {
		if (!rumble.some(Boolean)) return;
		const pads = navigator.getGamepads?.() ?? [];
		rumble.forEach((strength, i) => {
			if (strength) pads[i]?.vibrationActuator?.playEffect?.('dual-rumble', { duration: 100, strongMagnitude: strength, weakMagnitude: strength })
				.catch(() => { });
		});
	}
}

// ---- Xbox services: always the full game, and saves go to this browser ----

export class GuideAlreadyVisibleException extends Error { }
export class GamerServicesNotAvailableException extends Error { }
export class Gamer { static SignedInGamers = { get: () => null }; }
export class Guide { static IsTrialMode = false; static IsVisible = false; }

class StorageContainer {
	constructor(name) { this.name = name; }
	FileExists(file) {
		try { return !!JSON.parse(localStorage.getItem(`${this.name}/${file}`)); } catch { return false; }
	}
	OpenFile(file) { return { data: localStorage.getItem(`${this.name}/${file}`), Close() { } }; }
	CreateFile(file) {
		const key = `${this.name}/${file}`;
		return { data: '', Close() { try { localStorage.setItem(key, this.data); } catch (error) { console.warn('Scores were not saved:', error); } } };
	}
	DeleteFile() { } // the game always writes the file again straight away
	Dispose() { }
}

export class StorageDevice {
	IsConnected = true;
	static BeginShowSelector(...args) { args.at(-2)({}); }
	static EndShowSelector() { return new StorageDevice(); }
	BeginOpenContainer(name) { return { name, AsyncWaitHandle: { WaitOne() { }, Close() { } } }; }
	EndOpenContainer(result) { return new StorageContainer(result.name); }
}

export class XmlSerializer {
	constructor(type) { this.type = type; }
	Serialize(stream, value) { stream.data = JSON.stringify(value); }
	Deserialize(stream) { return Object.assign(new this.type(), JSON.parse(stream.data)); }
}

// ---- game ----

export class GameComponent { Initialize() { } Update() { } }
export class GamerServicesComponent extends GameComponent { }
export class GraphicsDeviceManager { ApplyChanges() { } }

export class Game {
	Components = Object.assign([], { Add(item) { this.push(item); } });
	Content = new ContentManager(null, 'Content');
	GraphicsDevice = new GraphicsDevice();
	Services = null;
	Exiting = null;
	Initialize() {
		for (const c of this.Components) c.Initialize();
		this.LoadContent();
	}
	LoadContent() { }
	UnloadContent() { }
	Update(gameTime) { for (const c of this.Components) c.Update(gameTime); }
	Draw() { }
	Exit() { this.Exiting?.(this, EventArgs.Empty); this.onExit?.(); }
	tick(seconds) {
		const gameTime = { ElapsedGameTime: { TotalSeconds: seconds } };
		this.Update(gameTime);
		MediaPlayer.sync();
		GamePad.vibrate();
		this.GraphicsDevice.SetRenderTarget(null);
		this.Draw(gameTime);
	}
}

export async function open(canvas) {
	openGraphics(canvas);
	await loader.open();
	openAudio();
}
