// Starts the game and connects it to the page: frame loop, keyboard, mouse, touch and saving.
import { Game1, GameState, Global, Keys } from './game.js';
import { Keyboard, MediaPlayer, loader, open, view } from './xna.js';
import { dragSlider, sliderAt } from './changes.js';
import './wide.js';
import { drawLoading, loadingButtonAt } from './loading.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const back = document.getElementById('back');
const fullscreen = document.getElementById('fullscreen');
const warning = document.getElementById('warning');
const { OPENING, STAGE_SELECT, CAT_SELECT, PLAY, PAUSE } = GameState;

let game;
/** The volume warning stays until a click or tap. That also lets the browser play sound. */
let accepted = false;
let warned = false;

const menus = {
	[GameState.MAIN_MENU]: 'mainMenu', [STAGE_SELECT]: 'stageSelectMenu', [CAT_SELECT]: 'catSelectMenu',
	[PAUSE]: 'pauseMenu', [GameState.OPTIONS]: 'optionsMenu', [GameState.CREDITS]: 'creditsMenu',
	[GameState.LEADERBOARDS]: 'leaderboardsMenu'
};

function save() {
	if (game && game.gameState !== OPENING) game.scoreSystem.SaveInfo();
}

// ---- keyboard ----
// The game's own keys are Space (A), B (B), S (Start) and the arrows. Enter and Escape are extras.

const KEYS = { Space: Keys.Space, KeyB: Keys.B, KeyS: Keys.S, ArrowLeft: Keys.Left, ArrowRight: Keys.Right, ArrowUp: Keys.Up, ArrowDown: Keys.Down };
const active = new Map();

function keyFor(code) {
	if (code === 'Space' && game.gameState === OPENING) return Keys.S;
	if (code === 'Enter') return game.gameState === OPENING ? Keys.S : Keys.Space;
	if (code === 'Escape' || code === 'Backspace') return backKey();
	return KEYS[code];
}

const backKey = () => (game.gameState === PLAY || game.gameState === PAUSE ? Keys.S : Keys.B);

function press(source, key) {
	MediaPlayer.unlock();
	if (key === undefined) return;
	active.set(source, key);
	Keyboard.press(key);
}

function release(source) {
	const key = active.get(source);
	active.delete(source);
	if (key !== undefined && ![...active.values()].includes(key)) Keyboard.release(key);
}

function tap(key) {
	Keyboard.press(key);
	Keyboard.release(key);
}

warning.addEventListener('click', () => {
	accepted = true;
	if (game) MediaPlayer.unlock();
});

/** Fade the volume warning out and go straight to the main menu, past the logos and the "press start" screen. */
function endWarning() {
	warned = true;
	warning.classList.add('done');
	MediaPlayer.unlock();
	MediaPlayer.hidden = document.hidden;
	game.splashScreen = false;
	tap(Keys.S);
}

addEventListener('keydown', e => {
	if (!warned || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
	// Escape has just left full screen, which pauses by itself.
	if (e.code === 'Escape' && (document.fullscreenElement || performance.now() - screenChanged < 300)) return;
	const key = keyFor(e.code);
	if (key !== undefined) e.preventDefault();
	if (loading) {
		if (key === Keys.B) leaveLoading();
		if (key === Keys.Space) loader.retry();
		return;
	}
	press(e.code, key);
});
addEventListener('keyup', e => release(e.code));
addEventListener('blur', () => { active.clear(); Keyboard.releaseAll(); });

// ---- mouse and touch ----

function pointAt(e) {
	const box = canvas.getBoundingClientRect();
	const [across, down] = isTurned()
		? [(e.clientY - box.top) / box.height, (box.right - e.clientX) / box.width]
		: [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height];
	const x = across * view.width - view.margin;
	const y = down * 720;
	// The kitten menu is drawn smaller in a window narrower than 16:9.
	const zoom = game.gameState === CAT_SELECT && !loading ? Math.min(1, view.ratio) : 1;
	return { x: 640 + (x - 640) / zoom, y: 360 + (y - 360) / zoom };
}

function itemAt({ x, y }) {
	const menu = game[menus[game.gameState]];
	return menu.menuItems_.findIndex(({ CollisionRect: r }) =>
		x >= r.X - 10 && x <= r.X + r.Width + 10 && y >= r.Y - 10 && y <= r.Y + r.Height + 10);
}

// SELECT and BACK are words in the background picture of the two selection menus.
const picking = () => game.gameState === STAGE_SELECT || game.gameState === CAT_SELECT;

function wordAt({ x, y }) {
	if (!picking() || y < 590 || y > 660) return undefined;
	if (x > 180 && x < 343) return Keys.Space;
	if (x > 980 && x < 1100) return Keys.B;
	return undefined;
}

const arrowAt = ({ x, y }) => game.gameState === STAGE_SELECT && y > 200 && y < 360 && (x < 140 || x > 1140);

/** The volume slider that the pointer holds. */
let drag;

addEventListener('pointerdown', e => {
	if (e.target === back || e.target === fullscreen || e.button > 0) return;
	if (!warned || !loading) loader.retry(); // the message asks for a click
	if (!warned) return;
	if (loading) {
		const button = loadingButtonAt(pointAt(e), loading.failed);
		if (button === 'retry') loader.retry();
		if (button === 'back') leaveLoading();
		return;
	}
	const { gameState } = game;
	if (gameState === OPENING) { press('pointer', Keys.S); return; }
	if (gameState === PLAY) { press('pointer', Keys.Space); return; }
	MediaPlayer.unlock();
	const menu = game[menus[gameState]];
	if (!menu) return;
	const point = pointAt(e);
	const slider = gameState === GameState.OPTIONS ? sliderAt(point) : -1;
	if (slider >= 0) {
		if (drag) return;
		drag = { slider, pointer: e.pointerId };
		canvas.setPointerCapture(e.pointerId);
		menu.index_ = slider;
		dragSlider(slider, point);
		return;
	}
	const word = wordAt(point);
	const item = itemAt(point);
	if (word !== undefined) tap(word);
	else if (item >= 0) {
		// In the selection menus the first click highlights a picture, and SELECT or a second click opens it.
		const open = !picking() || menu.index_ === item;
		menu.index_ = item;
		if (open) tap(Keys.Space);
	} else if (arrowAt(point)) {
		menu.index_ = point.x < 140 ? 0 : 2;
		tap(point.x < 140 ? Keys.Left : Keys.Right);
	} else if (!menu.menuItems_.length) tap(Keys.Space);
});
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => {
	release('pointer');
	if (drag?.pointer !== e.pointerId) return;
	drag = undefined;
	Global.PlayCatSound(); // lets the player hear the new volume
});
addEventListener('pointermove', e => {
	if (drag) {
		if (drag.pointer === e.pointerId) dragSlider(drag.slider, pointAt(e));
		return;
	}
	if (!warned || e.pointerType !== 'mouse' || !menus[game.gameState]) return;
	const point = pointAt(e);
	if (loading) { canvas.style.cursor = loadingButtonAt(point, loading.failed) ? 'pointer' : ''; return; }
	const slider = game.gameState === GameState.OPTIONS ? sliderAt(point) : -1;
	const item = slider >= 0 ? slider : itemAt(point);
	if (item >= 0 && !picking()) game[menus[game.gameState]].index_ = item;
	canvas.style.cursor = item >= 0 || wordAt(point) !== undefined || arrowAt(point) ? 'pointer' : '';
});
addEventListener('contextmenu', e => e.preventDefault());
back.addEventListener('click', () => {
	back.blur(); // or Space would press the button again
	MediaPlayer.unlock();
	if (loading) leaveLoading(); else tap(backKey());
});

// ---- full screen ----
// Pauses the flight on the way in and out, because the picture changes size and the pointer is busy.
// On a phone held upright it also turns the game to landscape: with the browser's own lock, or else by turning the page.
// An iPhone has neither that lock nor full screen for pages, so there the button only turns the page.

const root = document.documentElement;
const upright = matchMedia('(orientation: portrait)');
const phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
let screenChanged = -Infinity;
/** Turn the page for as long as the phone is upright. */
let turning = false;

const pause = () => { if (game?.gameState === PLAY) tap(Keys.S); };
const isTurned = () => root.classList.contains('turned');

function updateScreen() {
	const turned = turning && upright.matches;
	const full = turned || !!document.fullscreenElement;
	root.classList.toggle('turned', turned);
	root.classList.toggle('full', full);
	fullscreen.title = full ? 'Leave full screen' : 'Full screen';
	fullscreen.ariaLabel = fullscreen.title;
	resize();
}

async function enterFullScreen() {
	const turn = phone && upright.matches;
	try {
		await root.requestFullscreen();
		if (turn) await screen.orientation.lock('landscape');
	} catch (error) {
		console.warn('No full screen or no landscape lock:', error);
		turning = turn;
		updateScreen();
	}
}

fullscreen.addEventListener('click', () => {
	fullscreen.blur(); // or Space would press the button again
	MediaPlayer.unlock();
	pause();
	if (document.fullscreenElement) document.exitFullscreen(); // this ends the lock too
	else if (isTurned()) { turning = false; updateScreen(); } else enterFullScreen();
});
document.addEventListener('fullscreenchange', () => {
	screenChanged = performance.now();
	if (!document.fullscreenElement) { turning = false; pause(); }
	updateScreen();
});
upright.addEventListener('change', updateScreen);

// ---- page ----

function resize() {
	const { clientWidth, clientHeight } = canvas;
	if (!clientWidth || !clientHeight) return;
	view.resize(clientWidth / clientHeight);
	const height = Math.min(1080, Math.max(360, Math.round(clientHeight * devicePixelRatio)));
	const width = Math.round(height * clientWidth / clientHeight);
	if (canvas.width === width && canvas.height === height) return;
	canvas.width = width;
	canvas.height = height;
}
addEventListener('resize', resize);

document.addEventListener('visibilitychange', () => {
	if (!warned) return;
	MediaPlayer.hidden = document.hidden;
	if (document.hidden) { save(); MediaPlayer.sync(); } else pause();
});
addEventListener('pagehide', save);

// ---- frame loop ----

let last = 0;
let lastState = OPENING;

function stop(message) {
	MediaPlayer.Stop();
	status.textContent = message;
	status.hidden = false;
}

function frame(now) {
	try {
		step(now);
	} catch (error) {
		stop('The game stopped because of an error. Reload the page to start again.');
		throw error;
	}
	requestAnimationFrame(frame);
}

// ---- waiting for files ----

const LOADING = 'Loading…';
const LOADING_FAILED = 'Something did not load. Check your connection, then click or tap to try again.';
/** A stage that is ready within this time never shows the loading screen. Once shown, it stays long enough to be seen. */
const LOADING_DELAY = 300;
const LOADING_MINIMUM = 600;

/** The wait for a stage: when it started, when its screen appeared, what it is for and whether that failed. */
let loading = null;
let leaving = false;

/** Go back to the stage menu without waiting. */
function leaveLoading() {
	if (game.gameState !== CAT_SELECT) return;
	leaving = true;
	tap(Keys.B);
}

/** Show that a stage is loading. Returns false once the game can go on. */
function waitForStage(now) {
	const { pending, broken } = loader;
	const done = !pending.size && (!loading?.shown || now - loading.shown > LOADING_MINIMUM);
	if (done || leaving) { loading = null; return false; }
	loading ??= { start: now, shown: 0, items: new Set(), loaded: 0 };
	for (const item of pending) loading.items.add(item);
	loading.failed = broken.size > 0;
	if (!loading.shown && now - loading.start < LOADING_DELAY) return true;
	loading.shown ||= now;

	let loaded = 0;
	let total = 0;
	for (const item of loading.items) {
		const size = item.progress?.total || 100000; // a guess until its download starts
		total += size;
		loaded += pending.has(item) ? Math.min(size, item.progress?.loaded ?? 0) : size;
	}
	loading.loaded = Math.max(loading.loaded, loaded / total); // never backwards
	drawLoading(game, (now - loading.shown) / 1000, loading.loaded, loading.failed);
	return true;
}

/** Wait for what the next frame needs. Returns false once it is there. */
function waitForFiles(now) {
	const { urgent, broken } = loader;
	if (game.gameState === CAT_SELECT || game.gameState === PLAY) {
		status.hidden = true;
		return waitForStage(now);
	}
	status.hidden = urgent.size === 0;
	status.textContent = [...urgent].some(item => broken.has(item)) ? LOADING_FAILED : LOADING;
	return urgent.size > 0;
}

function step(now) {
	if (waitForFiles(now)) { last = now; return; }

	const seconds = (now - last) / 1000;
	if (seconds < 1 / 75) return; // about 60 updates a second on any screen, since scores round per frame
	last = now;
	if (!warned && accepted) endWarning();
	if (!warned) return;
	game.tick(Math.min(seconds, 0.1));
	leaving = false;

	if (game.gameState !== lastState) {
		lastState = game.gameState;
		save();
		canvas.style.cursor = '';
	}
	back.hidden = game.gameState === OPENING;
	fullscreen.hidden = back.hidden || !(document.fullscreenEnabled || (phone && upright.matches));
	back.classList.toggle('pause', game.gameState === PLAY || game.gameState === PAUSE);
}

try {
	await open(canvas);
	resize();
	MediaPlayer.hidden = true; // no music behind the warning
	game = new Game1().$ctor();
	game.onExit = () => location.reload();
	game.Initialize();
	requestAnimationFrame(frame);
	window.game = game;
} catch (error) {
	console.error(error);
	status.textContent = error.message;
}
