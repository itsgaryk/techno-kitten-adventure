// The screen that shows while a stage's art and song load, drawn with the main menu's art.
import { Color, Rectangle, Vector2 } from './xna.js';
import { Global, SpriteEffects } from './game.js';
import { drawBlock } from './changes.js';
import { fill } from './wide.js';

const INK = new Color(129, 9, 9);
const BLUE = new Color(0, 102, 204);
const BAR = { left: 390, top: 520, width: 500, height: 24 };
const BACK = { name: 'back', text: 'BACK', x: 640, y: 636, width: 150 };
const FAILED = [
	{ name: 'retry', text: 'TRY AGAIN', x: 520, y: 590, width: 250 },
	{ ...BACK, x: 770, y: 590 }
];
const HEIGHT = 56;

const buttons = failed => (failed ? FAILED : [BACK]);

/** The name of the button at a point: "retry", "back" or undefined. */
export function loadingButtonAt({ x, y }, failed) {
	return buttons(failed).find(b => Math.abs(x - b.x) <= b.width / 2 && Math.abs(y - b.y) <= HEIGHT / 2)?.name;
}

/** Draw the screen after `seconds` of showing it, with `loaded` from 0 to 1. */
export function drawLoading(game, seconds, loaded, failed) {
	const batch = game.spriteBatch;
	const write = (text, x, y, scale, color) => {
		const { X, Y } = Global.menuFont.MeasureString(text);
		batch.DrawString(Global.menuFont, text, new Vector2(x, y), color, 0, new Vector2(X / 2, Y / 2), scale, SpriteEffects.None, 0);
	};
	const title = (text, scale) => {
		write(text, 637, 463, scale, INK);
		write(text, 640, 460, scale, Color.White);
	};
	const blink = Math.floor(seconds % 3 * 10); // the kitten blinks every three seconds
	const frame = blink < 9 ? blink : 0;

	game.GraphicsDevice.SetRenderTarget(null);
	batch.Begin();
	fill(batch, Global.mainTex, 360);
	batch.Draw(Global.mainCircleTex, new Vector2(640, 250), null, Color.White, seconds * 0.15, new Vector2(927, 927), 1.6, SpriteEffects.None, 0);
	batch.Draw(Global.mainCatTex, new Vector2(620, 250), new Rectangle(frame % 3 * 445, Math.floor(frame / 3) * 319 + 1, 445, 318),
		Color.White, 0, new Vector2(222.5, 159.5), 1, SpriteEffects.None, 0);
	if (failed) title('THE STAGE DID NOT LOAD', 1.5);
	else {
		title(`LOADING${'.'.repeat(Math.floor(seconds * 2) % 4).padEnd(3)}`, 2);
		const { left, top, width, height } = BAR;
		drawBlock(batch, left - 4, top + 4, width, height, INK);
		drawBlock(batch, left, top, width, height, Color.White);
		drawBlock(batch, left, top, width * loaded, height, BLUE);
	}
	for (const { text, x, y, width } of buttons(failed)) {
		drawBlock(batch, x - width / 2 - 4, y - HEIGHT / 2 + 4, width, HEIGHT, INK);
		drawBlock(batch, x - width / 2, y - HEIGHT / 2, width, HEIGHT, Color.White);
		write(text, x, y, 1.3, INK);
	}
	batch.End();
}
