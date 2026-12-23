// Fills windows of other shapes than 16:9 with more of the scene. The game's own space stays 1280x720 in the middle, so the
// kitten, the scores and the timing are the same at every width. See `view` in xna.js.
import { Color, ContentManager, Rectangle, SpriteBatch, Vector2, view } from './xna.js';
import {
	BackgroundElement, BackgroundSpriteA, BigRainbow, ButterflyEffect, ButterflyParticle, CatSelectMenu, CreditsMenu, DancerManager,
	Fireworks, FlashManager, Game1, Global, HeartsManager, Laser, LeaderboardsMenu, Light, MainMenu, MeatToMouth, OptionsMenu,
	PirateBoat, Rainbow, RainbowTrail, ScoreSystem, SpriteEffects, StageSelectMenu, StaticBackgroundElement, Tunnel, TunnelEffect, TunnelEffects,
	TunnelParticle
} from './game.js';

/** The tunnel is always built for the widest window, so that it does not depend on the window. */
const MAX_MARGIN = 640;

/** Replace a method with change(original, this, ...arguments). */
function wrap(type, name, change) {
	const original = type.prototype[name];
	if (!original) throw new Error(`${type.name} has no ${name}`);
	type.prototype[name] = function (...args) { return change(original.bind(this), this, ...args); };
}

// ---- backgrounds ----

/** Extra pictures for the sides, made by build_assets.py. */
const art = {};
wrap(Game1, 'LoadAssets', (load, self) => {
	load();
	const content = new ContentManager(null, 'Content');
	for (const name of ['options', 'stage']) art[name] = content.Load(`Graphics//Menu//Wide//${name}`);
});

BackgroundElement.prototype.Draw = function (batch) {
	const width = this.texDimensions_.X;
	if (!width) return;
	const right = 1280 + view.margin;
	let from = Math.floor(this.texPosition_.X - this.texStartPosition_.X) - view.margin;
	from = (from % width + width) % width;
	for (let x = -view.margin; x < right;) {
		const w = Math.min(width - from, right - x);
		batch.Draw(this.texture_, new Vector2(this.position_.X + x, this.position_.Y),
			new Rectangle(this.texStartPosition_.X + from, this.texStartPosition_.Y, w, this.texDimensions_.Y), Color.White);
		x += w;
		from = 0;
	}
};

/** Continue a 1280-wide picture past its edges with mirrored copies of its outer strips. */
function sides(batch, texture, sourceX, sourceY, strip, height = 720) {
	const end = sourceX + 1280;
	for (let done = 0, flip = true; done < view.margin; done += strip, flip = !flip) {
		const w = Math.min(strip, view.margin - done);
		const effect = flip ? SpriteEffects.FlipHorizontally : SpriteEffects.None;
		const draw = (x, from) => batch.Draw(texture, new Vector2(x, 0), new Rectangle(from, sourceY, w, height),
			Color.White, 0, Vector2.Zero, 1, effect, 0);
		draw(-done - w, flip ? sourceX : sourceX + strip - w);
		draw(1280 + done, flip ? end - w : end - strip);
	}
}

wrap(StaticBackgroundElement, 'Draw', (draw, self, batch) => {
	draw(batch);
	if (self.texRect_.Width === 1280) sides(batch, self.texture_, self.texRect_.X, self.texRect_.Y, 400);
});

/** Enlarge a still picture evenly until it fills the window. The height `y` stays where it is.
 *  The outermost pixels are left out, because compression mixes them with what lies next to them. */
export function fill(batch, texture, y) {
	batch.Draw(texture, new Vector2(640, y), new Rectangle(2, 2, 1276, 716), Color.White, 0, new Vector2(638, (y / 720) * 716),
		Math.max(1, view.ratio) * 720 / 716, SpriteEffects.None, 0);
}

wrap(StageSelectMenu, 'DrawBackground', (draw, self, batch) => {
	fill(batch, art.stage, 501); // the middle of the bar behind the names
	// Keep the two arrows whole in a window narrower than 16:9.
	batch.Draw = (texture, at, source, ...args) => {
		if (source.Width === 73) at.X = Math.min(1235 + view.margin, Math.max(45 - view.margin, at.X));
		SpriteBatch.prototype.Draw.call(batch, texture, at, source, ...args);
	};
	draw(batch);
	delete batch.Draw;
});
for (const type of [OptionsMenu, LeaderboardsMenu]) {
	wrap(type, 'DrawBackground', (draw, self, batch) => {
		fill(batch, art.options, 360);
		draw(batch);
	});
}
wrap(MainMenu, 'DrawBackground', (draw, self, batch) => {
	// The rays turn around (820, 288) and are 927 long. Lengthen them to the far corner.
	const rays = Math.max(1, Math.hypot(820 + view.margin, 432) / 927);
	batch.Draw = (texture, at, source, ...args) => {
		if (texture === Global.mainTex && source.Width === 1280) { delete batch.Draw; fill(batch, texture, 360); batch.Draw = grown; return; }
		if (texture === Global.mainCircleTex) args[3] *= rays;
		SpriteBatch.prototype.Draw.call(batch, texture, at, source, ...args);
	};
	const grown = batch.Draw;
	draw(batch);
	delete batch.Draw;
});
CreditsMenu.prototype.DrawBackground = function (batch) {
	const texture = Global.creditsTex;
	const wide = view.ratio;
	const high = Math.min(1.25, Math.max(1, wide)); // or the hills would meet in the widest windows
	const hills = (sourceY, y) => batch.Draw(texture,
		new Rectangle(-view.margin, y, view.width, 358 * high), new Rectangle(2, sourceY, 1276, 358), Color.White);
	fill(batch, texture, 360);
	batch.Draw(texture, this.scrollPosition_, this.scrollRectangle_, Color.White);
	hills(724, 0);
	hills(1082, 720 - 358 * high);
};

// ---- effects that cover or cross the screen ----

function drawWith(type, settings) {
	wrap(type, 'Draw', (draw, self, batch, ...rest) => {
		Object.assign(batch, settings());
		draw(batch, ...rest);
		Object.assign(batch, { spread: 1, zoom: 1, zoomY: 360 });
	});
}
const cover = zoomY => () => ({ zoom: Math.max(1, view.ratio), zoomY });
drawWith(Rainbow, cover(360));
drawWith(BigRainbow, cover(489));
drawWith(FlashManager, cover(360));
for (const type of [DancerManager, HeartsManager, MeatToMouth, PirateBoat, Light, Laser]) drawWith(type, () => ({ spread: view.ratio }));

wrap(Laser, 'DrawLine', (draw, self, ...args) => {
	self.dimensions.X = Math.hypot(1280 + 2 * MAX_MARGIN, 720);
	draw(...args);
});

wrap(BackgroundSpriteA, 'Update', (update, self, dt) => {
	self.minPositionX = -self.origin.X - view.margin;
	self.maxPositionX = 1280 + self.origin.X + view.margin;
	update(dt);
});

Fireworks.prototype.Update = function (dt) {
	for (const effect of this.fireworkEffects) {
		if (this.showActive && effect.Free) {
			effect.AddParticles(new Vector2(Global.RandomBetween(-view.margin, 1280 + view.margin), Global.RandomBetween(0, 300)));
		}
	}
	for (const effect of this.fireworkEffects) if (!effect.Free) effect.Update(dt);
};

wrap(ButterflyEffect, 'EmmitButterflyAttracted', (emit, self, position) =>
	emit(new Vector2(640 + (position.X - 640) * view.ratio, position.Y)));
wrap(ButterflyParticle, 'Update', (update, self, dt, cat) => {
	const wasActive = self.active_;
	update(dt, cat);
	// The original drops the ones that leave its own 1280x720.
	const { X, Y } = self.position_ ?? {};
	if (wasActive && !self.attracted_ && Y >= 0 && Y <= 720 && X >= -view.margin && X <= 1280 + view.margin) self.active_ = true;
});

for (const name of ['DoStarStars', 'DoHeartStars']) {
	wrap(Game1, name, (start, self, position, velocity) => {
		const side = velocity.X < 0 ? view.margin : velocity.X > 0 ? -view.margin : 0;
		start(new Vector2(position.X + side, position.Y), velocity);
	});
}

wrap(RainbowTrail, 'Update', (update, self, ...args) => {
	const trail = self.positions_;
	while (trail.at(-1).X > -MAX_MARGIN) trail.push(new Vector2(trail.at(-1).X - 4, trail.at(-1).Y));
	update(...args);
});

// ---- scores and menus ----

wrap(ScoreSystem, 'Draw', (draw, self, batch) => {
	const { positionNormal, positionHigh } = self;
	// The left score moves to the left edge and the high score to the right one, also while they bounce around.
	const move = p => new Vector2(p.X + view.margin * Math.max(-1, Math.min(1, (p.X - 128) / 386 - 1)), p.Y);
	self.positionNormal = move(positionNormal);
	self.positionHigh = move(positionHigh);
	draw(batch);
	Object.assign(self, { positionNormal, positionHigh });
});

// The five kittens need the full 1280, so a narrower window shows this menu a little smaller.
wrap(CatSelectMenu, 'Draw$CatSelectMenu', (draw, self, batch, ...rest) => {
	batch.zoom = Math.min(1, view.ratio);
	draw(batch, ...rest);
	batch.zoom = 1;
});

// ---- tunnel ----
// The original builds the tunnel just past x = 1280. This builds it further ahead by the same rules, so that it is there
// when a wide window shows it. What reaches the kitten, and when, does not change.

const COLUMN = 32;
const GAP = 500;
const SYMBOLS = 6;
const FIRST_COLUMN = -(MAX_MARGIN / COLUMN + 1);
/** A new symbol is placed 120 past the last column, as in the original. */
const LAST_COLUMN = Math.ceil((SYMBOLS * GAP - MAX_MARGIN - 220) / COLUMN);

Tunnel.prototype.Reset = function () {
	while (this.symbolIndexes && this.symbolIndexes.length < SYMBOLS) this.symbolIndexes.push(Global.Random.Next(10));
	this.tunnelEffects_.tunnel = this;
	if (this.effect !== TunnelEffect.Disappear) this.visible_ = true;
	// The game resets the tunnel on every frame before the start. The part ahead can be on screen, so it must stay as it is.
	if (this.fresh) { this.velocity = 0; return; }
	this.fresh = true;
	Object.assign(this, { t: 0, height: 500, width: COLUMN, width2: 100, velocity: 0, a: 0, b: 0, c: 0, d: 0, x: 0 });
	this.vertices = [];
	for (let i = FIRST_COLUMN; i <= LAST_COLUMN; i++) {
		const last = this.vertices.at(-1);
		this.vertices.push(new Vector2(i * COLUMN, i * COLUMN <= 1280 ? 72 : this.GenerateHeight(last.Y, 648 - this.height - last.Y)));
	}
	this.firstIndex = 0;
	this.lastIndex = this.vertices.length - 1;
	this.vertices2 = [];
	for (let j = 0; j < SYMBOLS; j++) {
		const x = 1280 + j * GAP;
		this.vertices2.push(new Vector2(x, this.GenerateBlock(j < 3 ? 72 : this.topAt(x - 120))));
	}
};

Tunnel.prototype.topAt = function (x) {
	const first = this.vertices[this.firstIndex].X;
	const i = Math.max(0, Math.min(this.vertices.length - 1, Math.round((x - first) / this.width)));
	return this.vertices[(this.firstIndex + i) % this.vertices.length].Y;
};

Tunnel.prototype.Shift = function (dt) {
	this.fresh = false;
	const { vertices, vertices2, width } = this;
	for (const v of vertices) v.X -= this.velocity * dt;
	for (const v of vertices2) v.X -= this.velocity * dt;
	while (vertices[this.firstIndex].X < -MAX_MARGIN - width) {
		const last = vertices[this.lastIndex];
		const first = vertices[this.firstIndex];
		first.X = last.X + width;
		first.Y = this.GenerateHeight(last.Y, 648 - this.height - last.Y);
		this.lastIndex = this.firstIndex;
		this.firstIndex = (this.firstIndex + 1) % vertices.length;
	}
	for (let j = 0; j < SYMBOLS; j++) {
		if (vertices2[j].X >= -MAX_MARGIN - this.width2) continue;
		vertices2[j].X = Math.max(...vertices2.map(v => v.X)) + GAP;
		vertices2[j].Y = this.GenerateBlock(this.topAt(vertices2[j].X - 120));
		this.symbolIndexes[j] = Global.Random.Next(10);
	}
};

function grow(particles, count) {
	while (particles.length < count) particles.push(new TunnelParticle().$ctor());
}

TunnelEffects.prototype.UpdateTunnel = function (dt, vertices, width, height, velocity) {
	const self = this;
	const perColumn = 2 * self.particleDensity_;
	grow(self.particles_, vertices.length * perColumn);
	self.particles_.forEach((particle, j) => {
		particle.Update(dt, velocity);
		if (particle.visible_) return;
		const column = vertices[Math.floor(j / perColumn)];
		const x = column.X + Global.RandomBetween(0, width);
		const y = column.Y + (j % perColumn < self.particleDensity_ ? 0 : height);
		const angle = Global.RandomBetween(0, Math.PI * 2);
		const at = length => new Vector2(length * Math.cos(angle), length * Math.sin(angle));
		particle.Reset(new Vector2(x, y), at(self.speed_), at(self.acceleration_),
			Global.RandomBetween(self.minStartScale_, self.maxStartScale_), self.scaleRate_, Global.RandomBetween(self.minLifetime_, self.maxLifetime_));
	});
};

TunnelEffects.prototype.UpdateSymbols = function (dt, positions, a, b, c, velocity) {
	const { symbolIndexes, symbolLineInfo } = this.tunnel;
	grow(this.particles2_, 34 * SYMBOLS);
	this.activeParticles2_ = 0;
	for (const particle of this.particles2_) particle.Update(dt, velocity);
	for (let i = 0; i < SYMBOLS; i++) this.UpdateSymbolParticles(positions[i], symbolLineInfo[symbolIndexes[i]]);
};
