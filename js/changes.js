// Where the web version plays differently from the Xbox game. Kept apart from game.js, which is generated from src/.
import { Color, ContentManager, Rectangle, Vector2, setVolume } from './xna.js';
import { Buttons, Game1, GameState, Global, MainMenu, MenuItem, OptionsMenu, ScoreSystem, SpriteEffects } from './game.js';

// Every kitten is open from the start. The scores that used to open them no longer matter.
for (const stage of ['sea', 'cloud', 'lava', 'meat', 'ron']) {
	for (const score of ['Forty', 'Sixty', 'Eighty']) {
		Object.defineProperty(ScoreSystem.prototype, `${stage}${score}Unlocked`, { get: () => true });
	}
}

// The company logos and the Xbox buttons are never shown, so they are not in content/.
const load = ContentManager.prototype.Load;
ContentManager.prototype.Load = function (name) {
	return /splash_bgMenu|xboxControllerButton/.test(name) ? null : load.call(this, name);
};

// The start text names the mouse and touch controls and has no Xbox button pictures.
Game1.prototype.DisplayInstructions = function () {
	const write = (text, x, y) => this.spriteBatch.DrawString(
		Global.spriteFont, text, new Vector2(x, y), Global.tunnelColor, 0, Vector2.Zero, 0.75, SpriteEffects.None, 0);
	write('Click or tap to start', 543, 190);
	write('Hold to go up\nRelease to go down', 543, 269);
};

// The main menu has no Quit, since a page has nothing to quit to. The game fills an empty menu itself, with Quit, so fill it
// first. The three items have equal gaps and are centred.
const drawMainMenu = MainMenu.prototype.Draw$MainMenu;
MainMenu.prototype.Draw$MainMenu = function (batch) {
	if (!this.menuItems_.length) {
		for (const [x, rect] of [
			[263, new Rectangle(1134, 722, 169, 42)], // Play
			[619, new Rectangle(1134, 766, 284, 42)], // Options
			[997, new Rectangle(1132, 810, 211, 42)] // Stats
		]) this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, rect, new Vector2(x, 600)));
		this.SetItemVertices();
	}
	drawMainMenu.call(this, batch);
};

// ---- sound sliders ----
// Options has sliders for the master, music and effects volume in place of the on and off switches for music and effects.

const SLIDERS = ['master', 'music', 'sounds'];
const ROWS = [191.5, 254.5, 318.5, 381.5]; // the middle of the three sliders and the vibration switch
const TRACK = { left: 600, width: 420 };
const STEP = 5; // for keys and gamepads
const BLUE = new Color(0, 102, 204);
const [VIBRATION, CREDITS, BACK] = [3, 4, 5];

const volumes = { master: 100, music: 100, sounds: 100 };
try {
	const saved = JSON.parse(localStorage.getItem('volumes')) ?? {};
	for (const name of SLIDERS) if (saved[name] >= 0 && saved[name] <= 100) volumes[name] = Math.round(saved[name]);
} catch { } // no storage, so start at full volume

function changeVolume(slider, percent) {
	const name = SLIDERS[slider];
	volumes[name] = Math.min(100, Math.max(0, Math.round(percent)));
	setVolume(name, volumes[name]);
	try { localStorage.setItem('volumes', JSON.stringify(volumes)); } catch { } // no storage, so it lasts for this visit
}

/** The slider at a point in the options menu, or -1. */
export function sliderAt({ x, y }) {
	if (x < TRACK.left - 25 || x > TRACK.left + TRACK.width + 25) return -1;
	return ROWS.slice(0, SLIDERS.length).findIndex(row => Math.abs(y - row) < 31);
}

export function dragSlider(slider, { x }) { changeVolume(slider, (x - TRACK.left) / TRACK.width * 100); }

// Parts of the Sound picture, which build_assets.py makes.
let soundTex;
const LETTER = 44;
const MASTER = new Rectangle(0, 0, 6 * LETTER, LETTER);
const digit = n => new Rectangle(n * LETTER, LETTER, LETTER, LETTER);
const WHITE = new Rectangle(6 * LETTER + 4, 4, 8, 8);
const SHADOW = new Rectangle(6 * LETTER + 20, 4, 8, 8);

const createOptions = OptionsMenu.prototype.$ctor;
OptionsMenu.prototype.$ctor = function () {
	createOptions.call(this);
	soundTex = new ContentManager(null, 'Content').Load('Graphics//Menu//Options//sound');
	const { optionsTex } = Global;
	const label = (texture, rect, row) => new MenuItem().$ctor(texture, rect, new Vector2(128 + rect.Width / 2, ROWS[row]));
	this.menuItems_.splice(0, 3,
		label(soundTex, MASTER, 0),
		label(optionsTex, new Rectangle(0, 722, 190, 41), 1),
		label(optionsTex, new Rectangle(0, 765, 125, 41), 2),
		label(optionsTex, new Rectangle(0, 808, 412, 41), VIBRATION));
	for (const [slider, name] of SLIDERS.entries()) changeVolume(slider, volumes[name]);
	return this;
};

OptionsMenu.prototype.Update$OptionsMenu = function (dt, input, gameState) {
	this.Update$Menu(dt, input);
	const accept = input.IsButtonPressed(Buttons.A);
	const left = input.IsButtonPressed(Buttons.DPadLeft);
	const right = input.IsButtonPressed(Buttons.DPadRight);

	if (this.index_ < VIBRATION) {
		const direction = input.IsButtonDown(Buttons.DPadRight) - input.IsButtonDown(Buttons.DPadLeft);
		if (left || right) this.repeat = 0.4; // held, it goes on after a moment
		else this.repeat -= dt;
		if (direction && (left || right || this.repeat <= 0)) {
			if (!left && !right) this.repeat = 0.06;
			const steps = volumes[SLIDERS[this.index_]] / STEP;
			changeVolume(this.index_, (direction > 0 ? Math.floor(steps) + 1 : Math.ceil(steps) - 1) * STEP);
		}
	} else if (this.index_ === VIBRATION && (accept || left || right)) {
		this.vibrationOn = accept ? !this.vibrationOn : left;
		Global.SetVibrationOn(this.vibrationOn);
	}
	if (accept || left || right || input.IsButtonPressed(Buttons.B)) Global.PlayCatSound();

	const open = accept && this.index_ === CREDITS ? GameState.CREDITS
		: input.IsButtonPressed(Buttons.B) || (accept && this.index_ === BACK) ? this.lastGameState : undefined;
	if (open !== undefined) {
		this.index_ = 0;
		gameState.v = open;
	}
};

/** Draw a plain rectangle. */
export function drawBlock(batch, x, y, width, height, color, part = WHITE) {
	batch.Draw(soundTex, new Rectangle(Math.round(x), Math.round(y), Math.round(width), height), part, color);
}

OptionsMenu.prototype.DrawBackground = function (batch) {
	batch.Draw(Global.optionsTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
	const block = (x, y, width, height, part, color = Color.White) => drawBlock(batch, x, y, width, height, color, part);
	for (const [slider, name] of SLIDERS.entries()) {
		const y = ROWS[slider];
		const filled = TRACK.width * volumes[name] / 100;
		block(TRACK.left - 4, y - 4, TRACK.width, 14, SHADOW);
		block(TRACK.left, y - 7, TRACK.width, 14, WHITE);
		block(TRACK.left, y - 7, filled, 14, WHITE, BLUE);
		block(TRACK.left + filled - 15, y - 16, 22, 38, SHADOW);
		block(TRACK.left + filled - 11, y - 19, 22, 38, WHITE);
		const digits = String(volumes[name]);
		for (let i = 0; i < digits.length; i++) {
			batch.Draw(soundTex, new Vector2(1180 - (digits.length - i) * LETTER, Math.round(y - 20)), digit(+digits[i]), Color.White);
		}
	}
	const at = new Vector2(900, 361);
	if (this.vibrationOn) this.DrawOnOff(batch, at); else this.DrawOffOn(batch, at);
};
