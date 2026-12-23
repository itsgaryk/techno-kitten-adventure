// Generated from src/ by web/tools/cs2js. Do not edit.
import { AudioEngine, BlendState, Color, ContentManager, Dictionary, EventArgs, Game, GameComponent, GamePad, GamePadState, Gamer, GamerServicesComponent, GamerServicesNotAvailableException, GraphicsDeviceManager, Guide, GuideAlreadyVisibleException, Keyboard, KeyboardState, MediaPlayer, Queue, Random, Rectangle, Ref, RenderTarget2D, SoundBank, SpriteBatch, StorageDevice, Texture2D, Vector2, Vector3, Vector4, VisualizationData, WaveBank, XmlSerializer, combine } from './xna.js';

export const MessageBoxIcon = { None: 0, Error: 1, Warning: 2, Alert: 3 };

export const SpriteEffects = { None: 0, FlipHorizontally: 1, FlipVertically: 2 };

export const SpriteSortMode = { Deferred: 0, Immediate: 1, Texture: 2, BackToFront: 3, FrontToBack: 4 };

export const DepthFormat = { None: 0, Depth16: 1, Depth24: 2, Depth24Stencil8: 3 };

export const SurfaceFormat = { Color: 0, Bgr565: 1, Bgra5551: 2, Bgra4444: 3, Dxt1: 4, Dxt3: 5, Dxt5: 6, NormalizedByte2: 7, NormalizedByte4: 8, Rgba1010102: 9, Rg32: 10, Rgba64: 11, Alpha8: 12, Single: 13, Vector2: 14, Vector4: 15, HalfSingle: 16, HalfVector2: 17, HalfVector4: 18, HdrBlendable: 19 };

export const PlayerIndex = { One: 0, Two: 1, Three: 2, Four: 3 };

export const Buttons = { DPadUp: 1, DPadDown: 2, DPadLeft: 4, DPadRight: 8, Start: 16, Back: 32, LeftStick: 64, RightStick: 128, LeftShoulder: 256, RightShoulder: 512, BigButton: 2048, A: 4096, B: 8192, X: 16384, Y: 32768, LeftThumbstickLeft: 2097152, RightTrigger: 4194304, LeftTrigger: 8388608, RightThumbstickUp: 16777216, RightThumbstickDown: 33554432, RightThumbstickRight: 67108864, RightThumbstickLeft: 134217728, LeftThumbstickUp: 268435456, LeftThumbstickDown: 536870912, LeftThumbstickRight: 1073741824 };

export const Keys = { None: 0, Back: 8, Tab: 9, Enter: 13, Pause: 19, CapsLock: 20, Escape: 27, Space: 32, PageUp: 33, PageDown: 34, End: 35, Home: 36, Left: 37, Up: 38, Right: 39, Down: 40, Insert: 45, Delete: 46, D0: 48, D1: 49, D2: 50, D3: 51, D4: 52, D5: 53, D6: 54, D7: 55, D8: 56, D9: 57, A: 65, B: 66, C: 67, D: 68, E: 69, F: 70, G: 71, H: 72, I: 73, J: 74, K: 75, L: 76, M: 77, N: 78, O: 79, P: 80, Q: 81, R: 82, S: 83, T: 84, U: 85, V: 86, W: 87, X: 88, Y: 89, Z: 90, F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123, LeftShift: 160, RightShift: 161, LeftControl: 162, RightControl: 163, LeftAlt: 164, RightAlt: 165 };

export const GameState = { OPENING: 0, MAIN_MENU: 1, STAGE_SELECT: 2, CAT_SELECT: 3, PLAY: 4, PAUSE: 5, TRIAL_PAUSE: 6, OPTIONS: 7, CREDITS: 8, LEADERBOARDS: 9, EXIT: 10 };

export const PositionBehavior = { Linear: 0, Sinusoidal: 1, Circular: 2 };

export const StorageDeviceSelectorEventResponse = { None: 0, Prompt: 1, Force: 2 };

export const TexDirection = { RIGHT: 0, DOWN: 1 };

export const TunnelEffect = { Normal: 0, Rainbow: 1, RainbowPunctuated: 2, BW: 3, BWDouble: 4, BWQuad: 5, Disappear: 6 };

export class AnimatedSprite {
	texture = null;
	Animations = new Dictionary();
	currentAnimation = -1;
	lastAnimation = 0;

	$ctor(_texture) {
		this.texture = _texture;
		return this;
	}

	AddAnimation(animation) {
		this.currentAnimation++;
		this.Animations.Add(this.currentAnimation, animation);
	}

	SetAnimation(animationIndex) {
		this.currentAnimation = animationIndex;
	}

	Update(dt) {
		if (this.currentAnimation != -1) {
			this.Animations.get(this.currentAnimation).Update(dt);
		}
		if (this.currentAnimation != this.lastAnimation) {
			this.lastAnimation = this.currentAnimation;
		}
	}

	Draw(spriteBatch, position, rotation, spriteEffects) {
		spriteBatch.Draw(this.texture, position, this.Animations.get(this.currentAnimation).CurrentFrame, Color.White, rotation, new Vector2(35, 35), 1, spriteEffects, 1);
	}
}

export class AnimatedSpriteA {
	texture = null;
	frameInfo = new Rectangle();
	currentFrame = 0;
	numFrames = 0;
	frameTimer = 0;
	frameTime = 0;

	$ctor(Texture) {
		this.texture = Texture;
		return this;
	}

	SetAnimation(frameInfo_, numFrames_, frameTime_) {
		this.frameInfo = frameInfo_.c();
		this.currentFrame = 0;
		this.numFrames = numFrames_;
		this.frameTimer = 0;
		this.frameTime = frameTime_;
	}

	Update$AnimatedSpriteA(dt) {
		this.frameTimer += dt;
		if (this.frameTimer > this.frameTime) {
			this.frameTimer -= this.frameTime;
			this.currentFrame = (this.currentFrame + 1) % this.numFrames;
			if (this.currentFrame == 0) {
				return true;
			}
		}
		return false;
	}

	Draw$AnimatedSpriteA(spriteBatch, position, rotation, scale, color, spriteEffects) {
		spriteBatch.Draw(this.texture, position, new Rectangle(this.frameInfo.X + this.currentFrame * this.frameInfo.Width, this.frameInfo.Y, this.frameInfo.Width, this.frameInfo.Height), color, rotation, new Vector2((this.frameInfo.Width / 2 | 0), (this.frameInfo.Height / 2 | 0)), scale, spriteEffects, 1);
	}
}

export class Animation {
	frames = null;
	currentFrame = 0;
	timer = 0;
	frameLength = 0;

	get CurrentFrame() {
		return this.frames[this.currentFrame].c();
	}

	get FramesPerSecond() {
		return ((1 / this.frameLength) | 0);
	}

	$ctor(Frames, FrameLength) {
		this.frames = Array.from({ length: Frames.length }, () => new Rectangle());
		for (let i = 0; i < Frames.length; i++) {
			this.frames[i] = Frames[i].c();
		}
		this.frameLength = FrameLength;
		return this;
	}

	Update(dt) {
		this.timer += dt;
		if (this.timer >= this.frameLength) {
			this.timer = 0;
			this.currentFrame = (this.currentFrame + 1) % this.frames.length;
		}
	}

	Reset() {
		this.currentFrame = 0;
		this.timer = 0;
	}
}

export class BRainbow {
	active = false;
	position = new Vector2(0, 403);
	progress = 0;
	progressRate = 1.7;

	$ctor() { return this; }

	Update(dt) {
		if (!this.active) {
			return;
		}
		this.progress += this.progressRate * dt;
		this.position = Vector2.sub(this.position, new Vector2(Global.mountainVelocity * dt, 0));
		if (this.progress > 1) {
			this.position = Vector2.add(this.position, new Vector2(200, 0));
			this.progress = 0;
			if (this.position.X > 1580) {
				this.position = new Vector2(0, 403);
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.rainbow2, Vector2.sub(this.position, new Vector2((1 - this.progress) * 200, 0)), new Rectangle(((this.progress * 200) | 0), 0, 200, 100), Color.White);
			spriteBatch.Draw(Global.rainbow2, this.position, new Rectangle(0, 0, ((this.progress * 200) | 0), 100), Color.White);
		}
	}

	Reset() {
		this.position = new Vector2(0, 403);
		this.progress = 0;
		this.TurnOn();
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

export class BSpriteManager {
	Content = null;
	bSpriteAs = new Array(9).fill(null);
	midBSpriteAs = new Array(2).fill(null);
	bRainbow = null;
	bigRainbow = null;
	sausageRainbowLarge = null;
	sausageRainbowSmall = null;
	pirateBoat = null;
	isSkullHead = false;

	$ctor(game) {
		this.Content = new ContentManager(game.Services, "Content//Graphics//BackgroundSprites");
		Global.backgroundSpritesTexture = this.Content.Load("backgroundSpritesXbox");
		this.bRainbow = new BRainbow().$ctor();
		this.bigRainbow = new BigRainbow().$ctor();
		this.sausageRainbowLarge = new SausageRainbow().$ctor(true);
		this.sausageRainbowSmall = new SausageRainbow().$ctor(false);
		this.pirateBoat = new PirateBoat().$ctor();
		for (let i = 0; i < this.midBSpriteAs.length; i++) {
			this.midBSpriteAs[i] = new BackgroundSpriteA().$ctor();
		}
		for (let i = 0; i < this.bSpriteAs.length; i++) {
			this.bSpriteAs[i] = new BackgroundSpriteA().$ctor();
		}
		return this;
	}

	Update(dt) {
		let array = this.bSpriteAs;
		for (const backgroundSpriteA of array) {
			backgroundSpriteA.Update(dt);
		}
		array = this.midBSpriteAs;
		for (const backgroundSpriteA of array) {
			backgroundSpriteA.Update(dt);
		}
		this.bRainbow.Update(dt);
		this.bigRainbow.Update(dt);
		this.sausageRainbowLarge.Update(dt);
		this.sausageRainbowSmall.Update(dt);
		this.pirateBoat.Update(dt);
	}

	DrawBack(spriteBatch) {
		this.sausageRainbowSmall.Draw(spriteBatch);
		if (this.isSkullHead) {
			let array = this.midBSpriteAs;
			for (const backgroundSpriteA of array) {
				backgroundSpriteA.Draw(spriteBatch);
			}
		}
	}

	DrawMiddleBack(spriteBatch) {
		this.sausageRainbowLarge.Draw(spriteBatch);
	}

	DrawMiddle(spriteBatch) {
		this.bRainbow.Draw(spriteBatch);
		this.bigRainbow.Draw(spriteBatch);
		if (!this.isSkullHead) {
			let array = this.midBSpriteAs;
			for (const backgroundSpriteA of array) {
				backgroundSpriteA.Draw(spriteBatch);
			}
		}
	}

	DrawFore(spriteBatch) {
		let array = this.bSpriteAs;
		for (const backgroundSpriteA of array) {
			backgroundSpriteA.Draw(spriteBatch);
		}
		this.pirateBoat.Draw(spriteBatch);
	}

	Reset() {
		this.bRainbow.TurnOff();
		this.bigRainbow.TurnOff();
		this.sausageRainbowSmall.TurnOff();
		this.sausageRainbowLarge.TurnOff();
		this.pirateBoat.TurnOff();
		let array = this.bSpriteAs;
		for (const backgroundSpriteA of array) {
			backgroundSpriteA.Reset();
		}
		array = this.midBSpriteAs;
		for (const backgroundSpriteA of array) {
			backgroundSpriteA.Reset();
		}
	}

	SetBRainbow() {
		this.bRainbow.Reset();
	}

	SetBigRainbow() {
		this.bigRainbow.Reset();
	}

	SetSausageRainbowLarge() {
		this.sausageRainbowLarge.Reset();
	}

	SetSausageRainbowSmall() {
		this.sausageRainbowSmall.Reset();
	}

	setPirateBoat() {
		this.pirateBoat.Reset();
	}

	LoadNewBackground(backgroundIndex) {
		Global.backgroundSpritesTexture.Dispose();
		this.Content.Unload();
		switch (backgroundIndex) {
		case 0:
			this.isSkullHead = false;
			Global.backgroundSpritesTexture = this.Content.Load("backgroundSpritesXbox");
			this.midBSpriteAs[0].SetToUnicorn();
			this.midBSpriteAs[1].SetToInactive();
			this.bSpriteAs[0].SetToBird();
			this.bSpriteAs[1].SetToBird();
			this.bSpriteAs[2].SetToBird();
			this.bSpriteAs[3].SetToPartyBoat();
			this.bSpriteAs[4].SetToSpeedBoat();
			this.bSpriteAs[5].SetToUFO();
			this.bSpriteAs[6].SetToDolphin();
			this.bSpriteAs[7].SetToNarwal();
			this.bSpriteAs[8].SetToBlimp();
			break;
		case 1:
			this.isSkullHead = false;
			Global.backgroundSpritesTexture = this.Content.Load("backgroundSpritesXbox");
			this.midBSpriteAs[0].SetToInactive();
			this.midBSpriteAs[1].SetToInactive();
			this.bSpriteAs[0].SetToAlligator();
			this.bSpriteAs[1].SetToAngel();
			this.bSpriteAs[2].SetToCupid();
			this.bSpriteAs[3].SetToButterfly();
			this.bSpriteAs[4].SetToHeart();
			this.bSpriteAs[5].SetToInactive();
			this.bSpriteAs[6].SetToPterodactyl();
			this.bSpriteAs[7].SetToUFO();
			this.bSpriteAs[8].SetToBlimp();
			break;
		case 2:
			this.isSkullHead = false;
			Global.backgroundSpritesTexture = this.Content.Load("backgroundSpritesXbox");
			this.midBSpriteAs[0].SetToGiraffe();
			this.midBSpriteAs[1].SetToDemon();
			this.bSpriteAs[0].SetToDragon();
			this.bSpriteAs[1].SetToDemonTwo();
			this.bSpriteAs[2].SetToGargoyle();
			this.bSpriteAs[3].SetToPheonix();
			this.bSpriteAs[4].SetToPheonix();
			this.bSpriteAs[5].SetToSubmarine();
			this.bSpriteAs[6].SetToShark();
			this.bSpriteAs[7].SetToInactive();
			this.bSpriteAs[8].SetToInactive();
			break;
		case 3:
			this.isSkullHead = false;
			Global.backgroundSpritesTexture = this.Content.Load("MeatBackgroundSprites");
			this.midBSpriteAs[0].SetToFish();
			this.midBSpriteAs[1].SetToInactive();
			this.bSpriteAs[0].SetToHotDog();
			this.bSpriteAs[1].SetToInactive();
			this.bSpriteAs[2].SetToDrumsticks();
			this.bSpriteAs[3].SetToMeat();
			this.bSpriteAs[4].SetToPig();
			this.bSpriteAs[5].SetToBacon();
			this.bSpriteAs[6].SetToChicken();
			this.bSpriteAs[7].SetToDuck();
			this.bSpriteAs[8].SetToSausage();
			break;
		case 4:
			this.isSkullHead = true;
			Global.backgroundSpritesTexture = this.Content.Load("RonBackgroundSprites");
			this.midBSpriteAs[0].SetToSkull();
			this.midBSpriteAs[1].SetToInactive();
			this.bSpriteAs[0].SetToBusinessMan();
			this.bSpriteAs[1].SetToSkate();
			this.bSpriteAs[2].SetToDarkAlien();
			this.bSpriteAs[3].SetToPurpleAlien();
			this.bSpriteAs[4].SetToYangCircle();
			this.bSpriteAs[5].SetToYangHeart();
			this.bSpriteAs[6].SetToGun();
			this.bSpriteAs[7].SetToPlane();
			this.bSpriteAs[8].SetToTongue();
			break;
		}
	}
}

export class Background {
	Content = null;
	backPartStaticLayer_ = 0;
	backPartStatic_ = null;
	backParts_ = new Array(4).fill(null);
	midPart_ = null;

	$ctor(game) {
		this.Content = new ContentManager(game.Services, "Content//Graphics//Background");
		Global.BGTexture = this.Content.Load("SeaBGXbox");
		for (let i = 0; i < this.backParts_.length; i++) {
			this.backParts_[i] = new BackgroundElement().$ctor();
		}
		this.midPart_ = new BackgroundElement().$ctor();
		this.backPartStatic_ = new StaticBackgroundElement().$ctor();
		return this;
	}

	Update(dt) {
		for (let i = 0; i < this.backParts_.length; i++) {
			this.backParts_[i].Update(dt);
		}
		this.midPart_.Update(dt);
	}

	DrawBackBack(spriteBatch) {
		if (this.backPartStaticLayer_ == 0) {
			this.backPartStatic_.Draw(spriteBatch);
		}
		this.backParts_[0].Draw(spriteBatch);
	}

	DrawMiddleBack(spriteBatch) {
		if (this.backParts_.length > 1) {
			if (this.backPartStaticLayer_ == 1) {
				this.backPartStatic_.Draw(spriteBatch);
			}
			this.backParts_[1].Draw(spriteBatch);
		}
	}

	DrawBack(spriteBatch) {
		for (let i = 2; i < this.backParts_.length; i++) {
			if (i == this.backPartStaticLayer_) {
				this.backPartStatic_.Draw(spriteBatch);
			}
			this.backParts_[i].Draw(spriteBatch);
		}
		if (this.backPartStaticLayer_ >= this.backParts_.length) {
			this.backPartStatic_.Draw(spriteBatch);
		}
	}

	DrawMiddle(spriteBatch) {
		this.midPart_.Draw(spriteBatch);
	}

	DrawFore(spriteBatch) {
	}

	SetAcceleration(acceleration) {
		this.midPart_.SetAcceleration(acceleration);
	}

	SetVelocity(velocity) {
		this.midPart_.SetVelocity(velocity);
	}

	GetVelocity() {
		return this.midPart_.TexVelocity;
	}

	LoadNewBackground(backgroundIndex) {
		Global.BGTexture.Dispose();
		this.Content.Unload();
		switch (backgroundIndex) {
		case 0:
			{
				this.backPartStaticLayer_ = 4;
				Global.BGTexture = this.Content.Load("SeaBGXbox");
				this.backParts_[0].Reset(Global.BGTexture, Vector2.Zero, new Vector2(4096, 514), Vector2.Zero, TexDirection.RIGHT, 100);
				for (let i = 1; i < this.backParts_.length; i++) {
					this.backParts_[i].Reset(Global.BGTexture, Vector2.Zero, Vector2.Zero, Vector2.Zero, TexDirection.RIGHT, 0);
				}
				this.midPart_.Reset(Global.BGTexture, new Vector2(0, 514), new Vector2(2560, 720), Vector2.Zero, TexDirection.RIGHT, 200);
				this.backPartStatic_.Reset(Global.BGTexture, new Rectangle(2560, 514, 1280, 720), Vector2.Zero);
				break;
			}
		case 1:
			this.backPartStaticLayer_ = 2;
			Global.BGTexture = this.Content.Load("cloudBGXbox");
			this.backParts_[0].Reset(Global.BGTexture, Vector2.Zero, new Vector2(2560, 627), new Vector2(0, 0), TexDirection.RIGHT, 50);
			this.backParts_[1].Reset(Global.BGTexture, new Vector2(0, 627), new Vector2(2560, 437), new Vector2(0, 283), TexDirection.RIGHT, 100);
			this.backPartStatic_.Reset(Global.BGTexture, new Rectangle(0, 1762, 1077, 559), new Vector2(348, 0));
			this.backParts_[2].Reset(Global.BGTexture, new Vector2(0, 1064), new Vector2(2560, 485), new Vector2(0, 235), TexDirection.RIGHT, 150);
			this.backParts_[3].Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(0, 0), new Vector2(0, 0), TexDirection.RIGHT, 0);
			this.midPart_.Reset(Global.BGTexture, new Vector2(0, 1549), new Vector2(2560, 213), new Vector2(0, 507), TexDirection.RIGHT, 300);
			break;
		case 2:
			this.backPartStaticLayer_ = 4;
			Global.BGTexture = this.Content.Load("lavaBGXbox");
			this.backParts_[0].Reset(Global.BGTexture, Vector2.Zero, new Vector2(4096, 720), new Vector2(0, 0), TexDirection.RIGHT, 50);
			this.backParts_[1].Reset(Global.BGTexture, new Vector2(0, 720), new Vector2(4096, 720), new Vector2(0, 0), TexDirection.RIGHT, 150);
			this.backParts_[2].Reset(Global.BGTexture, Vector2.Zero, Vector2.Zero, Vector2.Zero, TexDirection.RIGHT, 0);
			this.backParts_[3].Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(0, 0), new Vector2(0, 0), TexDirection.RIGHT, 0);
			this.midPart_.Reset(Global.BGTexture, new Vector2(0, 1440), new Vector2(4096, 92), new Vector2(0, 628), TexDirection.RIGHT, 300);
			this.backPartStatic_.Reset(Global.BGTexture, new Rectangle(0, 0, 0, 0), new Vector2(0, 0));
			break;
		case 3:
			this.backPartStaticLayer_ = -1;
			Global.BGTexture = this.Content.Load("meatBGXbox");
			this.backParts_[0].Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(2560, 720), new Vector2(0, 0), TexDirection.RIGHT, 75);
			this.backParts_[1].Reset(Global.BGTexture, new Vector2(0, 1329), new Vector2(2560, 258), new Vector2(0, 272), TexDirection.RIGHT, 150);
			this.backParts_[2].Reset(Global.BGTexture, new Vector2(0, 720), new Vector2(2560, 457), new Vector2(0, 263), TexDirection.RIGHT, 175);
			this.backParts_[3].Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(0, 0), new Vector2(0, 0), TexDirection.RIGHT, 300);
			this.backPartStatic_.Reset(Global.BGTexture, new Rectangle(0, 0, 0, 0), new Vector2(0, 0));
			this.midPart_.Reset(Global.BGTexture, new Vector2(0, 1177), new Vector2(2560, 152), new Vector2(0, 598), TexDirection.RIGHT, 200);
			break;
		case 4:
			this.backPartStaticLayer_ = 2;
			Global.BGTexture = this.Content.Load("ronBGXbox");
			this.backParts_[0].Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(2560, 720), new Vector2(0, 0), TexDirection.RIGHT, 75);
			this.backParts_[1].Reset(Global.BGTexture, new Vector2(0, 720), new Vector2(2560, 317), new Vector2(0, 403), TexDirection.RIGHT, 150);
			this.backParts_[2].Reset(Global.BGTexture, new Vector2(0, 1040), new Vector2(2560, 350), new Vector2(0, 370), TexDirection.RIGHT, 175);
			this.backParts_[3].Reset(Global.BGTexture, new Vector2(0, 1390), new Vector2(2560, 254), new Vector2(0, 466), TexDirection.RIGHT, 300);
			this.backPartStatic_.Reset(Global.BGTexture, new Rectangle(0, 0, 0, 0), new Vector2(0, 0));
			this.midPart_.Reset(Global.BGTexture, new Vector2(0, 0), new Vector2(0, 0), new Vector2(0, 0), TexDirection.RIGHT, 300);
			break;
		}
	}
}

export class BackgroundElement {
	position_ = new Vector2();
	texture_ = null;
	texStartPosition_ = new Vector2();
	texDimensions_ = new Vector2();
	texPosition_ = new Vector2();
	texVelocity_ = new Vector2();
	texAcceleration_ = new Vector2();
	texDirection_ = 0;
	winSize_ = new Vector2(1280, 720);

	get TexVelocity() {
		return this.texVelocity_.Length();
	}

	$ctor() { return this; }

	Update(dt) {
		this.texVelocity_ = Vector2.add(this.texVelocity_, (Vector2.mul(this.texAcceleration_, dt)));
		this.texPosition_ = Vector2.add(this.texPosition_, (Vector2.mul(this.texVelocity_, dt)));
		switch (this.texDirection_) {
		case TexDirection.RIGHT:
			if (this.texPosition_.X > this.texStartPosition_.X + this.texDimensions_.X) {
				this.texPosition_ = this.texStartPosition_.c();
			}
			break;
		case TexDirection.DOWN:
			if (this.texPosition_.Y < this.texStartPosition_.Y) {
				this.texPosition_ = Vector2.add(this.texStartPosition_, new Vector2(0, this.texDimensions_.Y));
			}
			break;
		}
	}

	Draw(spriteBatch) {
		switch (this.texDirection_) {
		case TexDirection.RIGHT:
			if (this.texPosition_.X > this.texStartPosition_.X + this.texDimensions_.X - this.winSize_.X) {
				let num2 = ((this.texStartPosition_.X + this.texDimensions_.X - this.texPosition_.X) | 0);
				spriteBatch.Draw(this.texture_, Vector2.add(this.position_, new Vector2(num2, 0)), new Rectangle((this.texStartPosition_.X | 0), (this.texStartPosition_.Y | 0), (this.winSize_.X | 0) - num2, (this.texDimensions_.Y | 0)), Color.White);
				spriteBatch.Draw(this.texture_, this.position_, new Rectangle((this.texPosition_.X | 0), (this.texPosition_.Y | 0), num2, (this.texDimensions_.Y | 0)), Color.White);
			} else {
				spriteBatch.Draw(this.texture_, this.position_, new Rectangle((this.texPosition_.X | 0), (this.texPosition_.Y | 0), (this.winSize_.X | 0), (this.texDimensions_.Y | 0)), Color.White);
			}
			break;
		case TexDirection.DOWN:
			if (this.texPosition_.Y > this.texStartPosition_.Y + this.texDimensions_.Y - this.winSize_.Y) {
				let num = ((this.texStartPosition_.Y + this.texDimensions_.Y - this.texPosition_.Y) | 0);
				spriteBatch.Draw(this.texture_, Vector2.add(this.position_, new Vector2(0, num)), new Rectangle((this.texStartPosition_.X | 0), (this.texStartPosition_.Y | 0), (this.texDimensions_.X | 0), (this.winSize_.Y | 0) - num), Color.White);
				spriteBatch.Draw(this.texture_, this.position_, new Rectangle((this.texPosition_.X | 0), (this.texPosition_.Y | 0), (this.texDimensions_.X | 0), num), Color.White);
			} else {
				spriteBatch.Draw(this.texture_, this.position_, new Rectangle((this.texPosition_.X | 0), (this.texPosition_.Y | 0), (this.texDimensions_.X | 0), (this.winSize_.Y | 0)), Color.White);
			}
			break;
		}
	}

	Reset(texture, texStartPosition, texDimensions, position, texDirection, texVelocity) {
		this.position_ = position.c();
		this.texture_ = texture;
		this.texStartPosition_ = texStartPosition.c();
		this.texDimensions_ = texDimensions.c();
		this.texPosition_ = texStartPosition.c();
		switch (texDirection) {
		case TexDirection.RIGHT:
			this.texVelocity_ = new Vector2(texVelocity, 0);
			break;
		case TexDirection.DOWN:
			this.texVelocity_ = new Vector2(0, texVelocity);
			break;
		}
		this.texAcceleration_ = Vector2.Zero;
		this.texDirection_ = texDirection;
	}

	SetAcceleration(acceleration) {
		switch (this.texDirection_) {
		case TexDirection.RIGHT:
			this.texAcceleration_ = new Vector2(acceleration, 0);
			break;
		case TexDirection.DOWN:
			this.texAcceleration_ = new Vector2(0, acceleration);
			break;
		}
	}

	SetVelocity(velocity) {
		switch (this.texDirection_) {
		case TexDirection.RIGHT:
			this.texVelocity_ = new Vector2(velocity, 0);
			break;
		case TexDirection.DOWN:
			this.texVelocity_ = new Vector2(0, velocity);
			break;
		}
	}
}

export class BackgroundSpriteA {
	positionBehavior = 0;
	position = new Vector2();
	origin = new Vector2();
	rotation = 0;
	velocity = new Vector2();
	acceleration = new Vector2();
	a = 50;
	b = 3;
	actualPosition = new Vector2();
	speed = 1;
	radius = 500;
	center = new Vector2(640, 970);
	movementTimer = 0;
	movementTime = 0;
	frameInfo = new Rectangle();
	currentFrame = 0;
	numFrames = 0;
	framesX = 0;
	framesY = 0;
	frameTimer = 0;
	frameTime = 0;
	animateBackToFirst = false;
	animateBackToFirstDirection = 1;
	flipped = false;
	minPositionX = 0;
	maxPositionX = 0;
	deploymentTimer = 0;
	deploymentTime = 0;
	minDeploymentTime = 0;
	maxDeploymentTime = 0;
	minPositionY = 0;
	maxPositionY = 0;
	minVelocityX = 0;
	maxVelocityX = 0;

	$ctor() { return this; }

	SetSpriteLinear$BackgroundSpriteA1(acceleration_, minDeploymentTime_, maxDeploymentTime_, minPositionY_, maxPositionY_, minVelocityX_, maxVelocityX_, frameInfo_, numFrames_, framesX_, framesY_, frameTime_, flipped_) {
		this.animateBackToFirst = false;
		this.animateBackToFirstDirection = 1;
		frameInfo_ = new Rectangle(frameInfo_.X, frameInfo_.Y, (frameInfo_.Width / framesX_ | 0), (frameInfo_.Height / framesY_ | 0));
		this.positionBehavior = PositionBehavior.Linear;
		this.frameInfo = frameInfo_.c();
		this.currentFrame = 0;
		this.numFrames = numFrames_;
		this.framesX = framesX_;
		this.framesY = framesY_;
		this.frameTimer = 0;
		this.frameTime = frameTime_;
		this.flipped = flipped_;
		this.rotation = 0;
		this.origin = new Vector2((frameInfo_.Width / 2 | 0), (frameInfo_.Height / 2 | 0));
		this.acceleration = acceleration_.c();
		this.minPositionX = -this.origin.X;
		this.maxPositionX = 1280 + this.origin.X;
		this.deploymentTimer = 0;
		this.minDeploymentTime = minDeploymentTime_;
		this.maxDeploymentTime = maxDeploymentTime_;
		this.minPositionY = minPositionY_ + this.origin.Y;
		this.maxPositionY = maxPositionY_ - this.origin.Y;
		this.minVelocityX = minVelocityX_;
		this.maxVelocityX = maxVelocityX_;
		this.DeployLinear();
	}

	SetSpriteLinear$BackgroundSpriteA2(acceleration_, minDeploymentTime_, maxDeploymentTime_, minPositionY_, maxPositionY_, minVelocityX_, maxVelocityX_, frameInfo_, numFrames_, frameTime_) {
		this.animateBackToFirst = false;
		this.animateBackToFirstDirection = 1;
		this.positionBehavior = PositionBehavior.Linear;
		this.frameInfo = frameInfo_.c();
		this.currentFrame = 0;
		this.numFrames = numFrames_;
		this.framesX = numFrames_;
		this.framesY = 1;
		this.frameTimer = 0;
		this.frameTime = frameTime_;
		this.flipped = false;
		this.rotation = 0;
		this.origin = new Vector2((frameInfo_.Width / 2 | 0), (frameInfo_.Height / 2 | 0));
		this.acceleration = acceleration_.c();
		this.minPositionX = -this.origin.X;
		this.maxPositionX = 1280 + this.origin.X;
		this.deploymentTimer = 0;
		this.minDeploymentTime = minDeploymentTime_;
		this.maxDeploymentTime = maxDeploymentTime_;
		this.minPositionY = minPositionY_ + this.origin.Y;
		this.maxPositionY = maxPositionY_ - this.origin.Y;
		this.minVelocityX = minVelocityX_;
		this.maxVelocityX = maxVelocityX_;
		this.DeployLinear();
	}

	SetSpriteSinusoidal(acceleration_, minDeploymentTime_, maxDeploymentTime_, minPositionY_, maxPositionY_, minVelocityX_, maxVelocityX_, frameInfo_, numFrames_, frameTime_, a_, b_) {
		this.a = a_;
		this.b = b_;
		this.SetSpriteLinear$BackgroundSpriteA2(acceleration_.c(), minDeploymentTime_, maxDeploymentTime_, minPositionY_, maxPositionY_, minVelocityX_, maxVelocityX_, frameInfo_.c(), numFrames_, frameTime_);
		this.positionBehavior = PositionBehavior.Sinusoidal;
	}

	SetSpriteCircular(center_, radius_, speed_, movementTime_, minDeploymentTime_, maxDeploymentTime_, frameInfo_, numFrames_, frameTime_) {
		this.animateBackToFirst = false;
		this.animateBackToFirstDirection = 1;
		this.positionBehavior = PositionBehavior.Circular;
		this.frameInfo = frameInfo_.c();
		this.currentFrame = 0;
		this.numFrames = numFrames_;
		this.framesX = numFrames_;
		this.framesY = 1;
		this.frameTimer = 0;
		this.frameTime = frameTime_;
		this.flipped = false;
		this.rotation = 0;
		this.origin = new Vector2((frameInfo_.Width / 2 | 0), (frameInfo_.Height / 2 | 0));
		this.deploymentTimer = 0;
		this.minDeploymentTime = minDeploymentTime_;
		this.maxDeploymentTime = maxDeploymentTime_;
		this.speed = speed_;
		this.radius = radius_;
		this.center = center_.c();
		this.movementTime = movementTime_;
		this.DeployCircular();
	}

	Update(dt) {
		this.frameTimer += dt;
		if (this.frameTimer > this.frameTime) {
			if (this.animateBackToFirst) {
				if (this.currentFrame == this.numFrames - 1) {
					this.animateBackToFirstDirection = -1;
				}
				if (this.currentFrame == 0) {
					this.animateBackToFirstDirection = 1;
				}
				this.currentFrame += this.animateBackToFirstDirection;
				this.frameTimer = 0;
			} else {
				this.currentFrame = (this.currentFrame + 1) % this.numFrames;
				this.frameTimer = 0;
			}
		}
		if (this.positionBehavior == PositionBehavior.Linear || this.positionBehavior == PositionBehavior.Sinusoidal) {
			if (this.position.X < this.minPositionX || this.position.X > this.maxPositionX) {
				this.deploymentTimer += dt;
				if (this.deploymentTimer > this.deploymentTime) {
					this.DeployLinear();
				}
			} else {
				this.UpdateMovement(dt);
			}
		}
		if (this.positionBehavior != PositionBehavior.Circular) {
			return;
		}
		if (Math.abs(this.movementTimer) > this.movementTime) {
			this.deploymentTimer += dt;
			if (this.deploymentTimer > this.deploymentTime) {
				this.DeployCircular();
				this.UpdateMovement(dt);
			}
		} else {
			this.UpdateMovement(dt);
		}
	}

	DeployLinear() {
		this.movementTimer = 0;
		this.position.Y = Global.RandomBetween(this.minPositionY, this.maxPositionY);
		this.velocity = new Vector2((Global.Random.Next(-1, 1) * 2 + 1) * Global.RandomBetween(this.minVelocityX, this.maxVelocityX), 0);
		if (Math.abs(this.velocity.X) < Global.mountainVelocity) {
			this.position.X = this.maxPositionX;
		} else if (Math.sign(this.velocity.X) == 1) {
			this.position.X = this.minPositionX;
		} else {
			this.position.X = this.maxPositionX;
		}
		this.deploymentTimer = 0;
		this.deploymentTime = Global.RandomBetween(this.minDeploymentTime, this.maxDeploymentTime);
	}

	DeployCircular() {
		this.deploymentTimer = 0;
		this.movementTimer = 0;
		this.deploymentTime = Global.RandomBetween(this.minDeploymentTime, this.maxDeploymentTime);
	}

	UpdateMovement(dt) {
		switch (this.positionBehavior) {
		case PositionBehavior.Linear:
			this.MoveLinear(dt);
			break;
		case PositionBehavior.Sinusoidal:
			this.MoveSinusoidal(dt);
			break;
		case PositionBehavior.Circular:
			this.MoveCircle(dt);
			break;
		}
	}

	MoveCircle(dt) {
		this.movementTimer -= this.speed * dt;
		this.position = Vector2.add(this.center, Vector2.mul(this.radius, new Vector2(-Math.cos(this.movementTimer), Math.sin(this.movementTimer))));
		this.rotation = -this.movementTimer - Math.PI / 2;
	}

	MoveSinusoidal(dt) {
		this.movementTimer += dt;
		let num = this.velocity.Length() * dt;
		let num2 = this.a * Math.cos(this.b * this.movementTimer);
		let num3 = Math.asin(this.velocity.Y / this.velocity.Length());
		let vector = new Vector2(num2 * this.velocity.Y / this.velocity.Length(), num2 * this.velocity.X / this.velocity.Length());
		this.position = Vector2.add(this.position, (Vector2.mul(new Vector2(this.velocity.X - Global.mountainVelocity, this.velocity.Y), dt)));
		this.actualPosition = Vector2.add(this.position, vector);
	}

	MoveLinear(dt) {
		this.velocity = Vector2.add(this.velocity, (Vector2.mul(this.acceleration, dt)));
		this.position = Vector2.add(this.position, (Vector2.mul(new Vector2(this.velocity.X - Global.mountainVelocity, this.velocity.Y), dt)));
	}

	Draw(spriteBatch) {
		switch (this.positionBehavior) {
		case PositionBehavior.Sinusoidal:
			if (this.velocity.X > 0) {
				if (this.flipped) {
					this.DrawAt(spriteBatch, this.actualPosition.c(), SpriteEffects.FlipHorizontally);
				} else {
					this.DrawAt(spriteBatch, this.actualPosition.c(), SpriteEffects.None);
				}
			} else if (this.flipped) {
				this.DrawAt(spriteBatch, this.actualPosition.c(), SpriteEffects.None);
			} else {
				this.DrawAt(spriteBatch, this.actualPosition.c(), SpriteEffects.FlipHorizontally);
			}
			break;
		case PositionBehavior.Linear:
			if (this.velocity.X > 0) {
				if (this.flipped) {
					this.DrawAt(spriteBatch, this.position.c(), SpriteEffects.FlipHorizontally);
				} else {
					this.DrawAt(spriteBatch, this.position.c(), SpriteEffects.None);
				}
			} else if (this.flipped) {
				this.DrawAt(spriteBatch, this.position.c(), SpriteEffects.None);
			} else {
				this.DrawAt(spriteBatch, this.position.c(), SpriteEffects.FlipHorizontally);
			}
			break;
		case PositionBehavior.Circular:
			this.DrawAt(spriteBatch, this.position.c(), SpriteEffects.None);
			break;
		}
	}

	DrawAt(spriteBatch, position_, spriteEffect_) {
		spriteBatch.Draw(Global.backgroundSpritesTexture, position_, new Rectangle(this.frameInfo.X + this.currentFrame % this.framesX * this.frameInfo.Width, this.frameInfo.Y + (this.currentFrame / this.framesX | 0) * this.frameInfo.Height, this.frameInfo.Width, this.frameInfo.Height), Color.White, this.rotation, this.origin, 1, spriteEffect_, 0);
	}

	Reset() {
		switch (this.positionBehavior) {
		case PositionBehavior.Linear:
			this.DeployLinear();
			break;
		case PositionBehavior.Sinusoidal:
			this.DeployLinear();
			break;
		case PositionBehavior.Circular:
			this.DeployCircular();
			break;
		}
	}

	SetToUnicorn() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 10, 20, 349, 507, 759, 759, new Rectangle(0, 300, 231, 158), 12, 0.05);
	}

	SetToBird() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 30, 270, 500, 600, new Rectangle(0, 0, 92, 80), 4, 0.15);
	}

	SetToPartyBoat() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 400, 560, 400, 500, new Rectangle(0, 100, 371, 192), 6, Global.BPM);
	}

	SetToSpeedBoat() {
		this.SetSpriteSinusoidal(Vector2.Zero, 3, 6, 520, 610, 400, 500, new Rectangle(546, 0, 181, 60), 1, 1, 50, 3);
	}

	SetToUFO() {
		this.SetSpriteSinusoidal(Vector2.Zero, 3, 6, 50, 280, 500, 600, new Rectangle(729, 0, 169, 88), 4, 0.25, 50, 3);
	}

	SetToDolphin() {
		this.SetSpriteCircular(new Vector2(640, 970), 500, 1, Math.PI * 2, 15, 30, new Rectangle(370, 0, 174, 93), 1, 1);
	}

	SetToNarwal() {
		this.SetSpriteCircular(new Vector2(640, 970), 500, -1, Math.PI * 2, 15, 30, new Rectangle(2454, 100, 172, 82), 1, 1);
	}

	SetToBlimp() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 30, 270, 500, 600, new Rectangle(1282, 460, 185, 152), 4, 0.15);
	}

	SetToAngel() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1908, 614, 204, 167), 4, 0.1);
	}

	SetToCupid() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1282, 783, 165, 167), 4, 0.1);
	}

	SetToButterfly() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(2024, 460, 113, 124), 8, 0.1);
	}

	SetToPterodactyl() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1282, 614, 156, 122), 4, 0.1);
	}

	SetToAlligator() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 670, 730, 700, 900, new Rectangle(1407, 0, 220, 60), 6, 0.1);
	}

	SetToHeart() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1036, 1442, 147, 142), 6, 0.1);
	}

	SetToDragon() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(0, 1763, 253, 200), 11, 0.05);
	}

	SetToShark() {
		this.SetSpriteCircular(new Vector2(640, 970), 500, 1, Math.PI * 2, 7.5, 15, new Rectangle(0, 2167, 279, 187), 11, 0.05);
	}

	SetToDemon() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 520, 720, 500, 600, new Rectangle(0, 1965, 233, 200), 11, 0.05);
	}

	SetToDemonTwo() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1036, 1038, 167, 200), 11, 0.05);
	}

	SetToGargoyle() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(1036, 1240, 149, 200), 11, 0.05);
	}

	SetToPheonix() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(0, 2356, 209, 200), 11, 0.05);
	}

	SetToSubmarine() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 720, 500, 600, new Rectangle(0, 2771, 279, 194), 11, 0.05);
	}

	SetToGiraffe() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 470, 720, 500, 600, new Rectangle(0, 2967, 128, 250), 11, 0.05);
	}

	SetToHotDog() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(0, 0, 110, 94), 4, 0.1);
	}

	SetToFish() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 498, 617, 50, 100, new Rectangle(450, 0, 158, 119), 6, 0.05);
	}

	SetToDrumsticks() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(1400, 0, 156, 144), 4, 0.1);
	}

	SetToMeat() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 521, 720, 500, 600, new Rectangle(2030, 0, 161, 119), 6, 0.1);
	}

	SetToPig() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(0, 120, 158, 89), 6, 0.1);
	}

	SetToBacon() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(950, 146, 193, 51), 4, 0.1);
	}

	SetToChicken() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 503, 720, 500, 600, new Rectangle(1724, 146, 114, 137), 6, 0.1);
	}

	SetToDuck() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(0, 210, 173, 81), 6, 0.1);
	}

	SetToSausage() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 3, 6, 0, 400, 500, 600, new Rectangle(1040, 210, 132, 107), 4, 0.1);
	}

	SetToYangCircle() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 500, 600, new Rectangle(0, 0, 480, 468), 9, 3, 3, 0.05, false);
	}

	SetToYangHeart() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 500, 600, new Rectangle(482, 0, 512, 492), 15, 4, 4, 0.05, false);
	}

	SetToBusinessMan() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 504, 720, 350, 450, new Rectangle(1000, 0, 500, 624), 19, 5, 4, 0.05, true);
	}

	SetToMicRobot() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 400, 500, new Rectangle(1502, 0, 1008, 684), 14, 6, 3, 0.05, true);
	}

	SetToPurpleAlien() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 393, 720, 350, 450, new Rectangle(0, 514, 944, 554), 15, 8, 2, 0.05, false);
	}

	SetToSkate() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 469, 720, 350, 450, new Rectangle(1000, 686, 1016, 764), 27, 8, 4, 0.05, false);
	}

	SetToSkullRobot() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 400, 500, new Rectangle(2018, 686, 840, 1344), 14, 4, 4, 0.05, true);
	}

	SetToDarkAlien() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 442, 720, 350, 450, new Rectangle(0, 1070, 508, 912), 13, 4, 4, 0.05, false);
	}

	SetToTongue() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 400, 500, new Rectangle(1000, 1452, 990, 720), 17, 5, 5, 0.025, true);
		this.animateBackToFirst = true;
	}

	SetToGun() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 500, 600, new Rectangle(0, 2174, 1848, 220), 14, 7, 2, 0.05, true);
	}

	SetToPlane() {
		this.SetSpriteLinear$BackgroundSpriteA1(Vector2.Zero, 4, 6, 0, 500, 500, 600, new Rectangle(1850, 2174, 141, 136), 1, 1, 1, 0.05, false);
	}

	SetToSkull() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 4, 6, -60, 624, 400, 400, new Rectangle(2512, 0, 506, 684), 1, 1);
	}

	SetToInactive() {
		this.SetSpriteLinear$BackgroundSpriteA2(Vector2.Zero, 100, 100, 0, 0, 0, 0, new Rectangle(0, 0, 0, 0), 1, 1);
	}
}

export class BigRainbow {
	active = false;
	position = new Vector2(0, 0);
	progress = 0;
	progressRate = 0.5;

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.progress += this.progressRate * dt;
			if (this.progress > 2) {
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			if (this.progress < 1) {
				spriteBatch.Draw(Global.rainbow3, this.position, new Rectangle(0, 0, ((this.progress * 1280) | 0), 489), Color.White);
			} else {
				spriteBatch.Draw(Global.rainbow3, Vector2.add(this.position, new Vector2((this.progress - 1) * 1280, 0)), new Rectangle((((this.progress - 1) * 1280) | 0), 0, ((1280 - (this.progress - 1) * 1280) | 0), 489), Color.White);
			}
		}
	}

	Reset() {
		this.progress = 0;
		this.TurnOn();
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

export class ButterflyEffect {
	active1_ = false;
	active2_ = false;
	butterflyParticles_ = new Array(160).fill(null);
	eventTimer_ = 0;
	currEvent_ = 0;
	eventTimes_ = new Array(13).fill(0);
	emmitTimer_ = 0;
	emmitTime_ = 0;
	spamTimer_ = 0;
	spamDuration_ = 1.07657;
	restDuration_ = 0.28;
	emmitterRotation_ = 0;
	emmitterRotationRate_ = 0;

	$ctor() {
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			this.butterflyParticles_[i] = new ButterflyParticle().$ctor();
		}
		this.eventTimes_[0] = 0;
		this.eventTimes_[1] = 1.356;
		this.eventTimes_[2] = 2.713;
		this.eventTimes_[3] = 5.458;
		this.eventTimes_[4] = 6.822;
		this.eventTimes_[5] = 8.195;
		this.eventTimes_[6] = 10.253;
		this.eventTimes_[7] = 10.948;
		this.eventTimes_[8] = 12.32;
		this.eventTimes_[9] = 13.693;
		this.eventTimes_[10] = 16.43;
		this.eventTimes_[11] = 17.786;
		this.eventTimes_[12] = 19.175;
		return this;
	}

	Update(dt, catPosition) {
		if (this.active1_) {
			this.eventTimer_ += dt;
			if (this.eventTimer_ > this.eventTimes_[this.currEvent_]) {
				this.CreateButterflies();
				this.currEvent_++;
				if (this.currEvent_ >= this.eventTimes_.length) {
					this.active1_ = false;
				}
			}
		}
		if (this.active2_) {
			this.spamTimer_ += dt;
			this.emmitterRotation_ += this.emmitterRotationRate_ * dt;
			if (this.spamTimer_ < this.spamDuration_) {
				this.emmitTimer_ += dt;
				if (this.emmitTimer_ > this.emmitTime_) {
					this.EmmitButterflyNotAttracted(catPosition.c(), Vector2.mul(400, new Vector2(Math.cos(this.emmitterRotation_), Math.sin(this.emmitterRotation_))));
					this.emmitTimer_ = 0;
				}
			} else if (this.spamTimer_ > this.spamDuration_ + this.restDuration_) {
				this.spamTimer_ = 0;
			}
		}
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			this.butterflyParticles_[i].Update(dt, catPosition.c());
		}
	}

	Draw(spriteBatch) {
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			this.butterflyParticles_[i].Draw(spriteBatch);
		}
	}

	TurnOn1() {
		this.active1_ = true;
		this.eventTimer_ = 0;
		this.currEvent_ = 0;
	}

	TurnOn2() {
		this.active2_ = true;
		this.spamTimer_ = 0;
		this.emmitterRotation_ = 0;
		this.emmitterRotationRate_ = Math.PI * 2;
		this.emmitTimer_ = 0;
		this.emmitTime_ = 0.05;
	}

	TurnOff2() {
		this.active2_ = false;
	}

	CreateButterflies() {
		for (let i = 0; i < 4; i++) {
			let vector;
			let vector2;
			let num;
			if (i == 0) {
				vector = Vector2.Zero;
				vector2 = new Vector2(1280, 0);
				num = 13;
			} else if (i == 1) {
				vector = new Vector2(1280, 0);
				vector2 = new Vector2(1280, 720);
				num = 7;
			} else if (i == 2) {
				vector = new Vector2(1280, 720);
				vector2 = new Vector2(0, 720);
				num = 13;
			} else {
				vector = new Vector2(0, 720);
				vector2 = Vector2.Zero;
				num = 7;
			}
			let num2 = Vector2.Distance(vector, vector2) / num;
			let vector3 = Vector2.Normalize(Vector2.sub(vector2, vector));
			vector = Vector2.add(vector, (Vector2.mul(vector3, (num2 / 2))));
			for (let j = 0; j < num; j++) {
				let position = Vector2.add(vector, Vector2.mul(Vector2.mul(vector3, num2), j));
				this.EmmitButterflyAttracted(position.c());
			}
		}
	}

	EmmitButterflyAttracted(position) {
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			if (!this.butterflyParticles_[i].active_) {
				this.butterflyParticles_[i].Reset(position.c(), Vector2.Zero, 1, 0, true);
				break;
			}
		}
	}

	EmmitButterflyNotAttracted(position, velocity) {
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			if (!this.butterflyParticles_[i].active_) {
				this.butterflyParticles_[i].Reset(position.c(), velocity.c(), 1, 0, false);
				break;
			}
		}
	}

	Reset() {
		for (let i = 0; i < this.butterflyParticles_.length; i++) {
			this.butterflyParticles_[i].TurnOff();
		}
		this.eventTimer_ = 0;
		this.currEvent_ = 0;
		this.spamTimer_ = 0;
		this.active1_ = false;
		this.active2_ = false;
	}
}

export class ButterflyParticle {
	active_ = false;
	attracted_ = false;
	velocity_ = new Vector2();
	position_ = new Vector2();
	scale_ = 0;
	rotation_ = 0;
	rotationRate_ = 0;
	texIndex_ = 0;

	$ctor() { return this; }

	Reset(position, velocity, scale, rotationRate, attracted) {
		this.active_ = true;
		this.position_ = position.c();
		this.velocity_ = velocity.c();
		this.scale_ = scale;
		this.rotationRate_ = rotationRate;
		this.rotation_ = Global.RandomBetween(0, Math.PI * 2);
		this.texIndex_ = Global.Random.Next(0, 6);
		this.attracted_ = attracted;
	}

	Update(dt, catPosition) {
		if (!this.active_) {
			return;
		}
		if (this.attracted_) {
			this.velocity_ = Vector2.mul(Vector2.Normalize(Vector2.sub(catPosition, this.position_)), 400);
			this.position_ = Vector2.add(this.position_, (Vector2.mul(this.velocity_, dt)));
			this.rotation_ += this.rotationRate_ * dt;
			if (Vector2.Distance(this.position_, catPosition) < 5) {
				this.active_ = false;
			}
		} else {
			this.position_ = Vector2.add(this.position_, (Vector2.mul(this.velocity_, dt)));
			this.rotation_ += this.rotationRate_ * dt;
			if (this.position_.X < 0 || this.position_.X > 1280 || this.position_.Y < 0 || this.position_.Y > 720) {
				this.active_ = false;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active_) {
			spriteBatch.Draw(Global.butterflyParticles, this.position_, new Rectangle(15 * this.texIndex_, 0, 15, 17), Color.White, this.rotation_, new Vector2(7.5, 8.5), this.scale_, SpriteEffects.None, 0);
		}
	}

	TurnOff() {
		this.active_ = false;
	}
}

export class Camera {
	static effectIndex = null;
	static alpha = null;
	static alphaMin = null;
	static alphaMax = null;
	static alphaRate = null;
	static timer = 0;
	static strength = null;
	static theta = 0;
	static thetaRate = 0;
	static effectOffset = null;
	static effectOffsetRate = null;
	static effectOffsetMax = null;
	static effects = null;
	static flipping_ = false;
	static flipDuration_ = 0;
	static flipTimer_ = 0;
	static numShakes = 0;
	static timeBetweenShakes = 0;
	static timeBetweenTimer = 0;
	static shaking = false;
	static shakeMagnitude = 0;
	static shakeDuration = 0;
	static shakeTimer = 0;
	static shakeOffset = null;
	static moving_ = null;
	static movingVelocity_ = null;
	static movingBound_ = null;
	static rotating_ = null;
	static rotationRate_ = null;
	static rotationMin_ = null;
	static rotationMax_ = null;
	static scaling_ = null;
	static scaleRate_ = null;
	static scaleMin_ = null;
	static scaleMax_ = null;
	static coloring_ = null;
	static colorHue_ = null;
	static colorRate_ = null;
	static colorMin_ = null;
	static colorMax_ = null;
	static position_ = null;
	static rotation_ = null;
	static scale_ = null;
	static color_ = null;
	static spriteEffect_ = 0;

	static Update(dt) {
		Camera.timer += dt;
		Camera.alpha += Camera.alphaRate * dt;
		if (Camera.alpha < Camera.alphaMin) {
			Camera.alpha = Camera.alphaMin;
			Camera.alphaRate = -Camera.alphaRate;
		}
		if (Camera.alpha > Camera.alphaMax) {
			Camera.alpha = Camera.alphaMax;
			Camera.alphaRate = -Camera.alphaRate;
		}
		Camera.theta += Camera.thetaRate * dt;
		Camera.theta %= Math.PI * 2;
		Camera.effectOffset = Vector2.add(Camera.effectOffset, (Vector2.mul(Camera.effectOffsetRate, dt)));
		Camera.effectOffset.X %= Camera.effectOffsetMax.X;
		Camera.effectOffset.Y %= Camera.effectOffsetMax.Y;
		if (Camera.numShakes > 0) {
			Camera.timeBetweenTimer += dt;
			if (Camera.timeBetweenTimer > Camera.timeBetweenShakes) {
				Camera.timeBetweenTimer -= Camera.timeBetweenShakes;
				Camera.DoShake(Camera.shakeMagnitude, Camera.shakeDuration);
				Camera.numShakes--;
			}
		}
		if (Camera.shaking) {
			Camera.shakeTimer += dt;
			if (Camera.shakeTimer >= Camera.shakeDuration) {
				Camera.shaking = false;
				Camera.shakeTimer = Camera.shakeDuration;
				Camera.position_ = new Vector2(640, 360);
			}
			let num = Camera.shakeTimer / Camera.shakeDuration;
			let num2 = Camera.shakeMagnitude * (1 - num * num);
			Camera.shakeOffset = Vector2.mul(new Vector2(Global.RandomBetween(-1, 1), Global.RandomBetween(-1, 1)), num2);
			Camera.position_ = Vector2.add(Camera.position_, Camera.shakeOffset);
			if (!Camera.scaling_) {
				Camera.scale_ = 1 + num * 0.1;
			}
		}
		if (Camera.moving_) {
			Camera.position_ = Vector2.add(Camera.position_, (Vector2.mul(Camera.movingVelocity_, dt)));
			if (Camera.position_.X > 640 + Camera.movingBound_) {
				Camera.position_.X = 640 + Camera.movingBound_;
				Camera.movingVelocity_.X = -Camera.movingVelocity_.X;
			}
			if (Camera.position_.X < 640 - Camera.movingBound_) {
				Camera.position_.X = 640 - Camera.movingBound_;
				Camera.movingVelocity_.X = -Camera.movingVelocity_.X;
			}
		}
		if (Camera.rotating_) {
			Camera.rotation_ += Camera.rotationRate_ * dt;
			if (Camera.rotation_ > Camera.rotationMax_) {
				Camera.rotation_ = Camera.rotationMax_;
				Camera.rotationRate_ = -Camera.rotationRate_;
			}
			if (Camera.rotation_ < Camera.rotationMin_) {
				Camera.rotation_ = Camera.rotationMin_;
				Camera.rotationRate_ = -Camera.rotationRate_;
			}
		}
		if (Camera.scaling_) {
			Camera.scale_ += Camera.scaleRate_ * dt;
			if (Camera.scale_ > Camera.scaleMax_) {
				Camera.scale_ = Camera.scaleMax_;
				Camera.scaleRate_ = -Camera.scaleRate_;
			}
			if (Camera.scale_ < Camera.scaleMin_) {
				Camera.scale_ = Camera.scaleMin_;
				Camera.scaleRate_ = -Camera.scaleRate_;
			}
		}
		if (Camera.coloring_) {
			Camera.colorHue_ += Camera.colorRate_ * dt;
			if (Camera.colorHue_ < Camera.colorMin_) {
				Camera.colorHue_ = Camera.colorMin_;
				Camera.colorRate_ = -Camera.colorRate_;
			}
			if (Camera.colorHue_ > Camera.colorMax_) {
				Camera.colorHue_ = Camera.colorMax_;
				Camera.colorRate_ = -Camera.colorRate_;
			}
			Camera.color_ = Camera.GetColor(Camera.colorHue_);
		}
		if (!Camera.flipping_) {
			return;
		}
		Camera.flipTimer_ += dt;
		if (Camera.flipTimer_ > Camera.flipDuration_) {
			Camera.flipTimer_ -= Camera.flipDuration_;
			switch (Camera.spriteEffect_) {
			case SpriteEffects.None:
				Camera.spriteEffect_ = SpriteEffects.FlipHorizontally;
				break;
			case SpriteEffects.FlipHorizontally:
				Camera.spriteEffect_ = SpriteEffects.None;
				break;
			case SpriteEffects.FlipVertically:
				Camera.spriteEffect_ = SpriteEffects.None;
				break;
			}
		}
	}

	static Draw(spriteBatch, renderTarget, graphics, graphicsDevice) {
		switch (Camera.effectIndex) {
		case 0:
			Camera.effects[Camera.effectIndex].Parameters.get("Offset").SetValue(new Vector2(Math.cos(Camera.theta), Math.sin(Camera.theta)));
			break;
		case 2:
			Camera.effects[Camera.effectIndex].Parameters.get("Offset").SetValue(Camera.effectOffset.X);
			break;
		case 3:
			Camera.effects[Camera.effectIndex].Parameters.get("WaveDimensions").SetValue(new Vector2(10, 0.03));
			Camera.effects[Camera.effectIndex].Parameters.get("Timer").SetValue(Camera.timer);
			break;
		case 4:
			Camera.effects[Camera.effectIndex].Parameters.get("Timer").SetValue(Camera.timer);
			Camera.effects[Camera.effectIndex].Parameters.get("Strength").SetValue(Camera.strength);
			break;
		}
		graphicsDevice.SetRenderTarget(null);
		graphicsDevice.Clear(Color.White);
		if (Camera.effectIndex == -1) {
			spriteBatch.Begin(SpriteSortMode.Immediate, BlendState.NonPremultiplied);
			spriteBatch.Draw(renderTarget, Camera.position_, null, Camera.color_, Camera.rotation_, new Vector2(640, 360), Camera.scale_, Camera.spriteEffect_, 0);
			spriteBatch.End();
		} else {
			spriteBatch.Begin(SpriteSortMode.Deferred, null, null, null, null, Camera.effects[Camera.effectIndex]);
			spriteBatch.Draw(renderTarget, Vector2.Zero, Color.mul(Color.White, Camera.alpha));
			spriteBatch.End();
		}
	}

	static Reset() {
		Camera.alpha = 1;
		Camera.timer = 0;
		Camera.strength = 0.5;
		Camera.theta = 0;
		Camera.effectOffset = Vector2.Zero;
		Camera.effectIndex = -1;
		Camera.shaking = false;
		Camera.numShakes = 0;
		Camera.moving_ = false;
		Camera.rotating_ = false;
		Camera.scaling_ = false;
		Camera.coloring_ = false;
		Camera.flipping_ = false;
		Camera.position_ = new Vector2(640, 360);
		Camera.rotation_ = 0;
		Camera.scale_ = 1.1;
		Camera.color_ = Color.White;
		Camera.spriteEffect_ = SpriteEffects.None;
	}

	static SetEffect(newEffectIndex) {
		Camera.scale_ = 1;
		switch (newEffectIndex) {
		case -1:
			Camera.effectIndex = -1;
			break;
		case 0:
			Camera.alpha = 0;
			Camera.alphaMin = 0;
			Camera.alphaMax = 0.15;
			Camera.alphaRate = 1.6551723;
			Camera.thetaRate = 0;
			Camera.effectIndex = 0;
			break;
		case 1:
			Camera.effectIndex = 1;
			break;
		case 2:
			Camera.effectIndex = 4;
			Camera.strength = 0.01;
			Camera.alpha = 1;
			Camera.alphaMin = 1;
			Camera.alphaMax = 1;
			Camera.alphaRate = 0;
			break;
		case 3:
			Camera.alpha = 0.6;
			Camera.alphaMin = 0.6;
			Camera.alphaMax = 0.6;
			Camera.alphaRate = 0;
			Camera.thetaRate = 18.221237;
			Camera.effectIndex = 0;
			break;
		case 4:
			Camera.effectIndex = 3;
			Camera.alpha = 0.5;
			Camera.alphaMin = 0.5;
			Camera.alphaMax = 0.5;
			Camera.alphaRate = 0;
			break;
		case 5:
			Camera.effectIndex = 2;
			Camera.effectOffset = Vector2.Zero;
			Camera.effectOffsetMax = Vector2.One;
			Camera.effectOffsetRate = new Vector2(0.3, 0);
			break;
		}
	}

	static GoCrazy(duration) {
		Camera.DoRotating(duration);
		Camera.DoScaling(duration);
		Camera.DoColoring(duration);
		Camera.DoFlipping(duration);
	}

	static DoShake(magnitude, duration) {
		Camera.shaking = true;
		Camera.shakeMagnitude = magnitude;
		Camera.shakeDuration = duration;
		Camera.shakeTimer = 0;
	}

	static DoShakes(num, timeBetween, magnitude, duration) {
		Camera.numShakes = num;
		Camera.timeBetweenShakes = timeBetween;
		Camera.timeBetweenTimer = 0;
		Camera.DoShake(magnitude, duration);
		Camera.numShakes--;
	}

	static DoScaling(duration) {
		Camera.scaling_ = true;
		Camera.scaleRate_ = 2 * (Camera.scaleMax_ - Camera.scaleMin_) / duration;
	}

	static StopScaling() {
		Camera.scaling_ = false;
		Camera.scale_ = 1.1;
	}

	static DoRotating(duration) {
		Camera.rotating_ = true;
		Camera.rotationRate_ = 2 * (Camera.rotationMax_ - Camera.rotationMin_) / duration;
		Camera.scale_ = 1.1;
	}

	static StopRotating() {
		Camera.rotating_ = false;
		Camera.rotation_ = 0;
	}

	static DoColoring(duration) {
		Camera.coloring_ = true;
		Camera.colorRate_ = 360 / duration;
	}

	static DoFlipping(duration) {
		Camera.flipping_ = true;
		Camera.flipDuration_ = duration * 8;
		Camera.flipTimer_ = 0;
	}

	static StopFlipping() {
		Camera.flipping_ = false;
		Camera.spriteEffect_ = SpriteEffects.None;
	}

	static GetColor(hue) {
		let one = Vector3.One;
		if (hue < 0) {
			return new Color(new Vector4(Color.White.ToVector3(), 0));
		}
		if (hue <= 60) {
			one.X = 1;
			one.Y = hue / 60;
			one.Z = 0;
		} else if (hue <= 120) {
			one.Y = 1;
			one.X = 2 - hue / 60;
			one.Z = 0;
		} else if (hue <= 180) {
			one.Y = 1;
			one.Z = hue / 60 - 2;
			one.X = 0;
		} else if (hue <= 240) {
			one.Z = 1;
			one.Y = 4 - hue / 60;
			one.X = 0;
		} else if (hue <= 300) {
			one.Z = 1;
			one.X = hue / 60 - 4;
			one.Y = 0;
		} else {
			one.X = 1;
			one.Z = 6 - hue / 60;
			one.Y = 0;
		}
		return new Color(one);
	}
}

export class Dancer extends AnimatedSpriteA {
	visible_ = false;
	position_ = Vector2.Zero;
	velocity_ = new Vector2(400, 0);
	color_ = new Color();
	spriteEffects_ = SpriteEffects.None;

	$ctor() {
		super.$ctor(Global.pelvicTex);
		this.SetAnimation(new Rectangle(0, 0, 178, 454), 2, 0.1724138);
		return this;
	}

	Update$Dancer(dt) {
		if (this.visible_) {
			this.position_ = Vector2.add(this.position_, (Vector2.mul(this.velocity_, dt)));
			if (Math.sign(this.velocity_.X) == 1 && this.position_.X > (1280 + (this.frameInfo.Width / 2 | 0))) {
				this.position_.X -= 1280 + this.frameInfo.Width;
			}
			if (Math.sign(this.velocity_.X) == -1 && this.position_.X < ((-this.frameInfo.Width / 2 | 0))) {
				this.position_.X += 1280 + this.frameInfo.Width;
			}
			super.Update$AnimatedSpriteA(dt);
		}
	}

	Draw$Dancer(spriteBatch) {
		if (this.visible_) {
			this.Draw$AnimatedSpriteA(spriteBatch, this.position_.c(), 0, 1, this.color_, this.spriteEffects_);
		}
	}

	TurnOn(position, state, color) {
		this.visible_ = true;
		this.position_ = position.c();
		this.currentFrame = state;
		this.color_ = color;
		this.velocity_ = new Vector2(400, 0);
		this.spriteEffects_ = SpriteEffects.None;
	}

	ReverseDirection() {
		this.velocity_ = new Vector2(-400, 0);
		this.spriteEffects_ = SpriteEffects.FlipHorizontally;
	}

	TurnOff() {
		this.visible_ = false;
	}
}

export class DancerManager {
	on_ = false;
	dancers_ = new Array(5).fill(null);

	$ctor() {
		for (let i = 0; i < this.dancers_.length; i++) {
			this.dancers_[i] = new Dancer().$ctor();
		}
		return this;
	}

	Update(dt) {
		if (this.on_) {
			let array = this.dancers_;
			for (const dancer of array) {
				dancer.Update$Dancer(dt);
			}
		}
	}

	Draw(spriteBatch) {
		if (this.on_) {
			let array = this.dancers_;
			for (const dancer of array) {
				dancer.Draw$Dancer(spriteBatch);
			}
		}
	}

	TurnOn(index) {
		this.on_ = true;
		if (index == 0) {
			for (let i = 0; i < this.dancers_.length; i++) {
				let color = Global.rainbowColors[i];
				this.dancers_[i].TurnOn(new Vector2((1458 / this.dancers_.length | 0) * i, 360), 0, Color.White);
			}
			return;
		}
		let array = this.dancers_;
		for (const dancer of array) {
			dancer.ReverseDirection();
		}
	}

	TurnOff() {
		this.on_ = false;
		let array = this.dancers_;
		for (const dancer of array) {
			dancer.TurnOff();
		}
	}
}

export class Equalizer {
	visible_ = false;
	visualizationData_ = null;
	position_ = new Vector2(120, 600);
	dWidth_ = 0;
	dHeight_ = 0;
	equalizerHeight_ = 0;
	freqHeights_ = new Array(16).fill(0);
	startingHue_ = 0;
	startingHueRate_ = 1080;
	bpmTimer_ = 0;
	rainbowed_ = false;

	$ctor() {
		this.dWidth_ = Global.equalizerBar.Width + 2;
		this.dHeight_ = Global.equalizerBar.Height + 2;
		this.equalizerHeight_ = ((576 / this.dHeight_) | 0);
		this.visualizationData_ = new VisualizationData();
		return this;
	}

	Update(dt) {
		if (!this.visible_) {
			return;
		}
		MediaPlayer.GetVisualizationData(this.visualizationData_);
		for (let i = 0; i < 16; i++) {
			this.freqHeights_[i] = 0;
			for (let j = 0; j < 16; j++) {
				this.freqHeights_[i] += this.visualizationData_.Frequencies[i * 16 + j];
			}
			this.freqHeights_[i] *= 0.0625;
			this.freqHeights_[i] *= this.equalizerHeight_;
			this.freqHeights_[i] -= 10;
			this.freqHeights_[i] *= 1.15;
		}
		if (this.rainbowed_) {
			this.startingHue_ += this.startingHueRate_ * dt;
			if (this.startingHue_ < 0) {
				this.startingHue_ = 0;
				this.startingHueRate_ = -this.startingHueRate_;
			}
			if (this.startingHue_ > 360) {
				this.startingHue_ = 360;
				this.startingHueRate_ = -this.startingHueRate_;
			}
		} else {
			this.bpmTimer_ += dt;
			if (this.bpmTimer_ > 1 / 3) {
				this.bpmTimer_ -= 1 / 3;
				this.startingHue_ += 90;
				this.startingHue_ %= 360;
			}
		}
	}

	Draw(spriteBatch) {
		if (!this.visible_) {
			return;
		}
		for (let i = 0; i < this.freqHeights_.length; i++) {
			let num = (this.freqHeights_[i] | 0);
			for (let j = 0; j < num; j++) {
				if (this.rainbowed_) {
					spriteBatch.Draw(Global.equalizerBar, Vector2.add(this.position_, new Vector2(this.dWidth_ * i, -this.dHeight_ * j)), Equalizer.GetColor((this.startingHue_ + 22.5 * i + j / this.equalizerHeight_ * 360) % 360));
				} else {
					spriteBatch.Draw(Global.equalizerBar, Vector2.add(this.position_, new Vector2(this.dWidth_ * i, -this.dHeight_ * j)), Equalizer.GetColor((this.startingHue_ + 11.25 * i + j / this.equalizerHeight_ * 180) % 360));
				}
			}
		}
	}

	TurnOn(rainbowed) {
		this.visible_ = true;
		this.rainbowed_ = rainbowed;
		this.startingHue_ = 0;
		this.bpmTimer_ = 0;
	}

	TurnOff() {
		this.visible_ = false;
	}

	static GetColor(hue) {
		let one = Vector3.One;
		if (hue < 0) {
			return new Color(new Vector4(Color.White.ToVector3(), 0));
		}
		if (hue <= 60) {
			one.X = 1;
			one.Y = hue / 60;
			one.Z = 0;
		} else if (hue <= 120) {
			one.Y = 1;
			one.X = 2 - hue / 60;
			one.Z = 0;
		} else if (hue <= 180) {
			one.Y = 1;
			one.Z = hue / 60 - 2;
			one.X = 0;
		} else if (hue <= 240) {
			one.Z = 1;
			one.Y = 4 - hue / 60;
			one.X = 0;
		} else if (hue <= 300) {
			one.Z = 1;
			one.X = hue / 60 - 4;
			one.Y = 0;
		} else {
			one.X = 1;
			one.Z = 6 - hue / 60;
			one.Y = 0;
		}
		return new Color(one);
	}
}

export class Explosion extends AnimatedSpriteA {
	visible_ = false;
	position_ = Vector2.Zero;
	scale_ = 1;
	rotation_ = 0;

	get Visible() {
		return this.visible_;
	}

	$ctor() {
		super.$ctor(Global.explosionTex);
		this.SetAnimation(new Rectangle(0, 0, 300, 300), 11, 0.05);
		return this;
	}

	Update$Explosion(dt) {
		if (this.visible_ && super.Update$AnimatedSpriteA(dt)) {
			this.visible_ = false;
		}
	}

	Draw$Explosion(spriteBatch) {
		if (this.visible_) {
			this.Draw$AnimatedSpriteA(spriteBatch, this.position_.c(), this.rotation_, this.scale_, Color.White, SpriteEffects.None);
		}
	}

	Explode() {
		if (!this.visible_) {
			this.visible_ = true;
			this.position_ = new Vector2(Global.RandomBetween(128, 1152), Global.RandomBetween(72, 648));
			this.rotation_ = Global.RandomBetween(0, Math.PI * 2);
			this.scale_ = Global.RandomBetween(0.5, 1);
			this.currentFrame = 0;
		}
	}
}

export class ExplosionManager {
	on_ = false;
	explosionTimer_ = 0;
	explosionCounter_ = 0;
	explosions_ = new Array(20).fill(null);

	$ctor() {
		for (let i = 0; i < this.explosions_.length; i++) {
			this.explosions_[i] = new Explosion().$ctor();
		}
		return this;
	}

	Update(dt) {
		let array;
		if (this.on_) {
			this.explosionTimer_ += dt;
			if (this.explosionTimer_ > Global.BPM / 4) {
				this.explosionCounter_++;
				this.explosionTimer_ -= Global.BPM / 4;
				if (this.explosionCounter_ < 4) {
					let num = 0;
					array = this.explosions_;
					for (const explosion of array) {
						if (!explosion.Visible) {
							explosion.Explode();
							num++;
							if (num > 6) {
								break;
							}
						}
					}
				} else if (this.explosionCounter_ == 8) {
					this.explosionCounter_ = 0;
					let num = 0;
					array = this.explosions_;
					for (const explosion of array) {
						if (!explosion.Visible) {
							explosion.Explode();
							num++;
							if (num > 6) {
								break;
							}
						}
					}
				}
			}
		}
		array = this.explosions_;
		for (const explosion of array) {
			explosion.Update$Explosion(dt);
		}
	}

	Draw(spriteBatch) {
		let array = this.explosions_;
		for (const explosion of array) {
			explosion.Draw$Explosion(spriteBatch);
		}
	}

	TurnOn() {
		this.on_ = true;
		this.explosionTimer_ = 0;
		this.explosionCounter_ = 0;
		let num = 0;
		let array = this.explosions_;
		for (const explosion of array) {
			if (!explosion.Visible) {
				explosion.Explode();
				num++;
				if (num > 6) {
					break;
				}
			}
		}
	}

	TurnOff() {
		this.on_ = false;
	}
}

export class Eyes {
	active = false;
	position = new Vector2();
	alpha = 0;
	alphaRate = 0;
	currFrame = 0;
	numFrames = 0;
	frameTimer = 0;
	frameTime = 0;

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.alpha += this.alphaRate * dt;
			if (this.alpha > 1) {
				this.alpha = 1;
				this.alphaRate = -this.alphaRate;
			}
			if (this.alpha < 0) {
				this.active = false;
			}
			this.frameTimer += dt;
			if (this.frameTimer > this.frameTime) {
				this.currFrame = (this.currFrame + 1) % this.numFrames;
				this.frameTimer = 0;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.searchingEyes, this.position, new Rectangle(281 * this.currFrame, 0, 281, 79), new Color(new Vector4(Color.White.ToVector3(), this.alpha)));
		}
	}

	TurnOn() {
		this.active = true;
		this.position = new Vector2(499.5, 320.5);
		this.alpha = 0;
		this.alphaRate = 0.6;
		this.frameTime = 0.075;
		this.frameTimer = 0;
		this.currFrame = 0;
		this.numFrames = 8;
	}

	TurnOff() {
		this.active = false;
	}
}

export class Fireworks {
	showActive = false;
	fireworkEffects = null;

	$ctor(_num) {
		this.fireworkEffects = new Array(_num).fill(null);
		for (let i = 0; i < _num; i++) {
			this.fireworkEffects[i] = new FireworkEffect().$ctor(1);
			this.fireworkEffects[i].Initialize();
		}
		return this;
	}

	Update(dt) {
		if (this.showActive) {
			for (let i = 0; i < this.fireworkEffects.length; i++) {
				if (this.fireworkEffects[i].Free) {
					this.fireworkEffects[i].AddParticles(new Vector2(Global.RandomBetween(0, 1280), Global.RandomBetween(0, 300)));
				}
			}
		}
		let array = this.fireworkEffects;
		for (const fireworkEffect of array) {
			if (!fireworkEffect.Free) {
				fireworkEffect.Update(dt);
			}
		}
	}

	Draw(spriteBatch) {
		let array = this.fireworkEffects;
		for (const fireworkEffect of array) {
			if (!fireworkEffect.Free) {
				fireworkEffect.Draw(spriteBatch);
			}
		}
	}

	SetOff(_position) {
		for (let i = 0; i < this.fireworkEffects.length; i++) {
			if (this.fireworkEffects[i].Free) {
				this.fireworkEffects[i].AddParticles(_position.c());
				break;
			}
		}
	}

	TurnOn() {
		this.showActive = true;
	}

	TurnOff() {
		this.showActive = false;
	}
}

export class FlashManager {
	flashAlpha = 0;
	flashRate = 0;
	currColor = new Color();
	strobeOn = false;
	strobeTimer = 0;
	strobeTime = 0;

	$ctor() {
		this.flashAlpha = 0;
		this.flashRate = 1.5;
		this.currColor = Color.White;
		return this;
	}

	Update(dt) {
		if (this.strobeOn) {
			this.strobeTimer += dt;
			if (this.strobeTimer < 0.05) {
				this.flashAlpha = 1;
			} else if (this.strobeTimer > this.strobeTime) {
				this.strobeTimer = 0;
			} else {
				this.flashAlpha = 0;
			}
		} else if (this.flashAlpha > 0) {
			this.flashAlpha -= this.flashRate * dt;
			if (this.flashAlpha < 0) {
				this.flashAlpha = 0;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.flashAlpha > 0) {
			spriteBatch.Draw(Global.pixel, new Rectangle(0, 0, 1280, 720), new Color(new Vector4(this.currColor.ToVector3(), this.flashAlpha)));
		}
	}

	Reset() {
		this.flashAlpha = 0;
		this.currColor = Color.White;
		this.strobeOn = false;
	}

	DoStrobe(strobeTime) {
		this.flashAlpha = 1;
		this.strobeTimer = 0;
		this.strobeTime = strobeTime;
		this.strobeOn = true;
	}

	DoFlash() {
		if (!this.strobeOn) {
			this.flashRate = 1.5;
			this.flashAlpha = 1;
			this.currColor = Color.White;
		}
	}

	DoFade(fadeTime) {
		if (!this.strobeOn) {
			this.flashRate = 1 / fadeTime;
			this.flashAlpha = 1;
			this.currColor = Color.White;
			this.strobeOn = false;
		}
	}
}

export class FluctuationManager {
	active_ = false;
	position_ = new Vector2();
	origin_ = new Vector2();
	color_ = new Color();
	scale_ = 0;
	scaleRate_ = 0;
	startScale_ = 0;
	endScale_ = 0;
	startScaleRate_ = 0;
	endScaleRate_ = 0;
	BPMTimer = 0;
	BPMTime = 0;

	$ctor() {
		this.active_ = false;
		return this;
	}

	Update(dt, catPosition) {
		if (!this.active_) {
			return;
		}
		this.position_ = catPosition.c();
		this.BPMTimer += dt;
		if (this.BPMTimer > this.BPMTime) {
			if (Color.eq(this.color_, Color.White)) {
				this.color_ = Color.Black;
			} else {
				this.color_ = Color.White;
			}
			this.BPMTimer -= this.BPMTime;
			this.scale_ = this.startScale_;
			this.scaleRate_ = (this.endScale_ - this.startScale_) / this.BPMTime;
		}
		this.scale_ += this.scaleRate_ * dt;
		this.startScale_ += this.startScaleRate_ * dt;
		this.endScale_ += this.endScaleRate_ * dt;
	}

	Draw(spriteBatch) {
		if (this.active_) {
			spriteBatch.Draw(Global.fluctuationShape, this.position_, null, this.color_, 0, this.origin_, this.scale_, SpriteEffects.None, 0);
		}
	}

	TurnOn() {
		this.Reset();
		this.active_ = true;
	}

	TurnOff() {
		this.active_ = false;
	}

	Reset() {
		this.position_ = new Vector2(640, 360);
		this.origin_ = new Vector2(250, 250);
		this.color_ = Color.White;
		this.startScale_ = 0;
		this.endScale_ = 0;
		this.startScaleRate_ = 0;
		this.endScaleRate_ = 2 * (1 - this.endScale_) / 11.352;
		this.BPMTimer = 0;
		this.BPMTime = Global.BPM / 2;
		this.scale_ = this.startScale_;
		this.scaleRate_ = (this.endScale_ - this.startScale_) / this.BPMTime;
		this.active_ = false;
	}
}

export class Foot {
	active = false;
	position = new Vector2(600, -169);
	velocity = new Vector2(0, 200);

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.position = Vector2.add(this.position, (Vector2.mul(this.velocity, dt)));
			if (this.position.Y > 0) {
				this.position.Y = 0;
				this.velocity = Vector2.neg(this.velocity);
			}
			if (this.position.Y < -302) {
				this.position.Y = -302;
				this.velocity = Vector2.neg(this.velocity);
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.backgroundSpritesTexture, this.position, new Rectangle(592, 1000, 442, 302), Color.White);
		}
	}

	Reset() {
		this.active = true;
		this.position = new Vector2(419, -302);
		this.velocity = new Vector2(0, 200);
	}

	TurnOff() {
		this.active = false;
	}
}

export class Game1 extends Game {
	renderTarget = null;
	splashScreen = true;
	splashScreenIndex = 0;
	splashScreenTimer = 0;
	splashScreenTime = 1;
	gameState = GameState.OPENING;
	openingMenu = null;
	pauseMenu = null;
	trialMenu = null;
	mainMenu = null;
	optionsMenu = null;
	creditsMenu = null;
	stageSelectMenu = null;
	catSelectMenu = null;
	leaderboardsMenu = null;
	graphics = null;
	spriteBatch = null;
	currInput = new InputState().$ctor();
	helicopter = null;
	background = null;
	tunnel = null;
	bSpriteManager = null;
	lights = new Array(6).fill(null);
	lasers = new Array(5).fill(null);
	spreadLaser = null;
	shootingStars = new Array(20).fill(null);
	lyricEffect = null;
	fireworks = null;
	heart = null;
	hand = null;
	eyes = null;
	rainbow = null;
	flashManager = null;
	shineManager = null;
	fluctuationManager = null;
	butterflyEffect = null;
	karaokeLyrics = null;
	equalizer = null;
	meatToMouth = null;
	explosionManager = null;
	dancerManager = null;
	heartsManager = null;
	songManager = null;
	scoreSystem = null;
	currEvent = 0;
	eventTimes = new Array(100).fill(0);
	justStarted = false;
	frameTime = 0;
	fps = 0;
	total = 0;
	starShowerActive = false;
	starCount = 0;
	starsInitiated = 0;
	dx = 100;
	dy = 300;
	_heartPositions = [new Vector2(150, 45), new Vector2(180, 13), new Vector2(225, 0), new Vector2(270, 25), new Vector2(300, 90), new Vector2(275, 160), new Vector2(225, 220), new Vector2(190, 260), new Vector2(150, 300), new Vector2(120, 13), new Vector2(75, 0), new Vector2(30, 25), new Vector2(0, 90), new Vector2(25, 160), new Vector2(75, 220), new Vector2(110, 260)];
	_starPositions = [new Vector2(150, 0), new Vector2(167.5, 57.5), new Vector2(185, 115), new Vector2(242.5, 115), new Vector2(300, 115), new Vector2(252.5, 150), new Vector2(205, 185), new Vector2(222.5, 242.5), new Vector2(240, 300), new Vector2(195, 265), new Vector2(150, 230), new Vector2(105, 265), new Vector2(60, 300), new Vector2(77.5, 242.5), new Vector2(95, 185), new Vector2(47.5, 150), new Vector2(0, 115), new Vector2(57.5, 115), new Vector2(115, 115), new Vector2(132.5, 57.5)];

	$ctor() {
		Global.DeviceManager = new StorageDeviceManager().$ctor1(this);
		this.Components.Add(Global.DeviceManager);
		let item = new GamerServicesComponent(this);
		this.Components.Add(item);
		Global.DeviceManager.DeviceSelectorCanceled = combine(Global.DeviceManager.DeviceSelectorCanceled, this.DeviceSelectorCanceled.bind(this));
		Global.DeviceManager.DeviceDisconnected = combine(Global.DeviceManager.DeviceDisconnected, this.DeviceDisconnected.bind(this));
		Global.DeviceManager.PromptForDevice();
		this.Exiting = combine(this.Exiting, this.OnExit.bind(this));
		this.graphics = new GraphicsDeviceManager(this);
		this.Content.RootDirectory = "Content";
		this.graphics.PreferredBackBufferWidth = 1280;
		this.graphics.PreferredBackBufferHeight = 720;
		this.graphics.IsFullScreen = false;
		this.graphics.SynchronizeWithVerticalRetrace = false;
		this.IsFixedTimeStep = false;
		this.graphics.ApplyChanges();
		return this;
	}

	DeviceDisconnected(sender, e) {
		e.EventResponse = StorageDeviceSelectorEventResponse.Prompt;
	}

	DeviceSelectorCanceled(sender, e) {
		e.EventResponse = StorageDeviceSelectorEventResponse.Prompt;
	}

	Initialize() {
		MediaPlayer.IsVisualizationEnabled = true;
		this.renderTarget = new RenderTarget2D(this.GraphicsDevice, 1280, 720, false, SurfaceFormat.Color, DepthFormat.None);
		Global.audioEngine = new AudioEngine("Content/Music//newXactProject.xgs");
		Global.waveBank = new WaveBank(Global.audioEngine, "Content/Music//Wave Bank.xwb");
		Global.soundBank = new SoundBank(Global.audioEngine, "Content/Music//Sound Bank.xsb");
		Global.itemSelectedEffect = new ItemSelectedEffect().$ctor();
		super.Initialize();
	}

	LoadContent() {
		this.spriteBatch = new SpriteBatch(this.GraphicsDevice);
		this.LoadAssets();
		this.LoadMenus();
		this.LoadBackground();
		this.LoadHelicopter();
		this.LoadForeground();
		this.LoadEventInfo(0);
		MediaPlayer.Play(this.songManager.CurrentSong);
		MediaPlayer.IsRepeating = true;
		MediaPlayer.Volume = 1;
		super.LoadContent();
	}

	UnloadContent() {
	}

	OnExit(o, e) {
		this.scoreSystem.SaveInfo();
	}

	Update(gameTime) {
		let num = gameTime.ElapsedGameTime.TotalSeconds;
		let elapsedMilliseconds = MediaPlayer.PlayPosition.TotalMilliseconds;
		Global.IsTrialMode = Guide.IsTrialMode;
		this.currInput.Update();
		if (this.currInput.IsButtonUp(Buttons.A)) {
			this.justStarted = false;
		}
		Global.mountainVelocity = this.background.GetVelocity();
		switch (this.gameState) {
		case GameState.OPENING:
			{
				if (this.splashScreen) {
					this.splashScreenTimer += num;
					if (this.splashScreenTimer > this.splashScreenTime) {
						if (this.splashScreenIndex == 1) {
							this.splashScreen = false;
						} else {
							this.splashScreenIndex = 1;
						}
						this.splashScreenTimer = 0;
					}
					break;
				}
				this.openingMenu.Update$OpeningMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
				this.mainMenu.UpdateBackground(num);
				for (let playerIndex = PlayerIndex.One; playerIndex <= PlayerIndex.Four; playerIndex++) {
					if (GamePad.GetState(playerIndex).IsButtonDown(Buttons.Start)) {
						Global.PlayCatSound();
						Global.playerIndex = playerIndex;
						this.scoreSystem.LoadInfo();
						this.gameState = GameState.MAIN_MENU;
						break;
					}
				}
				if (this.currInput.IsButtonDown(Buttons.Start)) {
					Global.PlayCatSound();
					if (!(Global.playerIndex != null)) {
						Global.playerIndex = PlayerIndex.One;
					}
					this.scoreSystem.LoadInfo();
					this.gameState = GameState.MAIN_MENU;
				}
				break;
			}
		case GameState.MAIN_MENU:
			this.mainMenu.Update$MainMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			switch (this.gameState) {
			case GameState.OPTIONS:
				this.optionsMenu.SetLastGameState(GameState.MAIN_MENU);
				break;
			case GameState.STAGE_SELECT:
				this.stageSelectMenu.SetLastGameState(GameState.MAIN_MENU);
				break;
			case GameState.LEADERBOARDS:
				this.leaderboardsMenu.SetLastGameState(GameState.MAIN_MENU);
				break;
			}
			break;
		case GameState.STAGE_SELECT:
			this.stageSelectMenu.Update$StageSelectMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			switch (this.gameState) {
			case GameState.CAT_SELECT:
				this.songManager.LoadNewSong(this.stageSelectMenu.getCurrentLevel());
				this.LoadEventInfo(this.stageSelectMenu.getCurrentLevel());
				this.background.LoadNewBackground(this.stageSelectMenu.getCurrentLevel());
				this.bSpriteManager.LoadNewBackground(this.stageSelectMenu.getCurrentLevel());
				this.ResetGame(this.stageSelectMenu.getCurrentLevel() == 3);
				MediaPlayer.Play(this.songManager.CurrentSong);
				this.catSelectMenu.SetLastGameState(GameState.STAGE_SELECT);
				break;
			case GameState.PLAY:
				this.songManager.LoadNewSong(this.stageSelectMenu.getCurrentLevel());
				this.LoadEventInfo(this.stageSelectMenu.getCurrentLevel());
				this.background.LoadNewBackground(this.stageSelectMenu.getCurrentLevel());
				this.bSpriteManager.LoadNewBackground(this.stageSelectMenu.getCurrentLevel());
				this.ResetGame(this.stageSelectMenu.getCurrentLevel() == 3);
				if (this.stageSelectMenu.getCurrentLevel() == 4) {
					Camera.SetEffect(-1);
				}
				MediaPlayer.Play(this.songManager.CurrentSong);
				this.justStarted = true;
				Global.ResetVibration();
				break;
			}
			break;
		case GameState.CAT_SELECT:
			this.catSelectMenu.Update$CatSelectMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }), this.stageSelectMenu.getCurrentLevel(), this.scoreSystem);
			switch (this.gameState) {
			case GameState.PLAY:
				this.helicopter.ChangeAnimation(this.catSelectMenu.getCurrentCat());
				Global.SetVibrationResume();
				MediaPlayer.Resume();
				break;
			case GameState.STAGE_SELECT:
				Global.ResetVibration();
				MediaPlayer.Stop();
				this.songManager.LoadNewSong(-1);
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			if (this.catSelectMenu.LastGameState != GameState.PAUSE) {
				this.UpdateChoreography(num, elapsedMilliseconds, this.stageSelectMenu.getCurrentLevel());
				this.UpdateBackground(num);
				this.UpdateForeground(num);
			}
			break;
		case GameState.PLAY:
			this.UpdateChoreography(num, elapsedMilliseconds, this.stageSelectMenu.getCurrentLevel());
			this.UpdateBackground(num);
			this.UpdateHelicopter(num);
			this.UpdateForeground(num);
			if (this.currInput.IsButtonPressed(Buttons.Start)) {
				MediaPlayer.Pause();
				Global.SetVibrationPause();
				this.gameState = GameState.PAUSE;
			}
			break;
		case GameState.PAUSE:
			this.pauseMenu.Update$PauseMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			switch (this.gameState) {
			case GameState.PLAY:
				Global.SetVibrationResume();
				MediaPlayer.Resume();
				break;
			case GameState.OPTIONS:
				this.optionsMenu.SetLastGameState(GameState.PAUSE);
				break;
			case GameState.MAIN_MENU:
				Global.ResetVibration();
				MediaPlayer.Stop();
				this.songManager.LoadNewSong(-1);
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			case GameState.STAGE_SELECT:
				this.stageSelectMenu.SetLastGameState(GameState.PAUSE);
				break;
			case GameState.CAT_SELECT:
				this.catSelectMenu.SetLastGameState(GameState.PAUSE);
				break;
			case GameState.LEADERBOARDS:
				this.leaderboardsMenu.SetLastGameState(GameState.PAUSE);
				break;
			}
			break;
		case GameState.TRIAL_PAUSE:
			this.trialMenu.Update$TrialMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			if (this.gameState == GameState.MAIN_MENU) {
				Global.ResetVibration();
				MediaPlayer.Stop();
				this.songManager.LoadNewSong(-1);
				MediaPlayer.Play(this.songManager.CurrentSong);
			}
			break;
		case GameState.OPTIONS:
			this.optionsMenu.Update$OptionsMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			break;
		case GameState.LEADERBOARDS:
			this.leaderboardsMenu.Update$LeaderboardsMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			break;
		case GameState.CREDITS:
			this.creditsMenu.Update$CreditsMenu(num, this.currInput, new Ref(() => this.gameState, v => { this.gameState = v; }));
			break;
		case GameState.EXIT:
			this.Exit();
			break;
		}
		if (Global.IsTrialMode && this.scoreSystem.CurrScore > 30000 && !this.helicopter.IsDead()) {
			this.scoreSystem.CurrScore = 30000;
			this.helicopter.Kill();
			this.tunnel.velocity = 0;
			this.scoreSystem.End(this.stageSelectMenu.getCurrentLevel(), this.catSelectMenu.getCurrentCat());
			MediaPlayer.Pause();
			Global.SetVibrationPause();
			this.gameState = GameState.TRIAL_PAUSE;
			this.trialMenu.ResetStartTimer();
		}
		this.currInput.EndUpdate();
		Global.audioEngine.Update();
		Global.UpdateVibration(num);
		super.Update(gameTime);
	}

	Draw(gameTime) {
		let num = gameTime.ElapsedGameTime.TotalSeconds;
		this.total += num;
		if (this.total >= 1) {
			this.frameTime = this.fps;
			this.fps = 0;
			this.total = 0;
		}
		this.fps += 1;
		if (this.gameState == GameState.CAT_SELECT || this.gameState == GameState.PLAY || this.gameState == GameState.PAUSE) {
			this.GraphicsDevice.SetRenderTarget(this.renderTarget);
			this.spriteBatch.Begin(SpriteSortMode.Immediate, BlendState.NonPremultiplied);
			this.DrawStage(num, gameTime);
			this.spriteBatch.End();
			Camera.Draw(this.spriteBatch, this.renderTarget, this.graphics, this.GraphicsDevice);
		}
		this.spriteBatch.Begin(SpriteSortMode.Immediate, BlendState.NonPremultiplied);
		this.DrawMenu();
		this.spriteBatch.End();
	}

	LoadAssets() {
		Global.spriteFont = this.Content.Load("font");
		Global.menuFont = this.Content.Load("Fonts//MenuFont");
		Global.setPixel(this.GraphicsDevice);
		Global.tunnelStar = this.Content.Load("Graphics//Tunnel//star");
		Global.scoreTexture = this.Content.Load("Graphics//Score//score");
		Global.highScoreTexture = this.Content.Load("Graphics//Score//high");
		Global.numbersTexture = this.Content.Load("Graphics//Score//numbers");
		Global.creditsTex = this.Content.Load("Graphics//Menu//Credits//credits_bgMenu");
		Global.splashTex = this.Content.Load("Graphics//Menu//Splash//splash_bgMenu");
		Global.selectCatTex = this.Content.Load("Graphics//Menu//KittenSelect//selectCat_bgMenu");
		Global.selectStageTex = this.Content.Load("Graphics//Menu//StageSelect//selectStage_bgMenu");
		Global.pauseTex = this.Content.Load("Graphics//Menu//Pause//pause_bgMenu");
		Global.optionsTex = this.Content.Load("Graphics//Menu//Options//options_bgMenu");
		Global.leaderboardTex = this.Content.Load("Graphics//Menu//Leaderboards//leaderboards_bgMenu");
		Global.trialTex = this.Content.Load("Graphics//Menu//Trial//trial_bgMenu");
		Global.mainTex = this.Content.Load("Graphics//Menu//Main//main_bgMenu");
		Global.mainCatTex = this.Content.Load("Graphics//Menu//Main//main_cat");
		Global.mainCircleTex = this.Content.Load("Graphics//Menu//Main//main_circle");
		Global.mainStarTex = this.Content.Load("Graphics//Menu//Main//main_star");
		Global.mainTitleTex = this.Content.Load("Graphics//Menu//Main//main_title");
		Global.mainPressStartTex = this.Content.Load("Graphics//Menu//Main//main_pressStart");
		Global.bigStar = this.Content.Load("Graphics//StarEffect//bigstar");
		Global.stars = [this.Content.Load("Graphics//StarEffect//star1"), this.Content.Load("Graphics//StarEffect//star2"), this.Content.Load("Graphics//StarEffect//star3"), this.Content.Load("Graphics//StarEffect//star4"), this.Content.Load("Graphics//StarEffect//star5"), this.Content.Load("Graphics//StarEffect//star6"), this.Content.Load("Graphics//StarEffect//star7")];
		Global.heartsTex = this.Content.Load("Graphics//Effects//hearts");
		Global.butterflyParticles = this.Content.Load("Graphics//Effects//Butterflies");
		Global.equalizerBar = this.Content.Load("Graphics//Effects//EqualizerBar");
		Global.mouth = this.Content.Load("Graphics//Effects//mouth");
		Global.meatsToMouth = this.Content.Load("Graphics//Effects//meatsToMouth");
		Global.pelvicTex = this.Content.Load("Graphics//Effects//danceFull");
		Global.explosionTex = this.Content.Load("Graphics//Effects//explosion");
		Global.searchingEyes = this.Content.Load("Graphics//Effects//SearchingEyes");
		Global.rainbow2 = this.Content.Load("Graphics//BackgroundSprites//rainbow3");
		Global.rainbow3 = this.Content.Load("Graphics//BackgroundSprites//hugeRainbow");
		Global.shineShapes = new Array(3).fill(null);
		Global.shineShapes[0] = this.Content.Load("Graphics//Effects//lightShape1");
		Global.shineShapes[1] = this.Content.Load("Graphics//Effects//lightShape2");
		Global.shineShapes[2] = this.Content.Load("Graphics//Effects//lightShape3");
		Global.fluctuationShape = this.Content.Load("Graphics//Effects//fluctuationShape");
		Global.feelWantTouch = this.Content.Load("Graphics//Effects//FeelWantTouch");
		Global.lightEffect = this.Content.Load("Graphics//light2");
		Global.hugestar = this.Content.Load("Graphics//Symbols//hugestar");
		Global.hugeHeart = this.Content.Load("Graphics//Symbols//hugeheart");
		Global.hand = this.Content.Load("Graphics//hand");
		Global.reachingHand = this.Content.Load("Graphics//Effects//reachingHand");
		Global.rainbow = this.Content.Load("Graphics//rainbow2");
		Global.hugeAtom = this.Content.Load("Graphics//Symbols//hugeAtom");
		Global.hugeButterfly = this.Content.Load("Graphics//Symbols//hugeButterfly");
		Global.hugeCat = this.Content.Load("Graphics//Symbols//hugeCat");
		Global.hugeCrown = this.Content.Load("Graphics//Symbols//hugeCrown");
		Global.hugeMoon = this.Content.Load("Graphics//Symbols//hugeMoon");
		Global.hugeRabbit = this.Content.Load("Graphics//Symbols//hugeRabit");
		Global.cats = this.Content.Load("Graphics//cats");
		Global.AButtonTexture = this.Content.Load("Graphics//xboxControllerButtonA");
		Global.YButtonTexture = this.Content.Load("Graphics//xboxControllerButtonY");
		for (let i = 0; i < Camera.effects.length; i++) {
			Camera.effects[i] = this.Content.Load("Effects//effect" + i);
		}
		this.scoreSystem = new ScoreSystem().$ctor();
		this.songManager = new SongManager().$ctor(this);
	}

	LoadMenus() {
		this.openingMenu = new OpeningMenu().$ctor();
		this.pauseMenu = new PauseMenu().$ctor();
		this.trialMenu = new TrialMenu().$ctor();
		this.mainMenu = new MainMenu().$ctor();
		this.optionsMenu = new OptionsMenu().$ctor();
		this.creditsMenu = new CreditsMenu().$ctor();
		this.stageSelectMenu = new StageSelectMenu().$ctor();
		this.catSelectMenu = new CatSelectMenu().$ctor();
		this.leaderboardsMenu = new LeaderboardsMenu().$ctor();
	}

	LoadBackground() {
		this.background = new Background().$ctor(this);
		this.tunnel = new Tunnel().$ctor(40, 3);
		this.bSpriteManager = new BSpriteManager().$ctor(this);
	}

	LoadHelicopter() {
		this.helicopter = new Helicopter().$ctor();
	}

	LoadForeground() {
		this.heart = new Heart().$ctor();
		this.rainbow = new Rainbow().$ctor();
		this.eyes = new Eyes().$ctor();
		this.hand = new Hand().$ctor();
		this.fireworks = new Fireworks().$ctor(8);
		for (let i = 0; i < this.shootingStars.length; i++) {
			this.shootingStars[i] = new ParticleEmitter().$ctor(new Vector2(i * 60, -i * 20), new Vector2(100, 300), 2);
		}
		for (let i = 0; i < this.lights.length; i++) {
			this.lights[i] = new Light().$ctor(new Vector2(i * 140, 0), Vector2.Zero);
		}
		for (let i = 0; i < this.lasers.length; i++) {
			this.lasers[i] = new Laser().$ctor(Vector2.Zero, Color.LimeGreen);
		}
		this.spreadLaser = new SpreadLaser().$ctor();
		this.lyricEffect = new LyricEffect().$ctor();
		this.flashManager = new FlashManager().$ctor();
		this.shineManager = new ShineEffectManager().$ctor();
		this.fluctuationManager = new FluctuationManager().$ctor();
		this.butterflyEffect = new ButterflyEffect().$ctor();
		this.karaokeLyrics = new KaraokeLyrics().$ctor();
		this.equalizer = new Equalizer().$ctor();
		this.meatToMouth = new MeatToMouth().$ctor();
		this.explosionManager = new ExplosionManager().$ctor();
		this.dancerManager = new DancerManager().$ctor();
		this.heartsManager = new HeartsManager().$ctor();
	}

	LoadEventInfo(currentLevel) {
		switch (currentLevel) {
		case 0:
			this.LoadEventInfoSeaOfLove();
			break;
		case 1:
			this.LoadEventInfoLikeARainbow();
			break;
		case 2:
			this.LoadEventInfoYoureShining();
			break;
		case 3:
			this.LoadEventInfoTasteOfHeaven();
			break;
		case 4:
			this.LoadEventInfoIntergalacticalHigh();
			break;
		}
	}

	LoadEventInfoSeaOfLove() {
		this.eventTimes[0] = 0;
		this.eventTimes[1] = 1594.5;
		this.eventTimes[2] = 6900;
		this.eventTimes[3] = 12100;
		this.eventTimes[4] = 12300;
		this.eventTimes[5] = 17800;
		this.eventTimes[6] = 23000;
		this.eventTimes[7] = 25500;
		this.eventTimes[8] = 28000;
		this.eventTimes[9] = 28500;
		this.eventTimes[10] = 31000;
		this.eventTimes[11] = 32800;
		this.eventTimes[12] = 34200;
		this.eventTimes[13] = 45300;
		this.eventTimes[14] = 56000;
		this.eventTimes[15] = 57000;
		this.eventTimes[16] = 59000;
		this.eventTimes[17] = 70000;
		this.eventTimes[18] = 74500;
		this.eventTimes[19] = 79000;
		this.eventTimes[20] = 80500;
		this.eventTimes[21] = 102000;
		this.eventTimes[22] = 102680;
		this.eventTimes[23] = 124500;
		this.eventTimes[24] = 129700;
		this.eventTimes[25] = 135200;
		this.eventTimes[26] = 140700;
		this.eventTimes[27] = 146200;
		this.eventTimes[28] = 151200;
		this.eventTimes[29] = 157100;
		this.eventTimes[30] = 157000;
		this.eventTimes[31] = 159500;
		this.eventTimes[32] = 162000;
		this.eventTimes[33] = 162600;
		this.eventTimes[34] = 165500;
		this.eventTimes[35] = 167400;
		this.eventTimes[36] = 168000;
		this.eventTimes[37] = 180500;
		this.eventTimes[38] = 189500;
		this.eventTimes[39] = 192500;
		this.eventTimes[40] = 235000;
		this.eventTimes[41] = 235500;
	}

	LoadEventInfoLikeARainbow() {
		this.eventTimes[0] = 0;
		this.eventTimes[1] = 726;
		this.eventTimes[2] = 766;
		this.eventTimes[3] = 6192;
		this.eventTimes[4] = 11650;
		this.eventTimes[5] = 17148;
		this.eventTimes[6] = 22742;
		this.eventTimes[7] = 44662;
		this.eventTimes[8] = 58873;
		this.eventTimes[9] = 66526;
		this.eventTimes[10] = 66598;
		this.eventTimes[11] = 69111;
		this.eventTimes[12] = 75168;
		this.eventTimes[13] = 81073;
		this.eventTimes[14] = 85837;
		this.eventTimes[15] = 88510;
		this.eventTimes[16] = 93960;
		this.eventTimes[17] = 99418;
		this.eventTimes[18] = 99594;
		this.eventTimes[19] = 104916;
		this.eventTimes[20] = 105004;
		this.eventTimes[21] = 107502;
		this.eventTimes[22] = 107645;
		this.eventTimes[23] = 109085;
		this.eventTimes[24] = 110542;
		this.eventTimes[25] = 113015;
		this.eventTimes[26] = 118865;
		this.eventTimes[27] = 124809;
		this.eventTimes[28] = 129685;
		this.eventTimes[29] = 131065;
		this.eventTimes[30] = 132510;
		this.eventTimes[31] = 150065;
		this.eventTimes[32] = 154358;
		this.eventTimes[33] = 165354;
		this.eventTimes[34] = 170764;
		this.eventTimes[35] = 173517;
		this.eventTimes[36] = 176318;
		this.eventTimes[37] = 198206;
		this.eventTimes[38] = 200760;
		this.eventTimes[39] = 206729;
		this.eventTimes[40] = 209234;
		this.eventTimes[41] = 213323;
		this.eventTimes[42] = 214748;
		this.eventTimes[43] = 217445;
		this.eventTimes[44] = 218802;
		this.eventTimes[45] = 220190;
		this.eventTimes[46] = 242142;
		this.eventTimes[47] = 244640;
		this.eventTimes[48] = 250609;
		this.eventTimes[49] = 257098;
		this.eventTimes[50] = 259905;
		this.eventTimes[51] = 261334;
		this.eventTimes[52] = 264015;
	}

	LoadEventInfoYoureShining() {
		this.eventTimes[0] = 0;
		this.eventTimes[1] = 2900;
		this.eventTimes[2] = 5743;
		this.eventTimes[3] = 8566;
		this.eventTimes[4] = 11019;
		this.eventTimes[5] = 11370;
		this.eventTimes[6] = 16676;
		this.eventTimes[7] = 22152;
		this.eventTimes[8] = 27918;
		this.eventTimes[9] = 33540;
		this.eventTimes[10] = 34429;
		this.eventTimes[11] = 35887;
		this.eventTimes[12] = 37522;
		this.eventTimes[13] = 39156;
		this.eventTimes[14] = 41525;
		this.eventTimes[15] = 45235;
		this.eventTimes[16] = 45637;
		this.eventTimes[17] = 47085;
		this.eventTimes[18] = 48751;
		this.eventTimes[19] = 52970;
		this.eventTimes[20] = 56587;
		this.eventTimes[21] = 68200;
		this.eventTimes[22] = 69694;
		this.eventTimes[23] = 71092;
		this.eventTimes[24] = 72528;
		this.eventTimes[25] = 73925;
		this.eventTimes[26] = 75323;
		this.eventTimes[27] = 76683;
		this.eventTimes[28] = 78118;
		this.eventTimes[29] = 79549;
		this.eventTimes[30] = 80917;
		this.eventTimes[31] = 82664;
		this.eventTimes[32] = 86532;
		this.eventTimes[33] = 90873;
		this.eventTimes[34] = 92248;
		this.eventTimes[35] = 93951;
		this.eventTimes[36] = 97912;
		this.eventTimes[37] = 101803;
		this.eventTimes[38] = 101850;
		this.eventTimes[39] = 107578;
		this.eventTimes[40] = 110402;
		this.eventTimes[41] = 113047;
		this.eventTimes[42] = 113225;
		this.eventTimes[43] = 113462;
		this.eventTimes[44] = 114889;
		this.eventTimes[45] = 116049;
		this.eventTimes[46] = 116300;
		this.eventTimes[47] = 117712;
		this.eventTimes[48] = 118873;
		this.eventTimes[49] = 119139;
		this.eventTimes[50] = 120529;
		this.eventTimes[51] = 121692;
		this.eventTimes[52] = 121940;
		this.eventTimes[53] = 122595;
		this.eventTimes[54] = 124345;
		this.eventTimes[55] = 146931;
		this.eventTimes[56] = 147331;
		this.eventTimes[57] = 148772;
		this.eventTimes[58] = 149775;
		this.eventTimes[59] = 150468;
		this.eventTimes[60] = 152571;
		this.eventTimes[61] = 154514;
		this.eventTimes[62] = 155409;
		this.eventTimes[63] = 158226;
		this.eventTimes[64] = 158582;
		this.eventTimes[65] = 159980;
		this.eventTimes[66] = 161042;
		this.eventTimes[67] = 161690;
		this.eventTimes[68] = 163851;
		this.eventTimes[69] = 165816;
		this.eventTimes[70] = 166697;
		this.eventTimes[71] = 169520;
		this.eventTimes[72] = 170008;
		this.eventTimes[73] = 171398;
		this.eventTimes[74] = 172810;
		this.eventTimes[75] = 174222;
		this.eventTimes[76] = 175029;
		this.eventTimes[77] = 175633;
		this.eventTimes[78] = 177038;
		this.eventTimes[79] = 178457;
		this.eventTimes[80] = 179528;
		this.eventTimes[81] = 179876;
		this.eventTimes[82] = 180808;
		this.eventTimes[83] = 192619;
		this.eventTimes[84] = 194002;
		this.eventTimes[85] = 195428;
		this.eventTimes[86] = 196825;
		this.eventTimes[87] = 198223;
		this.eventTimes[88] = 199620;
		this.eventTimes[89] = 201032;
		this.eventTimes[90] = 202473;
		this.eventTimes[91] = 203972;
		this.eventTimes[92] = 205325;
		this.eventTimes[93] = 206999;
		this.eventTimes[94] = 210842;
		this.eventTimes[95] = 215150;
		this.eventTimes[96] = 216518;
		this.eventTimes[97] = 218352;
		this.eventTimes[98] = 222267;
		this.eventTimes[99] = 225993;
	}

	LoadEventInfoTasteOfHeaven() {
		this.eventTimes[0] = 0;
		this.eventTimes[1] = 7999;
		this.eventTimes[2] = 8648;
		this.eventTimes[3] = 9332;
		this.eventTimes[4] = 10712;
		this.eventTimes[5] = 21330;
		this.eventTimes[6] = 32008;
		this.eventTimes[7] = 37340;
		this.eventTimes[8] = 39983;
		this.eventTimes[9] = 41352;
		this.eventTimes[10] = 42661;
		this.eventTimes[11] = 63992;
		this.eventTimes[12] = 83955;
		this.eventTimes[13] = 85347;
		this.eventTimes[14] = 90644;
		this.eventTimes[15] = 112011;
		this.eventTimes[16] = 133342;
		this.eventTimes[17] = 143960;
		this.eventTimes[18] = 154661;
		this.eventTimes[19] = 157339;
		this.eventTimes[20] = 159993;
		this.eventTimes[21] = 160678;
		this.eventTimes[22] = 161327;
		this.eventTimes[23] = 165362;
		this.eventTimes[24] = 207988;
		this.eventTimes[25] = 210000;
	}

	LoadEventInfoIntergalacticalHigh() {
		this.eventTimes[0] = 0.528;
		this.eventTimes[1] = 5561;
		this.eventTimes[2] = 11411;
		this.eventTimes[3] = 20776;
		this.eventTimes[4] = 22015;
		this.eventTimes[5] = 44290;
		this.eventTimes[6] = 66094;
		this.eventTimes[7] = 75795;
		this.eventTimes[8] = 77111;
		this.eventTimes[9] = 99155;
		this.eventTimes[10] = 110143;
		this.eventTimes[11] = 121190;
		this.eventTimes[12] = 143205;
		this.eventTimes[13] = 154184;
		this.eventTimes[14] = 176247;
		this.eventTimes[15] = 198234;
		this.eventTimes[16] = 220383;
		this.eventTimes[17] = 231247;
		this.eventTimes[18] = 232553;
	}

	UpdateBackground(dt) {
		this.background.Update(dt);
		this.bSpriteManager.Update(dt);
		this.tunnel.Update(dt, this.helicopter, this.scoreSystem, this.stageSelectMenu.getCurrentLevel(), this.catSelectMenu.getCurrentCat());
	}

	UpdateHelicopter(dt) {
		if (!this.justStarted) {
			this.helicopter.HandleInput(this.currInput, this.tunnel, this.scoreSystem, dt);
		}
		this.helicopter.Update$Helicopter(dt, this.tunnel, this.scoreSystem);
	}

	UpdateForeground(dt) {
		this.fireworks.Update(dt);
		let array = this.shootingStars;
		for (const particleEmitter of array) {
			particleEmitter.Update(dt);
		}
		this.UpdateStarShower();
		let array2 = this.lights;
		for (const light of array2) {
			light.Update(dt);
		}
		let array3 = this.lasers;
		for (const laser of array3) {
			laser.Update(dt);
		}
		this.spreadLaser.Update(dt);
		this.lyricEffect.Update(dt);
		this.heart.Update(dt);
		this.rainbow.Update(dt);
		this.eyes.Update(dt);
		this.hand.Update(dt);
		this.flashManager.Update(dt);
		this.shineManager.Update(dt, this.helicopter.position.c());
		this.fluctuationManager.Update(dt, this.helicopter.position.c());
		this.butterflyEffect.Update(dt, this.helicopter.position.c());
		this.equalizer.Update(dt);
		this.meatToMouth.Update(dt);
		this.explosionManager.Update(dt);
		this.dancerManager.Update(dt);
		this.heartsManager.Update(dt);
		this.scoreSystem.Update(dt);
	}

	UpdateStarShower() {
		if (!this.starShowerActive) {
			return;
		}
		if (this.starsInitiated == 13) {
			this.dy = 150;
		}
		if (this.starsInitiated == 43) {
			this.dy = 75;
		}
		if (this.shootingStars[this.starCount].currPosition.Y > 800) {
			if (this.shootingStars[(this.starCount + 19) % 20].currPosition.X + this.dx < 130 || this.shootingStars[(this.starCount + 19) % 20].currPosition.X + this.dx > 1150) {
				this.dx = -this.dx;
			}
			this.shootingStars[this.starCount].currPosition.X = this.shootingStars[(this.starCount + 19) % 20].currPosition.X + this.dx;
			this.shootingStars[this.starCount].currPosition.Y = this.shootingStars[(this.starCount + 19) % 20].currPosition.Y - Global.BPM * 2 * this.dy;
			this.starCount = (this.starCount + 1) % 20;
			this.starsInitiated++;
		}
	}

	DrawStage(elapsed, gameTime) {
		if (this.gameState == GameState.PLAY || this.gameState == GameState.PAUSE || this.gameState == GameState.TRIAL_PAUSE) {
			this.DrawGame(elapsed, gameTime);
		}
		if (this.gameState == GameState.CAT_SELECT) {
			this.DrawBackground(gameTime);
			this.DrawForeground();
		}
	}

	DrawMenu() {
		switch (this.gameState) {
		case GameState.OPENING:
			if (this.splashScreen) {
				if (this.splashScreenIndex == 0) {
					this.spriteBatch.Draw(Global.splashTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
				} else {
					this.spriteBatch.Draw(Global.splashTex, Vector2.Zero, new Rectangle(0, 720, 1280, 720), Color.White);
				}
			} else {
				this.mainMenu.DrawBackground(this.spriteBatch);
				this.openingMenu.Draw$OpeningMenu(this.spriteBatch);
			}
			break;
		case GameState.MAIN_MENU:
			this.mainMenu.Draw$MainMenu(this.spriteBatch);
			break;
		case GameState.STAGE_SELECT:
			this.stageSelectMenu.Draw$StageSelectMenu(this.spriteBatch);
			break;
		case GameState.CAT_SELECT:
			this.catSelectMenu.Draw$CatSelectMenu(this.spriteBatch, this.stageSelectMenu.getCurrentLevel(), this.scoreSystem);
			break;
		case GameState.PLAY:
			if (!this.tunnel.IsOn() && !this.helicopter.IsDead()) {
				this.DisplayInstructions();
			}
			break;
		case GameState.PAUSE:
			this.pauseMenu.Draw$PauseMenu(this.spriteBatch);
			break;
		case GameState.TRIAL_PAUSE:
			this.trialMenu.Draw$TrialMenu(this.spriteBatch);
			break;
		case GameState.OPTIONS:
			this.optionsMenu.Draw$OptionsMenu(this.spriteBatch);
			break;
		case GameState.LEADERBOARDS:
			this.leaderboardsMenu.Draw$LeaderboardsMenu(this.spriteBatch, this.scoreSystem);
			break;
		case GameState.CREDITS:
			this.creditsMenu.Draw$CreditsMenu(this.spriteBatch);
			break;
		case GameState.EXIT:
			break;
		}
	}

	DrawGame(elapsed, gameTime) {
		this.DrawBackground(gameTime);
		this.DrawHelicopter();
		this.DrawForeground();
		this.scoreSystem.Draw(this.spriteBatch);
	}

	DrawBackground(gameTime) {
		this.background.DrawBackBack(this.spriteBatch);
		this.bSpriteManager.DrawBack(this.spriteBatch);
		this.background.DrawMiddleBack(this.spriteBatch);
		this.bSpriteManager.DrawMiddleBack(this.spriteBatch);
		this.background.DrawBack(this.spriteBatch);
		this.bSpriteManager.DrawMiddle(this.spriteBatch);
		this.background.DrawMiddle(this.spriteBatch);
		this.bSpriteManager.DrawFore(this.spriteBatch);
		this.tunnel.Draw(this.spriteBatch);
	}

	DrawHelicopter() {
		this.helicopter.Draw$Helicopter(this.spriteBatch);
	}

	DrawForeground() {
		this.meatToMouth.Draw(this.spriteBatch);
		this.heartsManager.Draw(this.spriteBatch);
		this.explosionManager.Draw(this.spriteBatch);
		this.dancerManager.Draw(this.spriteBatch);
		this.karaokeLyrics.Draw(this.spriteBatch);
		this.equalizer.Draw(this.spriteBatch);
		this.shineManager.Draw(this.spriteBatch);
		this.fluctuationManager.Draw(this.spriteBatch);
		this.butterflyEffect.Draw(this.spriteBatch);
		let array = this.shootingStars;
		for (const particleEmitter of array) {
			particleEmitter.Draw(this.spriteBatch);
		}
		let array2 = this.lights;
		for (const light of array2) {
			light.Draw(this.spriteBatch);
		}
		let array3 = this.lasers;
		for (const laser of array3) {
			laser.Draw(this.spriteBatch);
		}
		this.spreadLaser.Draw(this.spriteBatch);
		this.lyricEffect.Draw(this.spriteBatch);
		this.heart.Draw(this.spriteBatch);
		this.rainbow.Draw(this.spriteBatch);
		this.eyes.Draw(this.spriteBatch);
		this.hand.Draw(this.spriteBatch);
		this.fireworks.Draw(this.spriteBatch);
		this.flashManager.Draw(this.spriteBatch);
	}

	DisplayInstructions() {
		this.spriteBatch.DrawString(Global.spriteFont, "Press       To Start", new Vector2(545, 190), Global.tunnelColor, 0, Vector2.Zero, 0.75, SpriteEffects.None, 0);
		this.spriteBatch.Draw(Global.AButtonTexture, new Rectangle(612, 192, 30, 30), Color.White);
		this.spriteBatch.DrawString(Global.spriteFont, "Hold       to go up\nRelease to go down", new Vector2(543, 269), Global.tunnelColor, 0, Vector2.Zero, 0.75, SpriteEffects.None, 0);
		this.spriteBatch.Draw(Global.AButtonTexture, new Rectangle(597, 272, 30, 30), Color.White);
	}

	static IsOdd(i) {
		if (i % 2 == 1) {
			return 1;
		}
		return -1;
	}

	UpdateChoreography(dt, elapsedMilliseconds, currentLevel) {
		switch (currentLevel) {
		case 0:
			this.UpdateChoreographySeaOfLove(dt, elapsedMilliseconds);
			break;
		case 1:
			this.UpdateChoreographyLikeARainbow(dt, elapsedMilliseconds);
			break;
		case 2:
			this.UpdateChoreographyYoureShining(dt, elapsedMilliseconds);
			break;
		case 3:
			this.UpdateChoreographyTasteOfHeaven(dt, elapsedMilliseconds);
			break;
		case 4:
			this.UpdateChoreographyRon(dt, elapsedMilliseconds);
			break;
		}
	}

	UpdateChoreographySeaOfLove(dt, elapsedMilliseconds) {
		if (elapsedMilliseconds > this.eventTimes[this.currEvent]) {
			switch (this.currEvent) {
			case 0:
				this.DoOpeningStars();
				break;
			case 1:
				this.DoStationaryLights();
				this.flashManager.DoFlash();
				this.bSpriteManager.SetBRainbow();
				this.bSpriteManager.SetBigRainbow();
				break;
			case 2:
				this.ResetShootingStars();
				this.DoLeftStars();
				break;
			case 3:
				this.ResetShootingStars();
				this.DoRightStars();
				break;
			case 4:
				this.DoSwayingLights();
				break;
			case 5:
				this.ResetShootingStars();
				this.DoLeftStars();
				break;
			case 6:
				this.ResetShootingStars();
				this.DoRightStars();
				break;
			case 7:
				this.rainbow.TurnOn();
				break;
			case 8:
				this.hand.TurnOn(true);
				break;
			case 9:
				this.ResetShootingStars();
				this.DoLeftStars();
				break;
			case 10:
				this.DoRightStars();
				break;
			case 11:
				this.ResetLights();
				break;
			case 12:
				this.ResetShootingStars();
				this.tunnel.Set(TunnelEffect.BW);
				this.scoreSystem.TurnOnBass();
				this.TurnOnLasers();
				break;
			case 13:
				this.TurnOffLasers();
				this.fireworks.TurnOn();
				break;
			case 14:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.White, Color.Black, Color.White);
				this.scoreSystem.TurnOffBass();
				this.fireworks.TurnOff();
				break;
			case 16:
				this.DoStarShower();
				break;
			case 17:
				this.background.SetAcceleration(100);
				break;
			case 19:
				this.starShowerActive = false;
				break;
			case 20:
				this.ResetHeart(1, false);
				this.heart.TurnOn();
				this.tunnel.Set(TunnelEffect.Rainbow);
				Global.SetVibrationEndless(true);
				this.scoreSystem.TurnOnBass();
				this.background.SetAcceleration(0);
				this.fireworks.TurnOn();
				this.DoStarStars(new Vector2(490, 0), new Vector2(0, 400));
				break;
			case 21:
				this.ResetShootingStars();
				this.ResetHeart(0, false);
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.White, Color.Black, Color.White);
				Global.SetVibrationEndless(false);
				this.scoreSystem.TurnOffBass();
				this.fireworks.TurnOff();
				break;
			case 22:
				this.heart.TurnOn();
				this.tunnel.Set(TunnelEffect.Rainbow);
				Global.SetVibrationEndless(true);
				this.scoreSystem.TurnOnBass();
				this.DoHeartStars(new Vector2(490, 0), new Vector2(0, 400));
				this.DoPunctuatedLights();
				break;
			case 23:
				this.ResetHeart(0, true);
				Global.SetVibrationEndless(false);
				this.tunnel.Set(TunnelEffect.BW);
				break;
			case 24:
				this.DoHeartStars(new Vector2(-300, 510), new Vector2(500, 0));
				break;
			case 25:
				this.DoStarStars(new Vector2(1280, 510), new Vector2(-500, 0));
				break;
			case 26:
				this.DoHeartStars(new Vector2(-300, 510), new Vector2(500, 0));
				break;
			case 27:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.White, Color.Black, Color.White);
				this.scoreSystem.TurnOffBass();
				this.background.SetVelocity(200);
				this.bSpriteManager.SetBRainbow();
				this.bSpriteManager.SetBigRainbow();
				this.ResetLights();
				this.DoRightStars();
				break;
			case 28:
				this.DoLeftStars();
				break;
			case 29:
				this.DoRightStars();
				break;
			case 30:
				this.fireworks.TurnOn();
				break;
			case 31:
				this.rainbow.TurnOn();
				break;
			case 32:
				this.hand.TurnOn(true);
				break;
			case 33:
				this.DoLeftStars();
				break;
			case 34:
				this.DoRightStars();
				break;
			case 35:
				this.fireworks.TurnOff();
				break;
			case 36:
				this.DoStarShower();
				break;
			case 37:
				this.background.SetAcceleration(100);
				break;
			case 38:
				this.starShowerActive = false;
				break;
			case 39:
				this.background.SetAcceleration(0);
				this.heart.TurnOn();
				this.fireworks.TurnOn();
				this.tunnel.Set(TunnelEffect.Rainbow);
				Global.SetVibrationEndless(true);
				this.scoreSystem.TurnOnBass();
				this.DoPunctuatedLights();
				this.TurnOnLasers();
				break;
			case 40:
				this.ResetChoreography(1, false, false);
				Global.SetVibrationEndless(false);
				break;
			case 41:
				MediaPlayer.Stop();
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			this.currEvent++;
			if (this.currEvent == 42) {
				this.currEvent = 0;
			}
		}
	}

	UpdateChoreographyLikeARainbow(dt, elapsedMilliseconds) {
		if (elapsedMilliseconds > this.eventTimes[this.currEvent]) {
			switch (this.currEvent) {
			case 0:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.Black, Color.Red, Color.Blue);
				break;
			case 1:
				this.hand.TurnOn(false);
				break;
			case 2:
				this.tunnel.Set(TunnelEffect.RainbowPunctuated);
				this.scoreSystem.TurnOnBass();
				break;
			case 3:
				this.hand.TurnOn(false);
				break;
			case 4:
				this.hand.TurnOn(false);
				break;
			case 5:
				this.hand.TurnOn(false);
				break;
			case 6:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.Black, Color.Red, Color.Blue);
				this.scoreSystem.TurnOffBass();
				this.butterflyEffect.TurnOn1();
				break;
			case 7:
				this.butterflyEffect.TurnOn1();
				break;
			case 9:
				this.hand.TurnOn(false);
				break;
			case 10:
				this.butterflyEffect.TurnOn1();
				break;
			case 11:
				this.bSpriteManager.SetBigRainbow();
				this.rainbow.TurnOn();
				break;
			case 12:
				this.flashManager.DoFlash();
				break;
			case 13:
				this.bSpriteManager.setPirateBoat();
				break;
			case 14:
				this.eyes.TurnOn();
				break;
			case 15:
				this.hand.TurnOn(false);
				this.butterflyEffect.TurnOn2();
				break;
			case 16:
				this.hand.TurnOn(false);
				break;
			case 17:
				this.hand.TurnOn(false);
				break;
			case 18:
				this.tunnel.Set(TunnelEffect.BW);
				break;
			case 19:
				this.hand.TurnOn(false);
				break;
			case 20:
				this.tunnel.Set(TunnelEffect.BWDouble);
				break;
			case 21:
				this.butterflyEffect.TurnOff2();
				break;
			case 22:
				this.tunnel.Set(TunnelEffect.BWQuad);
				break;
			case 23:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.Black, Color.Red, Color.Blue);
				break;
			case 24:
				this.hand.TurnOn(false);
				this.scoreSystem.TurnOnMovement();
				this.scoreSystem.TurnOnBass();
				this.tunnel.Set(TunnelEffect.BWQuad);
				this.heart.Reset(0, true);
				this.heart.TurnOn();
				this.DoFinaleLights();
				break;
			case 25:
				this.bSpriteManager.SetBigRainbow();
				this.rainbow.TurnOn();
				break;
			case 26:
				this.flashManager.DoFlash();
				break;
			case 27:
				this.bSpriteManager.setPirateBoat();
				break;
			case 28:
				this.eyes.TurnOn();
				break;
			case 29:
				this.heart.TurnOff();
				this.ResetLights();
				break;
			case 30:
				this.heart.TurnOn();
				this.DoFinaleLights();
				break;
			case 31:
				this.heart.TurnOff();
				this.ResetLights();
				this.tunnel.Set(TunnelEffect.BWDouble);
				break;
			case 32:
				this.tunnel.Set(TunnelEffect.RainbowPunctuated);
				this.scoreSystem.TurnOffMovement();
				this.hand.TurnOn(false);
				break;
			case 33:
				this.hand.TurnOn(false);
				break;
			case 34:
				this.hand.TurnOn(false);
				break;
			case 35:
				this.tunnel.Set(TunnelEffect.Normal);
				this.scoreSystem.TurnOffBass();
				break;
			case 36:
				this.tunnel.Set(TunnelEffect.BW);
				this.scoreSystem.TurnOnBass();
				break;
			case 37:
				this.hand.TurnOn(false);
				this.tunnel.Set(TunnelEffect.Normal);
				this.scoreSystem.TurnOffBass();
				this.butterflyEffect.TurnOn1();
				break;
			case 38:
				this.bSpriteManager.SetBigRainbow();
				this.rainbow.TurnOn();
				break;
			case 39:
				this.flashManager.DoFlash();
				break;
			case 40:
				this.tunnel.Set(TunnelEffect.BW);
				this.flashManager.DoStrobe(Global.BPM);
				break;
			case 41:
				this.bSpriteManager.setPirateBoat();
				break;
			case 42:
				this.tunnel.Set(TunnelEffect.BWDouble);
				this.flashManager.DoStrobe(Global.BPM / 2);
				break;
			case 43:
				this.eyes.TurnOn();
				this.tunnel.Set(TunnelEffect.BWQuad);
				this.flashManager.DoStrobe(Global.BPM / 4);
				break;
			case 44:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.Black, Color.Red, Color.Blue);
				this.flashManager.Reset();
				break;
			case 45:
				this.scoreSystem.TurnOnMovement();
				this.scoreSystem.TurnOnBass();
				this.tunnel.Set(TunnelEffect.BWQuad);
				this.heart.Reset(0, true);
				this.heart.TurnOn();
				this.DoFinaleLights();
				this.flashManager.DoStrobe(Global.BPM);
				break;
			case 46:
				this.hand.TurnOn(false);
				break;
			case 47:
				this.bSpriteManager.SetBigRainbow();
				this.rainbow.TurnOn();
				break;
			case 48:
				this.flashManager.DoFlash();
				break;
			case 49:
				this.bSpriteManager.setPirateBoat();
				break;
			case 50:
				this.heart.TurnOff();
				this.ResetLights();
				this.flashManager.Reset();
				break;
			case 51:
				this.eyes.TurnOn();
				break;
			case 52:
				this.ResetChoreography(1, false, false);
				Global.SetVibrationEndless(false);
				MediaPlayer.Stop();
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			this.currEvent++;
			if (this.currEvent == 53) {
				this.currEvent = 0;
			}
		}
	}

	UpdateChoreographyYoureShining(dt, elapsedMilliseconds) {
		if (elapsedMilliseconds > this.eventTimes[this.currEvent]) {
			switch (this.currEvent) {
			case 0:
				this.flashManager.DoFade(2.9);
				this.shineManager.SetCircle(333);
				break;
			case 1:
				this.shineManager.SetCircle(250);
				break;
			case 2:
				this.shineManager.SetCircle(167);
				break;
			case 3:
				this.shineManager.SetCircle(83);
				break;
			case 4:
				this.shineManager.TurnOn1();
				break;
			case 5:
				this.flashManager.DoFlash();
				break;
			case 6:
				this.shineManager.Continue1();
				break;
			case 7:
				this.shineManager.Continue1();
				break;
			case 8:
				this.shineManager.Continue1();
				break;
			case 9:
				this.shineManager.TurnOn2();
				break;
			case 10:
				this.lyricEffect.TurnOn(0);
				break;
			case 11:
				this.lyricEffect.TurnOn(1);
				break;
			case 12:
				this.lyricEffect.TurnOn(2);
				break;
			case 13:
				this.shineManager.Continue2();
				break;
			case 14:
				this.flashManager.DoFlash();
				break;
			case 15:
				this.fluctuationManager.TurnOn();
				this.tunnel.Set(TunnelEffect.BWDouble);
				break;
			case 16:
				this.lyricEffect.TurnOn(0);
				break;
			case 17:
				this.lyricEffect.TurnOn(1);
				break;
			case 18:
				this.lyricEffect.TurnOn(2);
				break;
			case 19:
				this.flashManager.DoFlash();
				break;
			case 20:
				this.fluctuationManager.TurnOff();
				this.tunnel.Set(TunnelEffect.BW);
				this.scoreSystem.TurnOnBass();
				this.TurnOnLasers();
				break;
			case 21:
				this.flashManager.DoFlash();
				break;
			case 22:
				this.flashManager.DoFlash();
				break;
			case 23:
				this.flashManager.DoFlash();
				break;
			case 24:
				this.flashManager.DoFlash();
				break;
			case 25:
				this.flashManager.DoFlash();
				break;
			case 26:
				this.flashManager.DoFlash();
				break;
			case 27:
				this.flashManager.DoFlash();
				break;
			case 28:
				this.flashManager.DoFlash();
				break;
			case 29:
				this.lyricEffect.TurnOn(0);
				break;
			case 30:
				this.lyricEffect.TurnOn(1);
				break;
			case 31:
				this.lyricEffect.TurnOn(2);
				break;
			case 32:
				this.flashManager.DoFlash();
				break;
			case 33:
				this.lyricEffect.TurnOn(0);
				break;
			case 34:
				this.lyricEffect.TurnOn(1);
				break;
			case 35:
				this.lyricEffect.TurnOn(2);
				break;
			case 36:
				this.flashManager.DoFlash();
				break;
			case 37:
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.White, Color.Black, Color.White);
				this.scoreSystem.TurnOffBass();
				this.TurnOffLasers();
				break;
			case 38:
				this.DoPianoLights();
				break;
			case 39:
				this.ContinuePianoLights();
				break;
			case 40:
				this.ContinuePianoLights();
				break;
			case 41:
				this.scoreSystem.TurnOnBass();
				break;
			case 42:
				this.ContinuePianoLights();
				break;
			case 43:
				this.flashManager.DoFlash();
				break;
			case 44:
				this.flashManager.DoFlash();
				break;
			case 45:
				this.ContinuePianoLights();
				break;
			case 46:
				this.flashManager.DoFlash();
				break;
			case 47:
				this.flashManager.DoFlash();
				break;
			case 48:
				this.ContinuePianoLights();
				break;
			case 49:
				this.flashManager.DoFlash();
				break;
			case 50:
				this.flashManager.DoFlash();
				break;
			case 51:
				this.ContinuePianoLights();
				break;
			case 52:
				this.flashManager.DoFlash();
				break;
			case 53:
				this.scoreSystem.TurnOffBass();
				break;
			case 54:
				this.ResetLights();
				this.shineManager.TurnOn3();
				break;
			case 55:
				this.shineManager.TurnOff3();
				this.shineManager.TurnOn4();
				break;
			case 56:
				this.lyricEffect.TurnOn(0);
				break;
			case 57:
				this.lyricEffect.TurnOn(1);
				break;
			case 58:
				this.shineManager.Continue4(true);
				break;
			case 59:
				this.lyricEffect.TurnOn(2);
				break;
			case 60:
				this.shineManager.Continue4(true);
				break;
			case 61:
				this.flashManager.DoFlash();
				break;
			case 62:
				this.shineManager.Continue4(false);
				break;
			case 63:
				this.shineManager.Continue4(true);
				break;
			case 64:
				this.lyricEffect.TurnOn(0);
				break;
			case 65:
				this.lyricEffect.TurnOn(1);
				break;
			case 66:
				this.shineManager.Continue4(true);
				break;
			case 67:
				this.lyricEffect.TurnOn(2);
				break;
			case 68:
				this.shineManager.Continue4(true);
				break;
			case 69:
				this.flashManager.DoFlash();
				break;
			case 70:
				this.shineManager.Continue4(false);
				break;
			case 71:
				this.fluctuationManager.TurnOn();
				this.tunnel.Set(TunnelEffect.BWDouble);
				break;
			case 72:
				this.flashManager.DoFlash();
				break;
			case 73:
				this.flashManager.DoFlash();
				break;
			case 74:
				this.flashManager.DoFlash();
				break;
			case 75:
				this.flashManager.DoFlash();
				break;
			case 77:
				this.flashManager.DoFlash();
				break;
			case 78:
				this.flashManager.DoFlash();
				break;
			case 79:
				this.flashManager.DoFlash();
				break;
			case 80:
				this.fluctuationManager.TurnOff();
				this.tunnel.Set(TunnelEffect.Normal);
				this.tunnel.SetColor(Color.White, Color.Black, Color.White);
				break;
			case 81:
				this.flashManager.DoFlash();
				break;
			case 82:
				this.tunnel.Set(TunnelEffect.BW);
				this.TurnOnLasers();
				this.DoFinaleLights();
				this.scoreSystem.TurnOnBass();
				this.shineManager.TurnOn3();
				break;
			case 83:
				this.flashManager.DoFlash();
				break;
			case 84:
				this.flashManager.DoFlash();
				break;
			case 85:
				this.flashManager.DoFlash();
				break;
			case 86:
				this.flashManager.DoFlash();
				break;
			case 87:
				this.flashManager.DoFlash();
				break;
			case 88:
				this.flashManager.DoFlash();
				break;
			case 89:
				this.flashManager.DoFlash();
				break;
			case 90:
				this.flashManager.DoFlash();
				break;
			case 91:
				this.lyricEffect.TurnOn(0);
				break;
			case 92:
				this.lyricEffect.TurnOn(1);
				break;
			case 93:
				this.lyricEffect.TurnOn(2);
				break;
			case 94:
				this.flashManager.DoFlash();
				break;
			case 95:
				this.lyricEffect.TurnOn(0);
				break;
			case 96:
				this.lyricEffect.TurnOn(1);
				break;
			case 97:
				this.lyricEffect.TurnOn(2);
				break;
			case 98:
				this.flashManager.DoFlash();
				break;
			case 99:
				this.ResetChoreography(1, false, false);
				Global.SetVibrationEndless(false);
				MediaPlayer.Stop();
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			this.currEvent++;
			if (this.currEvent == 100) {
				this.currEvent = 0;
			}
		}
	}

	UpdateChoreographyTasteOfHeaven(dt, elapsedMilliseconds) {
		Camera.Update(dt);
		this.karaokeLyrics.Update(dt, elapsedMilliseconds);
		if (elapsedMilliseconds > this.eventTimes[this.currEvent]) {
			switch (this.currEvent) {
			case 0:
				this.karaokeLyrics.TurnOn();
				break;
			case 1:
				this.bSpriteManager.SetSausageRainbowSmall();
				this.bSpriteManager.SetSausageRainbowLarge();
				Camera.DoShake(2, 0.16666);
				break;
			case 2:
				Camera.DoShake(2, 0.16666);
				break;
			case 3:
				Camera.DoShakes(4, 1 / 3, 2, 0.16666);
				break;
			case 6:
				this.meatToMouth.TurnOn();
				break;
			case 7:
				this.bSpriteManager.SetSausageRainbowSmall();
				this.bSpriteManager.SetSausageRainbowLarge();
				Camera.DoShake(2, 0.16666);
				break;
			case 8:
				Camera.DoShake(2, 0.16666);
				break;
			case 9:
				Camera.DoShakes(4, 1 / 3, 2, 0.16666);
				break;
			case 10:
				this.meatToMouth.TurnOff();
				this.equalizer.TurnOn(true);
				Camera.DoRotating(1 / 3);
				Camera.DoFlipping(1 / 3);
				break;
			case 12:
				this.equalizer.TurnOff();
				Camera.StopRotating();
				Camera.StopFlipping();
				break;
			case 14:
				Camera.DoScaling(1 / 3);
				break;
			case 15:
				Camera.StopScaling();
				break;
			case 17:
				this.meatToMouth.TurnOn();
				break;
			case 18:
				this.equalizer.TurnOn(false);
				break;
			case 19:
				this.bSpriteManager.SetSausageRainbowSmall();
				this.bSpriteManager.SetSausageRainbowLarge();
				Camera.DoShake(2, 0.16666);
				break;
			case 20:
				Camera.DoShake(2, 0.16666);
				break;
			case 21:
				Camera.DoShake(2, 0.16666);
				break;
			case 22:
				Camera.DoShakes(4, 1 / 3, 2, 0.16666);
				break;
			case 23:
				this.equalizer.TurnOn(true);
				Camera.GoCrazy(1 / 3);
				break;
			case 24:
				this.ResetChoreography(1, false, true);
				break;
			case 25:
				Global.SetVibrationEndless(false);
				MediaPlayer.Stop();
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			this.currEvent++;
			if (this.currEvent == 26) {
				this.currEvent = 0;
			}
		}
	}

	UpdateChoreographyRon(dt, elapsedMilliseconds) {
		Camera.Update(dt);
		if (elapsedMilliseconds > this.eventTimes[this.currEvent]) {
			switch (this.currEvent) {
			case 0:
				this.explosionManager.TurnOn();
				Camera.SetEffect(0);
				break;
			case 4:
				this.explosionManager.TurnOff();
				Camera.SetEffect(-1);
				this.dancerManager.TurnOn(0);
				break;
			case 5:
				this.dancerManager.TurnOn(1);
				break;
			case 6:
				this.dancerManager.TurnOff();
				Camera.SetEffect(1);
				this.heartsManager.TurnOn();
				break;
			case 8:
				Camera.SetEffect(2);
				break;
			case 9:
				this.heartsManager.TurnOff();
				Camera.SetEffect(-1);
				this.tunnel.Set(TunnelEffect.Disappear);
				break;
			case 10:
				Camera.SetEffect(5);
				this.tunnel.Set(TunnelEffect.Normal);
				break;
			case 11:
				Camera.SetEffect(4);
				break;
			case 12:
				Camera.SetEffect(1);
				this.heartsManager.TurnOn();
				break;
			case 13:
				this.heartsManager.TurnOff();
				this.tunnel.Set(TunnelEffect.Disappear);
				Camera.SetEffect(3);
				this.dancerManager.TurnOn(0);
				break;
			case 14:
				this.tunnel.Set(TunnelEffect.Normal);
				this.explosionManager.TurnOn();
				Camera.SetEffect(0);
				break;
			case 15:
				Camera.SetEffect(2);
				this.dancerManager.TurnOn(1);
				this.heartsManager.TurnOn();
				break;
			case 16:
				this.explosionManager.TurnOff();
				Camera.SetEffect(-1);
				break;
			case 17:
				this.ResetChoreography(1, false, false);
				break;
			case 18:
				Global.SetVibrationEndless(false);
				MediaPlayer.Stop();
				MediaPlayer.Play(this.songManager.CurrentSong);
				break;
			}
			this.currEvent++;
			if (this.currEvent == 19) {
				this.currEvent = 0;
			}
		}
	}

	DoStationaryLights() {
		let num = 0;
		for (let i = 0; i < 2; i++) {
			for (let j = 0; j < 2; j++) {
				this.lights[num].ResetPosition(new Vector2(150 + 980 * i, 150 + 420 * j), Vector2.Zero);
				this.lights[num].SetRotationBehavior(false, [0, Math.PI / 2, Math.PI, 4.712389], [Global.BPM * 2], 0, 0, 0);
				this.lights[num].SetHueBehavior(true, null, 0, 180, 0, 360);
				this.lights[num].TurnOn();
				num++;
			}
		}
	}

	DoPunctuatedLights() {
		for (let i = 0; i < 6; i++) {
			this.lights[i].ResetPosition(new Vector2(150 + 196 * i, 360), new Vector2(Global.RandomBetween(300, 500), Global.RandomBetween(300, 500)));
			this.lights[i].SetHueBehavior(true, null, 0, 360, i * 60, 360);
			this.lights[i].SetRotationBehavior(false, [0, Math.PI / 4, Math.PI / 2, Math.PI * 3 / 4, Math.PI, 3.926991, 4.712389, 5.4977875], [Global.BPM], 0, 0, 0);
			this.lights[i].TurnOn();
		}
	}

	DoSwayingLights() {
		for (let i = 0; i < 4; i++) {
			this.lights[i].ResetVelocity(new Vector2(Global.RandomBetween(200, 400), Global.RandomBetween(200, 400)));
			this.lights[i].SetHueBehavior(false, [i * 60 % 360, (i + 1) * 60 % 360, (i + 2) * 60 % 360, (i + 3) * 60 % 360, (i + 4) * 60 % 360, (i + 5) * 60 % 360], Global.BPM, 0, 0, 0);
			this.lights[i].SetRotationBehavior(true, null, null, Game1.IsOdd(i) * Math.PI / (Global.BPM * 2), Math.min(0, Game1.IsOdd(i) * Math.PI), Math.max(0, Game1.IsOdd(i) * Math.PI));
		}
		for (let i = 4; i < 6; i++) {
			this.lights[i].ResetPosition(new Vector2(440 + 400 * (i - 4), 360), new Vector2(Global.RandomBetween(200, 400), Global.RandomBetween(200, 400)));
			this.lights[i].SetHueBehavior(false, [i * 60 % 360, (i + 1) * 60 % 360, (i + 2) * 60 % 360, (i + 3) * 60 % 360, (i + 4) * 60 % 360, (i + 5) * 60 % 360], Global.BPM, 0, 0, 0);
			this.lights[i].SetRotationBehavior(true, null, null, Game1.IsOdd(i) * Math.PI / (Global.BPM * 2), Math.min(0, Game1.IsOdd(i) * Math.PI), Math.max(0, Game1.IsOdd(i) * Math.PI));
			this.lights[i].TurnOn();
		}
	}

	DoFinaleLights() {
		for (let i = 0; i < 6; i++) {
			this.lights[i].ResetPosition(new Vector2(150 + 196 * i, 360), new Vector2(Global.RandomBetween(300, 500), Global.RandomBetween(300, 500)));
			this.lights[i].SetHueBehavior(false, [0, 60, 120, 180, 240, 300, 360], 0, 0, 0, 0);
			this.lights[i].SetRotationBehavior(false, [0, Math.PI / 4, Math.PI / 2, Math.PI * 3 / 4, Math.PI, 3.926991, 4.712389, 5.4977875], [Global.BPM], 0, 0, 0);
			this.lights[i].TurnOn();
		}
	}

	DoPianoLights() {
		for (let i = 0; i < 6; i++) {
			this.lights[i].ResetPosition(new Vector2(150 + 196 * i, 360), new Vector2(Global.RandomBetween(300, 500), Global.RandomBetween(300, 500)));
			this.lights[i].SetHueBehavior(false, [0, 60, 120, 180, 240, 300, 360], 0, 0, 0, 0);
			this.lights[i].SetRotationBehavior(false, [0, Math.PI / 4, Math.PI / 2, Math.PI * 3 / 4, Math.PI, 3.926991, 4.712389, 5.4977875], [0, 0.161, 0.605, 0.869, 1.129, 1.488, 1.663, 2.012, 2.272, 2.546, 2.904, 3.065, 3.433, 3.936, 4.316, 4.486, 4.85, 5.105, 5.364], 0, 0, 0);
			this.lights[i].TurnOn();
		}
	}

	ContinuePianoLights() {
		for (let i = 0; i < 6; i++) {
			this.lights[i].ContinueLights([0, 0.172, 0.531, 0.797, 1.056, 1.415, 1.663, 1.943, 2.204, 2.471]);
		}
	}

	TurnOnLasers() {
		for (let i = 0; i < 5; i++) {
			this.lasers[i].Set(new Vector2(128 + 256 * i, 0), Color.LimeGreen);
			this.lasers[i].TurnOn();
		}
	}

	TurnOffLasers() {
		for (let i = 0; i < 5; i++) {
			this.lasers[i].TurnOff();
		}
	}

	DoStarShower() {
		let num = 130;
		this.starCount = 0;
		this.starsInitiated = 0;
		this.dx = 100;
		this.dy = 300;
		for (let i = 0; i < 20; i++) {
			this.shootingStars[i].Reset(new Vector2(num, (-i) * Global.BPM * 2 * this.dy), new Vector2(0, 600));
			this.shootingStars[i].TurnOn();
			num += this.dx;
			if (num > 1150) {
				num -= 2 * this.dx;
				this.dx = -this.dx;
			}
		}
		this.starShowerActive = true;
	}

	DoOpeningStars() {
		for (let i = 0; i < this.shootingStars.length; i++) {
			this.shootingStars[i].Reset(new Vector2(i * 60, -i * 20), new Vector2(100, 300));
			this.shootingStars[i].TurnOn();
		}
	}

	DoLeftStars() {
		for (let i = 0; i < 5; i++) {
			this.shootingStars[i].Reset(new Vector2(i * 60 + 300, (-i * 300) * Global.BPM / 3), new Vector2(-100, 300));
			this.shootingStars[i].TurnOn();
		}
	}

	DoRightStars() {
		for (let i = 5; i < 10; i++) {
			this.shootingStars[i].Reset(new Vector2(i * 60 + 300, (-(i - 5) * 300) * Global.BPM / 3), new Vector2(100, 300));
			this.shootingStars[i].TurnOn();
		}
	}

	DoHeartStars(_position, _velocity) {
		for (let i = 0; i < 16; i++) {
			this.shootingStars[i].Reset(Vector2.add(Vector2.add(this._heartPositions[i], _position), new Vector2(0, -300)), _velocity.c());
			this.shootingStars[i].TurnOn();
		}
	}

	DoStarStars(_position, _velocity) {
		for (let i = 0; i < 20; i++) {
			this.shootingStars[i].Reset(Vector2.add(Vector2.add(this._starPositions[i], _position), new Vector2(0, -300)), _velocity.c());
			this.shootingStars[i].TurnOn();
		}
	}

	ResetGame(meat) {
		this.scoreSystem.Reset();
		this.ResetChoreography(1, false, meat);
		this.tunnel.Reset(40, 3);
		this.helicopter.Reset();
		this.bSpriteManager.Reset();
		this.currEvent = 0;
	}

	ResetChoreography(index, alternating, meat) {
		this.ResetLights();
		this.ResetShootingStars();
		this.ResetHeart(index, alternating);
		this.fireworks.TurnOff();
		this.tunnel.Set(TunnelEffect.Normal);
		this.tunnel.SetColor(Color.White, Color.Black, Color.White);
		this.scoreSystem.TurnOffBass();
		this.scoreSystem.TurnOffMovement();
		this.background.SetVelocity(200);
		let array = this.lasers;
		for (const laser of array) {
			laser.TurnOff();
		}
		this.spreadLaser.TurnOff();
		this.lyricEffect.TurnOff();
		for (let j = 0; j < this.shootingStars.length; j++) {
			this.shootingStars[j].TurnOff();
		}
		this.hand.Reset();
		this.rainbow.Reset();
		this.eyes.TurnOff();
		this.flashManager.Reset();
		this.shineManager.Reset();
		this.fluctuationManager.Reset();
		this.butterflyEffect.Reset();
		this.karaokeLyrics.TurnOff();
		this.equalizer.TurnOff();
		this.meatToMouth.TurnOff();
		this.explosionManager.TurnOff();
		this.dancerManager.TurnOff();
		this.heartsManager.TurnOff();
		Camera.Reset();
		if (!meat) {
			Camera.SetEffect(-1);
		}
	}

	ResetLights() {
		let array = this.lights;
		for (const light of array) {
			light.TurnOff();
		}
	}

	ResetShootingStars() {
		let array = this.shootingStars;
		for (const particleEmitter of array) {
			particleEmitter.TurnOff();
		}
	}

	ResetHeart(index, alternating) {
		this.heart.Reset(index, alternating);
	}
}

export class Global {
	static itemSelectedEffect = null;
	static DeviceManager = null;
	static IsTrialMode = null;
	static playerIndex = null;
	static pixel = null;
	static tunnelStar = null;
	static spriteFont = null;
	static menuFont = null;
	static scoreTexture = null;
	static highScoreTexture = null;
	static numbersTexture = null;
	static BGTexture = null;
	static bigStar = null;
	static stars = null;
	static heartsTex = null;
	static butterflyParticles = null;
	static equalizerBar = null;
	static backgroundSpritesTexture = null;
	static AButtonTexture = null;
	static YButtonTexture = null;
	static searchingEyes = null;
	static rainbow2 = null;
	static rainbow3 = null;
	static lightEffect = null;
	static hugestar = null;
	static hugeHeart = null;
	static rainbow = null;
	static hand = null;
	static reachingHand = null;
	static hugeAtom = null;
	static hugeButterfly = null;
	static hugeCat = null;
	static hugeCrown = null;
	static hugeMoon = null;
	static hugeRabbit = null;
	static shineShapes = null;
	static feelWantTouch = null;
	static fluctuationShape = null;
	static mouth = null;
	static meatsToMouth = null;
	static pelvicTex = null;
	static explosionTex = null;
	static cats = null;
	static creditsTex = null;
	static selectCatTex = null;
	static selectStageTex = null;
	static pauseTex = null;
	static optionsTex = null;
	static leaderboardTex = null;
	static trialTex = null;
	static splashTex = null;
	static mainTex = null;
	static mainCatTex = null;
	static mainCircleTex = null;
	static mainStarTex = null;
	static mainTitleTex = null;
	static mainPressStartTex = null;
	static mountainVelocity = null;
	static audioEngine = null;
	static waveBank = null;
	static soundBank = null;
	static tunnelColor = null;
	static rainbowColors = null;
	static rainbowColors8 = null;
	static menuItemOffset = null;
	static menuItemVelocity = null;
	static BPM = 0;
	static random = null;
	static vibrationOn = null;
	static vibratingTemp = null;
	static vibratingEndless = null;
	static vibratingPaused = null;
	static vibrationTimer = null;
	static vibrationTime = null;

	static get Random() {
		return Global.random;
	}

	static setPixel(graphicsDevice) {
		let data = [Color.White];
		Global.pixel = new Texture2D(graphicsDevice, 1, 1, false, SurfaceFormat.Color);
		Global.pixel.SetData(data);
	}

	static RandomBetween(min, max) {
		return min + Global.random.NextDouble() * (max - min);
	}

	static RandomColor() {
		switch (Global.random.Next(0, 6)) {
		case 0:
			return Color.Red;
		case 1:
			return Color.Orange;
		case 2:
			return Color.Yellow;
		case 3:
			return Color.Green;
		case 4:
			return Color.Blue;
		case 5:
			return Color.Violet;
		default:
			return Color.White;
		}
	}

	static PickDirection(alpha, beta) {
		let num = Global.RandomBetween(alpha, beta);
		return new Vector2(Math.cos(num), Math.sin(num));
	}

	static PlayCatSound() {
		switch (Global.Random.Next(0, 4)) {
		case 0:
			Global.soundBank.PlayCue("cat_01");
			break;
		case 1:
			Global.soundBank.PlayCue("cat_02");
			break;
		case 2:
			Global.soundBank.PlayCue("cat_03");
			break;
		case 3:
			Global.soundBank.PlayCue("cat_04");
			break;
		}
	}

	static CanBuyGame() {
		if ((Global.playerIndex != null)) {
			let signedInGamer = Gamer.SignedInGamers.get(Global.playerIndex);
			if (signedInGamer == null || !signedInGamer.IsSignedInToLive || Guide.IsVisible) {
				return false;
			}
			return signedInGamer.Privileges.AllowPurchaseContent;
		}
		return false;
	}

	static SetVibrationPause() {
		Global.vibratingPaused = true;
		GamePad.SetVibration(Global.playerIndex, 0, 0);
	}

	static SetVibrationResume() {
		Global.vibratingPaused = false;
		if (Global.vibrationOn) {
			if (Global.vibratingEndless) {
				GamePad.SetVibration(Global.playerIndex, 0.3, 0.3);
			}
			if (Global.vibratingTemp) {
				GamePad.SetVibration(Global.playerIndex, 1, 1);
			}
		}
	}

	static ResetVibration() {
		GamePad.SetVibration(Global.playerIndex, 0, 0);
		Global.vibratingTemp = false;
		Global.vibratingEndless = false;
		Global.vibratingPaused = false;
		Global.vibrationTimer = 0;
	}

	static SetVibrationOn(on) {
		if (on) {
			Global.vibrationOn = true;
			Global.ResetVibration();
		} else {
			Global.vibrationOn = false;
			Global.ResetVibration();
		}
	}

	static SetVibrationTemp(on) {
		if (!Global.vibrationOn) {
			return;
		}
		if (on) {
			GamePad.SetVibration(Global.playerIndex, 1, 1);
			Global.vibratingTemp = true;
			Global.vibrationTimer = 0;
			return;
		}
		if (Global.vibratingEndless) {
			GamePad.SetVibration(Global.playerIndex, 0.3, 0.3);
		} else {
			GamePad.SetVibration(Global.playerIndex, 0, 0);
		}
		Global.vibratingTemp = false;
		Global.vibrationTimer = 0;
	}

	static SetVibrationEndless(on) {
		if (!Global.vibrationOn) {
			return;
		}
		if (on) {
			if (!Global.vibratingTemp) {
				GamePad.SetVibration(Global.playerIndex, 0.3, 0.3);
			}
			Global.vibratingEndless = true;
		} else {
			if (!Global.vibratingTemp) {
				GamePad.SetVibration(Global.playerIndex, 0, 0);
			}
			Global.vibratingEndless = false;
		}
	}

	static UpdateVibration(dt) {
		if (Global.vibrationOn && Global.vibratingTemp && !Global.vibratingPaused) {
			Global.vibrationTimer += dt;
			if (Global.vibrationTimer > Global.vibrationTime) {
				Global.SetVibrationTemp(false);
			}
		}
	}
}

export class Hand {
	active = false;
	directedDownward = false;
	position = new Vector2();
	velocity = new Vector2();
	minPositionY = 0;
	maxPositionY = 0;
	fireworkEffect = null;

	$ctor() {
		this.fireworkEffect = new FireworkEffect().$ctor(1);
		this.fireworkEffect.Initialize();
		return this;
	}

	Update(dt) {
		if (this.active) {
			this.position = Vector2.add(this.position, (Vector2.mul(this.velocity, dt)));
			if (this.position.Y > this.maxPositionY) {
				this.position.Y = this.maxPositionY;
				this.velocity = Vector2.neg(this.velocity);
				if (!this.directedDownward) {
					this.TurnOff();
				} else {
					this.fireworkEffect.AddParticles(Vector2.add(this.position, new Vector2(70, 169)));
				}
			}
			if (this.position.Y < this.minPositionY) {
				this.position.Y = this.minPositionY;
				this.velocity = Vector2.neg(this.velocity);
				if (this.directedDownward) {
					this.TurnOff();
				}
			}
		}
		if (!this.fireworkEffect.Free) {
			this.fireworkEffect.Update(dt);
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			if (this.directedDownward) {
				spriteBatch.Draw(Global.hand, this.position, Color.White);
			} else {
				spriteBatch.Draw(Global.reachingHand, this.position, Color.White);
			}
		}
		if (!this.fireworkEffect.Free) {
			this.fireworkEffect.Draw(spriteBatch);
		}
	}

	TurnOn(directedDownward_) {
		this.directedDownward = directedDownward_;
		if (this.directedDownward) {
			this.minPositionY = -169;
			this.maxPositionY = 0;
			this.velocity = new Vector2(0, 200);
			this.position = new Vector2(600, -169);
		} else {
			this.minPositionY = 414;
			this.maxPositionY = 720;
			this.velocity = new Vector2(0, -500);
			this.position = new Vector2(564, 720);
		}
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}

	Reset() {
		this.active = false;
		this.position = new Vector2(600, -169);
		this.velocity = new Vector2(0, 200);
	}
}

export class Heart {
	active = false;
	scale = 0;
	scaleRate = 3.3;
	rotation = 0;
	rotationRate = 1;
	index = 0;
	totalIndexes = 7;
	alternating = false;

	$ctor() { return this; }

	Update(dt) {
		if (!this.active) {
			return;
		}
		this.scale += this.scaleRate * dt;
		if (this.scale > 1.125) {
			this.scale = 0;
			if (this.alternating) {
				this.index = (this.index + 1) % this.totalIndexes;
			}
		}
		this.rotation += this.rotationRate * dt;
	}

	Draw(spriteBatch) {
		if (this.active) {
			switch (this.index) {
			case 0:
				this.DrawSymbol(spriteBatch, Global.hugeHeart);
				break;
			case 1:
				this.DrawSymbol(spriteBatch, Global.hugestar);
				break;
			case 2:
				this.DrawSymbol(spriteBatch, Global.hugeButterfly);
				break;
			case 3:
				this.DrawSymbol(spriteBatch, Global.hugeCat);
				break;
			case 4:
				this.DrawSymbol(spriteBatch, Global.hugeCrown);
				break;
			case 5:
				this.DrawSymbol(spriteBatch, Global.hugeMoon);
				break;
			case 6:
				this.DrawSymbol(spriteBatch, Global.hugeRabbit);
				break;
			}
		}
	}

	DrawSymbol(spriteBatch, texture) {
		spriteBatch.Draw(texture, new Vector2(((texture.Width / 2 | 0)) - ((texture.Width / 2 | 0)) * this.scale + 400, ((texture.Height / 2 | 0)) - ((texture.Height / 2 | 0)) * this.scale + 300), null, Global.tunnelColor, this.rotation, new Vector2((texture.Width / 2 | 0), (texture.Height / 2 | 0)), this.scale, SpriteEffects.None, 0);
	}

	Reset(_index, _alternating) {
		this.TurnOff();
		this.scale = 0;
		this.rotation = 0;
		this.index = _index;
		this.alternating = _alternating;
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

export class HeartsManager {
	active_ = false;
	heartPositions_ = Array.from({ length: 20 }, () => new Vector2());
	heartRotations_ = new Array(20).fill(0);
	heartVelocities_ = Array.from({ length: 20 }, () => new Vector2());
	heartRotationRates_ = [2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 4, 6];
	heartIndexes_ = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5, 0, 1];
	heartRects_ = [new Rectangle(0, 0, 48, 48), new Rectangle(48, 0, 48, 48), new Rectangle(96, 0, 48, 48), new Rectangle(144, 0, 48, 48), new Rectangle(192, 0, 48, 48), new Rectangle(240, 0, 48, 48)];

	$ctor() { return this; }

	Update(dt) {
		if (!this.active_) {
			return;
		}
		for (let i = 0; i < this.heartPositions_.length; i++) {
			this.heartPositions_[i] = Vector2.add(this.heartPositions_[i], (Vector2.mul(this.heartVelocities_[i], dt)));
			this.heartRotations_[i] += this.heartRotationRates_[i] * dt;
			if (this.heartPositions_[i].X > 1280) {
				this.ResetHeart(i);
			}
		}
	}

	ResetHeart(index) {
		let num = Global.RandomBetween(500, 1000);
		let y = Global.RandomBetween(-9 / 32 * num, 9 / 32 * num);
		this.heartVelocities_[index] = new Vector2(num, y);
		this.heartPositions_[index].X = 0;
		this.heartPositions_[index].Y = 360;
	}

	Draw(spriteBatch) {
		if (this.active_) {
			for (let i = 0; i < this.heartPositions_.length; i++) {
				spriteBatch.Draw(Global.heartsTex, this.heartPositions_[i], this.heartRects_[this.heartIndexes_[i]], Color.White, this.heartRotations_[i], new Vector2((this.heartRects_[this.heartIndexes_[i]].Width / 2 | 0), (this.heartRects_[this.heartIndexes_[i]].Height / 2 | 0)), 1, SpriteEffects.None, 0);
			}
		}
	}

	TurnOn() {
		this.active_ = true;
		for (let i = 0; i < this.heartPositions_.length; i++) {
			this.ResetHeart(i);
		}
	}

	TurnOff() {
		this.active_ = false;
	}
}

export class Helicopter extends AnimatedSpriteA {
	particleEmitter = null;
	rainbowTrail = null;
	velocity = new Vector2();
	acceleration = Vector2.Zero;
	maxVelocity = 320;
	maxVelocityG = 600;
	position = new Vector2();
	collisionRect = new Rectangle(-16, -6, 40, 22);
	rotation = 0;
	rotationVelocity = -1;
	minRotation = 0.25;
	maxRotation = 0.5;
	dead = false;
	deadTime = 1;
	deadTimer = 0;
	fireworks = null;

	get CollisionRect() {
		return new Rectangle((this.position.X | 0) + this.collisionRect.X, (this.position.Y | 0) + this.collisionRect.Y, this.collisionRect.Width, this.collisionRect.Height);
	}

	$ctor() {
		super.$ctor(Global.cats);
		this.Reset();
		this.fireworks = new Fireworks().$ctor(5);
		this.rainbowTrail = new RainbowTrail().$ctor();
		this.particleEmitter = new ParticleEmitter().$ctor(this.position.c(), Vector2.Zero, 4);
		this.particleEmitter.particleSystem.worldVelocity = new Vector2(-476, 0);
		this.ChangeAnimation(0);
		return this;
	}

	HandleInput(input, tunnel, scoreSystem, dt) {
		this.acceleration.Y = 2250;
		if (input.IsButtonDown(Buttons.A) && !this.IsDead()) {
			if (!tunnel.IsOn()) {
				tunnel.TurnOn();
				scoreSystem.Begin();
				this.velocity = Vector2.Zero;
				this.rotation += this.rotationVelocity * dt;
				this.acceleration.Y -= 4500;
			} else {
				this.rotation += this.rotationVelocity * dt;
				this.acceleration.Y -= 4500;
			}
		} else if (tunnel.IsOn()) {
			this.rotation -= this.rotationVelocity * dt;
		}
	}

	Update$Helicopter(dt, tunnel, scoreSystem) {
		this.rainbowTrail.Update(dt, this.position.Y - 8);
		this.particleEmitter.currPosition = Vector2.add(this.position, new Vector2(-12, 5));
		this.particleEmitter.Update(dt);
		if (this.dead) {
			this.position = new Vector2(400, 360);
			this.deadTimer += dt;
			if (this.deadTimer > this.deadTime) {
				this.Reset();
				scoreSystem.SetZero();
			}
		}
		if (tunnel.IsOn()) {
			this.velocity = Vector2.add(this.velocity, (Vector2.mul(this.acceleration, dt)));
			if (this.velocity.Y > this.maxVelocityG) {
				this.velocity.Y = this.maxVelocityG;
			} else if (this.velocity.Y < -this.maxVelocity) {
				this.velocity.Y = -this.maxVelocity;
			}
			this.position = Vector2.add(this.position, (Vector2.mul(this.velocity, dt)));
			if (this.rotation < this.minRotation) {
				this.rotation = this.minRotation;
			}
			if (this.rotation > this.maxRotation) {
				this.rotation = this.maxRotation;
			}
		}
		this.fireworks.Update(dt);
		this.Update$AnimatedSpriteA(dt);
	}

	Draw$Helicopter(spriteBatch) {
		if (!this.dead) {
			this.particleEmitter.Draw(spriteBatch);
			this.rainbowTrail.Draw(spriteBatch);
			this.Draw$AnimatedSpriteA(spriteBatch, this.position.c(), this.rotation, 1, Color.White, SpriteEffects.None);
		} else {
			this.fireworks.Draw(spriteBatch);
		}
	}

	Reset() {
		this.dead = false;
		this.deadTimer = 0;
		this.position = new Vector2(400, 360);
		this.rotation = this.maxRotation;
	}

	Kill() {
		Global.PlayCatSound();
		this.dead = true;
		this.fireworks.SetOff(this.position.c());
		this.fireworks.SetOff(this.position.c());
		this.fireworks.SetOff(this.position.c());
	}

	IsDead() {
		return this.dead;
	}

	ChangeAnimation(newAnimation) {
		switch (newAnimation) {
		case 0:
			this.SetAnimation(new Rectangle(162, 0, 84, 70), 4, 0.1);
			break;
		case 1:
			this.SetAnimation(new Rectangle(0, 596, 100, 54), 4, 0.05);
			break;
		case 2:
			this.SetAnimation(new Rectangle(498, 0, 84, 75), 4, 0.1);
			break;
		case 3:
			this.SetAnimation(new Rectangle(0, 0, 81, 70), 2, 0.3);
			break;
		case 4:
			this.SetAnimation(new Rectangle(920, 0, 87, 67), 4, 0.05);
			break;
		case 5:
			this.SetAnimation(new Rectangle(506, 300, 76, 76), 5, 0.1);
			break;
		case 6:
			this.SetAnimation(new Rectangle(0, 300, 84, 84), 6, 0.1);
			break;
		case 7:
			this.SetAnimation(new Rectangle(0, 384, 75, 75), 6, 0.1);
			break;
		case 8:
			this.SetAnimation(new Rectangle(920, 70, 111, 84), 4, 0.07);
			break;
		case 9:
			this.SetAnimation(new Rectangle(0, 75, 80, 90), 11, 0.025);
			break;
		case 10:
			this.SetAnimation(new Rectangle(0, 165, 81, 63), 11, 0.025);
			break;
		case 11:
			this.SetAnimation(new Rectangle(0, 228, 74, 72), 11, 0.025);
			break;
		case 12:
			this.SetAnimation(new Rectangle(920, 156, 134, 88), 4, 0.07);
			break;
		case 13:
			this.SetAnimation(new Rectangle(556, 376, 76, 76), 4, 0.05);
			break;
		case 14:
			this.SetAnimation(new Rectangle(0, 512, 84, 84), 4, 0.05);
			break;
		case 15:
			this.SetAnimation(new Rectangle(338, 512, 84, 84), 6, 0.05);
			break;
		case 16:
			this.SetAnimation(new Rectangle(920, 246, 83, 71), 4, 0.05);
			break;
		case 17:
			this.SetAnimation(new Rectangle(0, 652, 91, 80), 17, 0.05);
			break;
		case 18:
			this.SetAnimation(new Rectangle(0, 734, 92, 80), 15, 0.05);
			break;
		case 19:
			this.SetAnimation(new Rectangle(0, 816, 81, 70), 19, 0.05);
			break;
		}
		if (newAnimation == 3) {
			this.particleEmitter.TurnOn();
		} else {
			this.particleEmitter.TurnOff();
		}
		if (newAnimation == 1) {
			this.rainbowTrail.TurnOn();
		} else {
			this.rainbowTrail.TurnOff();
		}
		if (newAnimation == 0 || newAnimation == 10 || newAnimation == 7) {
			this.minRotation = 0;
			this.maxRotation = 0.25;
			this.rotation = this.maxRotation;
		} else if (newAnimation == 1 || newAnimation == 19) {
			this.minRotation = -0.3;
			this.maxRotation = 0.05;
			this.rotation = this.maxRotation;
		} else if (newAnimation == 4 || newAnimation == 8 || newAnimation == 16) {
			this.minRotation = -0.099064894;
			this.maxRotation = 0.15093607;
			this.rotation = this.maxRotation;
		} else if (newAnimation == 12) {
			this.minRotation = -0.20378464;
			this.maxRotation = 0.046216317;
			this.rotation = this.maxRotation;
		} else {
			this.minRotation = 0.25;
			this.maxRotation = 0.5;
			this.rotation = this.maxRotation;
		}
	}
}

export class InputState {
	prevInput = new GamePadState();
	currInput = new GamePadState();
	prevKeyInput = new KeyboardState();
	currKeyInput = new KeyboardState();

	$ctor() { return this; }

	Update() {
		if ((Global.playerIndex != null)) {
			this.currInput = GamePad.GetState(Global.playerIndex);
		}
		this.currKeyInput = Keyboard.GetState();
	}

	EndUpdate() {
		this.prevInput = this.currInput;
		this.prevKeyInput = this.currKeyInput;
	}

	IsButtonPressed(button) {
		let flag = this.currInput.IsButtonDown(button) && this.prevInput.IsButtonUp(button);
		let flag2 = false;
		switch (button) {
		case Buttons.A:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Space) && this.prevKeyInput.IsKeyUp(Keys.Space);
			break;
		case Buttons.B:
			flag2 = this.currKeyInput.IsKeyDown(Keys.B) && this.prevKeyInput.IsKeyUp(Keys.B);
			break;
		case Buttons.DPadLeft:
			flag = flag || (this.currInput.ThumbSticks.Left.X < -0.5 && this.prevInput.ThumbSticks.Left.X >= -0.5);
			flag2 = this.currKeyInput.IsKeyDown(Keys.Left) && this.prevKeyInput.IsKeyUp(Keys.Left);
			break;
		case Buttons.DPadRight:
			flag = flag || (this.currInput.ThumbSticks.Left.X > 0.5 && this.prevInput.ThumbSticks.Left.X <= 0.5);
			flag2 = this.currKeyInput.IsKeyDown(Keys.Right) && this.prevKeyInput.IsKeyUp(Keys.Right);
			break;
		case Buttons.DPadUp:
			flag = flag || (this.currInput.ThumbSticks.Left.Y > 0.5 && this.prevInput.ThumbSticks.Left.Y <= 0.5);
			flag2 = this.currKeyInput.IsKeyDown(Keys.Up) && this.prevKeyInput.IsKeyUp(Keys.Up);
			break;
		case Buttons.DPadDown:
			flag = flag || (this.currInput.ThumbSticks.Left.Y < -0.5 && this.prevInput.ThumbSticks.Left.Y >= -0.5);
			flag2 = this.currKeyInput.IsKeyDown(Keys.Down) && this.prevKeyInput.IsKeyUp(Keys.Down);
			break;
		case Buttons.Start:
			flag2 = this.currKeyInput.IsKeyDown(Keys.S) && this.prevKeyInput.IsKeyUp(Keys.S);
			break;
		}
		return flag || flag2;
	}

	IsButtonUp(button) {
		let flag = this.currInput.IsButtonUp(button);
		let flag2 = false;
		switch (button) {
		case Buttons.A:
			flag2 = this.currKeyInput.IsKeyUp(Keys.Space);
			break;
		case Buttons.B:
			flag2 = this.currKeyInput.IsKeyUp(Keys.B);
			break;
		case Buttons.DPadLeft:
			flag2 = this.currKeyInput.IsKeyUp(Keys.Left);
			break;
		case Buttons.DPadRight:
			flag2 = this.currKeyInput.IsKeyUp(Keys.Right);
			break;
		case Buttons.DPadUp:
			flag2 = this.currKeyInput.IsKeyUp(Keys.Up);
			break;
		case Buttons.DPadDown:
			flag2 = this.currKeyInput.IsKeyUp(Keys.Down);
			break;
		case Buttons.Start:
			flag2 = this.currKeyInput.IsKeyUp(Keys.S);
			break;
		}
		return flag || flag2;
	}

	IsButtonDown(button) {
		let flag = this.currInput.IsButtonDown(button);
		let flag2 = false;
		switch (button) {
		case Buttons.A:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Space);
			break;
		case Buttons.B:
			flag2 = this.currKeyInput.IsKeyDown(Keys.B);
			break;
		case Buttons.DPadLeft:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Left);
			break;
		case Buttons.DPadRight:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Right);
			break;
		case Buttons.DPadUp:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Up);
			break;
		case Buttons.DPadDown:
			flag2 = this.currKeyInput.IsKeyDown(Keys.Down);
			break;
		case Buttons.Start:
			flag2 = this.currKeyInput.IsKeyDown(Keys.S);
			break;
		}
		return flag || flag2;
	}
}

export class ItemSelectedEffect {
	particles_ = new Array(300).fill(null);
	itemVertices_ = Array.from({ length: 4 }, () => new Vector2());
	activeParticles_ = 0;
	particleDensity_ = 0;
	minStartScale_ = 0;
	maxStartScale_ = 0;
	minLifetime_ = 0;
	maxLifetime_ = 0;
	scaleRate_ = 0;
	speed_ = 0;
	acceleration_ = 0;

	$ctor() {
		this.minStartScale_ = 0.4;
		this.maxStartScale_ = 0.8;
		this.minLifetime_ = 0.2;
		this.maxLifetime_ = 0.5;
		this.scaleRate_ = 1.5;
		this.speed_ = 22;
		this.acceleration_ = 32;
		this.particleDensity_ = 10 / 153;
		for (let i = 0; i < this.particles_.length; i++) {
			switch (i % 6) {
			case 0:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(255, 255, 128));
				break;
			case 1:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(255, 255, 0));
				break;
			case 2:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(255, 128, 255));
				break;
			case 3:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(255, 0, 255));
				break;
			case 4:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(128, 255, 255));
				break;
			case 5:
				this.particles_[i] = new ItemSelectedParticle().$ctor(new Color(0, 255, 255));
				break;
			}
		}
		return this;
	}

	Update(dt) {
		for (let i = 0; i < this.particles_.length; i++) {
			this.particles_[i].Update(dt);
		}
		this.activeParticles_ = 0;
		for (let i = 0; i < 4; i++) {
			let num = ((Vector2.Distance(this.itemVertices_[i], this.itemVertices_[(i + 1) % 4]) * this.particleDensity_) | 0);
			for (let j = 0; j < num; j++) {
				if (!this.particles_[this.activeParticles_].visible_) {
					let position = Vector2.Lerp(this.itemVertices_[i], this.itemVertices_[(i + 1) % 4], j / num);
					let num2 = Global.RandomBetween(0, Math.PI * 2);
					let vector = new Vector2(Math.cos(num2), Math.sin(num2));
					let lifetime = Global.RandomBetween(this.minLifetime_, this.maxLifetime_);
					let startScale = Global.RandomBetween(this.minStartScale_, this.maxStartScale_);
					this.particles_[this.activeParticles_].Reset(position.c(), Vector2.mul(this.speed_, vector), Vector2.mul(this.acceleration_, vector), startScale, this.scaleRate_, lifetime);
				}
				this.activeParticles_++;
				if (this.activeParticles_ >= this.particles_.length) {
					return;
				}
			}
		}
	}

	SetItemVertices(itemRect) {
		this.itemVertices_[0] = new Vector2(itemRect.X, itemRect.Y);
		this.itemVertices_[1] = new Vector2(itemRect.X + itemRect.Width, itemRect.Y);
		this.itemVertices_[2] = new Vector2(itemRect.X + itemRect.Width, itemRect.Y + itemRect.Height);
		this.itemVertices_[3] = new Vector2(itemRect.X, itemRect.Y + itemRect.Height);
	}

	Draw(spriteBatch) {
		for (let i = 0; i < this.activeParticles_; i++) {
			this.particles_[i].Draw(spriteBatch);
		}
	}
}

export class ItemSelectedParticle {
	visible_ = false;
	position_ = new Vector2();
	velocity_ = new Vector2();
	acceleration_ = new Vector2();
	origin_ = new Vector2();
	scale_ = 0;
	scaleRate_ = 0;
	lifetime_ = 0;
	timeSinceStart_ = 0;
	rotation_ = 0;
	rotationRate_ = 0;
	color_ = new Color();
	colorIndex_ = 0;

	$ctor(color) {
		this.origin_ = new Vector2(16, 15);
		this.color_ = color;
		this.visible_ = false;
		this.rotationRate_ = Math.PI * 2;
		return this;
	}

	Update(dt) {
		if (this.visible_) {
			this.velocity_ = Vector2.add(this.velocity_, (Vector2.mul(this.acceleration_, dt)));
			this.position_ = Vector2.add(this.position_, (Vector2.mul(this.velocity_, dt)));
			this.scale_ -= this.scaleRate_ * dt;
			this.rotation_ = (this.rotation_ + this.rotationRate_ * dt) % (Math.PI * 2);
			this.timeSinceStart_ += dt;
			if (this.timeSinceStart_ > this.lifetime_ || this.position_.X < 0) {
				this.visible_ = false;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.visible_) {
			this.colorIndex_ = (this.colorIndex_ + 1) % 6;
			spriteBatch.Draw(Global.tunnelStar, this.position_, null, new Color(new Vector4(this.color_.ToVector3(), 0.9)), this.rotation_, this.origin_, this.scale_, SpriteEffects.None, 0);
		}
	}

	Reset(position, velocity, acceleration, startScale, scaleRate, lifetime) {
		this.position_ = position.c();
		this.velocity_ = velocity.c();
		this.acceleration_ = acceleration.c();
		this.scale_ = startScale;
		this.scaleRate_ = scaleRate;
		this.lifetime_ = startScale / scaleRate;
		this.timeSinceStart_ = 0;
		this.visible_ = true;
	}
}

export class KaraokeLyrics {
	visible_ = false;
	font_ = null;
	fontScale_ = 1;
	position_ = new Vector2(640, 86);
	highlightedColor_ = Color.White;
	nonHighlightedColor_ = new Color(new Vector4(0, 0, 0, 0.7));
	currentLineIndex_ = -1;
	lineProgress_ = 0;
	lineTimes_ = [10500, 13284, 14959, 17838, 21142, 23902, 26710, 29330, 43818, 49150, 54436, 59651, 64040, 67296, 69891, 71354, 75177, 76357, 77749, 79023, 80418, 81713, 83011, 111916, 114630, 116329, 119019, 122440, 125272, 127962, 130675, 133271, 134686, 135913, 137730, 140397, 143818, 145305, 146626, 149316, 152006, 154696, 158000, 160524];
	lineProgressRates_ = [0.59701496, 0.6349206, 0.5042864, 5 / 6, 0.7692308, 0.625, 0.71428573, 0.7692308, 0.34928396, 0.23832221, 0.28719127, 0.24727991, 40 / 117, 0.41511002, 0.770416, 0.42680326, 1, 1, 1, 1, 1, 1, 5 / 6, 0.59701496, 0.6349206, 0.5042864, 5 / 6, 0.7692308, 0.625, 0.71428573, 0.7692308, 1, 1, 0.7692308, 0.6349206, 0.5042864, 5 / 6, 5 / 6, 0.7692308, 0.71428573, 0.7692308, 0.33636057, 0.44622937, 0.34447122];
	lines_ = ["Hungry for your love", "Hungry for your love", "Youre a taste of heaven", "I kissed a star", "Craving for your love", "Just cant get enough", "Feed me more", "Let it pour", "Ive never felt this way before", "I have this appetite for more of you", "I feel the world has carved a special place for me", "And since Ive laid my eyes on you its been a dream", "Theres something burning deep inside", "Its growing stronger I cant hide", "Its taking over", "I cant fight it", "You pick me up", "You bring me down", "Cant feel my feet", "Im off the ground", "No gravity", "In love Ive found", "Dont wanna come down", "Hungry for your love", "Hungry for your love", "Youre a taste of heaven", "I kissed a star", "Craving for your love", "Just cant get enough", "Feed me more", "Let it pour", "Hungry for you", "Hungry for you", "Hungry for your love", "Youre a taste of heaven", "I kissed a star", "Craving for you", "Craving for you", "Craving for your love", "Feed me more", "Let it pour", "You make me wanna touch the sky", "And Im soaring flying high", "When Im with you the sun is shining"];

	get CurrentLine() {
		if (this.currentLineIndex_ > -1) {
			return this.lines_[this.currentLineIndex_];
		}
		return "";
	}

	$ctor() {
		this.font_ = Global.spriteFont;
		return this;
	}

	Update(dt, elapsedMilliseconds) {
		if (this.visible_) {
			if (this.currentLineIndex_ > -1) {
				this.lineProgress_ += this.lineProgressRates_[this.currentLineIndex_] * dt;
			}
			if (this.lineTimes_.length > this.currentLineIndex_ + 1 && this.lineTimes_[this.currentLineIndex_ + 1] < elapsedMilliseconds) {
				this.lineProgress_ = 0;
				this.currentLineIndex_++;
			}
			if (this.currentLineIndex_ == this.lineTimes_.length - 1 && this.lineProgress_ > 2) {
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (this.visible_) {
			if (this.lineProgress_ <= 1) {
				let num = ((this.lineProgress_ * this.CurrentLine.length) | 0);
				let text = this.CurrentLine.substr(0, num);
				let text2 = this.CurrentLine.substr(num, this.CurrentLine.length - num);
				let vector = this.font_.MeasureString(this.CurrentLine);
				let vector2 = this.font_.MeasureString(text);
				spriteBatch.DrawString(this.font_, text, Vector2.add(this.position_, new Vector2((-vector.X) / 2, 0 * vector.Y / 2)), this.highlightedColor_, 0, Vector2.Zero, this.fontScale_, SpriteEffects.None, 0);
				spriteBatch.DrawString(this.font_, text2, Vector2.add(this.position_, new Vector2(vector2.X - vector.X / 2, 0 * vector.Y / 2)), this.nonHighlightedColor_, 0, Vector2.Zero, this.fontScale_, SpriteEffects.None, 0);
			} else if (this.lineProgress_ < 1.6) {
				let vector = this.font_.MeasureString(this.CurrentLine);
				spriteBatch.DrawString(this.font_, this.CurrentLine, this.position_, this.highlightedColor_, 0, new Vector2(vector.X / 2, 0), this.fontScale_, SpriteEffects.None, 0);
			}
		}
	}

	TurnOn() {
		this.visible_ = true;
		this.currentLineIndex_ = -1;
		this.lineProgress_ = 0;
	}

	TurnOff() {
		this.visible_ = false;
	}
}

export class Laser {
	active = false;
	position = new Vector2();
	dimensions = new Vector2(Vector2.Distance(Vector2.Zero, new Vector2(1280, 720)), 2);
	rotations = new Array(5).fill(0);
	rotationPrimer = [-2, -1, 0, 1, 2];
	rotationSpeeds = new Array(5).fill(0);
	RDt = 0;
	color = new Color();

	$ctor(_position, _color) {
		this.position = _position.c();
		this.color = _color;
		this.Reset();
		return this;
	}

	Update(dt) {
		if (!this.active) {
			return;
		}
		this.RDt += dt;
		if (this.RDt > Global.BPM) {
			this.Reset();
			return;
		}
		for (let i = 0; i < this.rotations.length; i++) {
			this.rotations[i] += this.rotationSpeeds[i] * dt;
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			let array = this.rotations;
			for (const rotation of array) {
				this.DrawLine(spriteBatch, rotation);
			}
		}
	}

	DrawLine(spriteBatch, rotation) {
		spriteBatch.Draw(Global.pixel, new Rectangle((this.position.X | 0), (this.position.Y | 0), (this.dimensions.X | 0), (this.dimensions.Y | 0)), null, this.color, rotation, Vector2.Zero, SpriteEffects.None, 0);
	}

	Set(_position, _color) {
		this.position = _position.c();
		this.color = _color;
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}

	Reset() {
		let num = Global.RandomBetween(0.1, 0.9) * Math.PI;
		let num2 = Global.RandomBetween(0.1, 0.3) * (Global.Random.Next(2) * 2 - 1);
		for (let i = 0; i < this.rotations.length; i++) {
			this.rotations[i] = num;
			this.rotationSpeeds[i] = num2 * this.rotationPrimer[i];
		}
		this.RDt = 0;
	}
}

export class Light {
	active = false;
	position = new Vector2();
	velocity = new Vector2();
	smoothRotation = true;
	rotation = 0;
	rotationVelocity = 0;
	rotationUpper = 0;
	rotationLower = 0;
	rotationList = null;
	rotationIndex = 0;
	eventTimer_ = 0;
	currEvent_ = 0;
	eventTimes_ = null;
	smoothHue = true;
	hue = 0;
	hueChange = 0;
	hueUpper = 0;
	hueLower = 0;
	hueList = null;
	hueIndex = 0;
	hueDt = 0;
	HDt = 0;

	$ctor(_position, _velocity) {
		this.position = _position.c();
		this.velocity = _velocity.c();
		return this;
	}

	Update(dt) {
		if (!this.active) {
			return;
		}
		this.HDt += dt;
		this.eventTimer_ += dt;
		this.position = Vector2.add(this.position, (Vector2.mul(this.velocity, dt)));
		if (this.position.X < 150 || this.position.X > 1130) {
			this.velocity.X = -this.velocity.X;
			this.position.X += this.velocity.X * dt;
		}
		if (this.position.Y < 150 || this.position.Y > 570) {
			this.velocity.Y = -this.velocity.Y;
			this.position.Y += this.velocity.Y * dt;
		}
		if (this.smoothRotation) {
			this.rotation += this.rotationVelocity * dt;
			if (this.rotation > this.rotationUpper) {
				this.rotation = this.rotationUpper;
				this.rotationVelocity = -this.rotationVelocity;
			}
			if (this.rotation < this.rotationLower) {
				this.rotation = this.rotationLower;
				this.rotationVelocity = -this.rotationVelocity;
			}
		} else if (this.eventTimes_.length == 1 && this.eventTimer_ > this.eventTimes_[this.currEvent_]) {
			this.rotationIndex = (this.rotationIndex + 1) % this.rotationList.length;
			this.rotation = this.rotationList[this.rotationIndex];
			this.eventTimer_ = 0;
		} else if (this.currEvent_ < this.eventTimes_.length && this.eventTimer_ > this.eventTimes_[this.currEvent_]) {
			this.rotationIndex = (this.rotationIndex + 1) % this.rotationList.length;
			this.rotation = this.rotationList[this.rotationIndex];
			this.hueIndex = (this.hueIndex + 1) % this.hueList.length;
			this.hue = this.hueList[this.hueIndex];
			this.currEvent_++;
		}
		if (this.smoothHue) {
			this.hue += this.hueChange * dt;
			if (this.hue > this.hueUpper) {
				this.hue = this.hueUpper;
				this.hueChange = -this.hueChange;
			}
			if (this.hue < this.hueLower) {
				this.hue = this.hueLower;
				this.hueChange = -this.hueChange;
			}
		} else if (this.HDt > this.hueDt) {
			this.HDt = 0;
			this.hueIndex = (this.hueIndex + 1) % this.hueList.length;
			this.hue = this.hueList[this.hueIndex];
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.lightEffect, this.position, null, Light.GetColor(this.hue), this.rotation, new Vector2(187, 66), 1, SpriteEffects.None, 0);
		}
	}

	ResetPosition(_position, _velocity) {
		this.position = _position.c();
		this.velocity = _velocity.c();
	}

	ResetVelocity(_velocity) {
		this.velocity = _velocity.c();
	}

	Reset(_rotation, _hue) {
		this.rotation = _rotation;
		this.hue = _hue;
		this.rotationIndex = 0;
		this.currEvent_ = 0;
		this.hueIndex = 0;
		this.eventTimer_ = 0;
		this.HDt = 0;
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}

	SetRotationBehavior(_smoothRotation, _rotationList, _eventTimes, _rotationVelocity, _rotationLower, _rotationUpper) {
		this.smoothRotation = _smoothRotation;
		if (_smoothRotation) {
			this.Reset(_rotationLower, this.hue);
			this.rotationVelocity = _rotationVelocity;
			this.rotationUpper = _rotationUpper;
			this.rotationLower = _rotationLower;
		} else {
			this.Reset(_rotationList[0], this.hue);
			this.rotationList = new Array(_rotationList.length).fill(0);
			this.rotationList = _rotationList;
			this.eventTimes_ = _eventTimes;
		}
	}

	SetHueBehavior(_smoothHue, _hueList, _hueDt, _hueChange, _hueLower, _hueUpper) {
		this.smoothHue = _smoothHue;
		if (_smoothHue) {
			this.Reset(this.rotation, _hueLower);
			this.hueChange = _hueChange;
			this.hueUpper = _hueUpper;
			this.hueLower = _hueLower;
		} else {
			this.Reset(this.rotation, _hueList[0]);
			this.hueList = new Array(_hueList.length).fill(0);
			this.hueList = _hueList;
			this.hueDt = _hueDt;
		}
	}

	ContinueLights(_eventTimes) {
		this.eventTimes_ = _eventTimes;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
	}

	static GetColor(hue) {
		let one = Vector3.One;
		if (hue < 0) {
			return new Color(new Vector4(Color.White.ToVector3(), 0));
		}
		if (hue <= 60) {
			one.X = 1;
			one.Y = hue / 60;
			one.Z = 0;
		} else if (hue <= 120) {
			one.Y = 1;
			one.X = 2 - hue / 60;
			one.Z = 0;
		} else if (hue <= 180) {
			one.Y = 1;
			one.Z = hue / 60 - 2;
			one.X = 0;
		} else if (hue <= 240) {
			one.Z = 1;
			one.Y = 4 - hue / 60;
			one.X = 0;
		} else if (hue <= 300) {
			one.Z = 1;
			one.X = hue / 60 - 4;
			one.Y = 0;
		} else {
			one.X = 1;
			one.Z = 6 - hue / 60;
			one.Y = 0;
		}
		return new Color(one);
	}
}

export class LyricEffect {
	actives_ = new Array(3).fill(false);
	positions_ = Array.from({ length: 3 }, () => new Vector2());
	lyricTimes_ = new Array(3).fill(0);
	lyricTimers_ = new Array(3).fill(0);
	rotations_ = new Array(3).fill(0);
	rotationRate_ = 0;
	lyricRectangles_ = [new Rectangle(0, 0, 179, 153), new Rectangle(179, 0, 164, 153), new Rectangle(343, 0, 179, 153)];

	$ctor() { return this; }

	Update(dt) {
		for (let i = 0; i < 3; i++) {
			this.rotations_[i] += this.rotationRate_ * dt;
			this.lyricTimers_[i] += dt;
			if (this.lyricTimers_[i] > this.lyricTimes_[i]) {
				this.actives_[i] = false;
			}
		}
	}

	Draw(spriteBatch) {
		for (let i = 0; i < 3; i++) {
			if (this.actives_[i]) {
				spriteBatch.Draw(Global.feelWantTouch, this.positions_[i], this.lyricRectangles_[i], Color.White, this.rotations_[i], new Vector2((this.lyricRectangles_[i].Width / 2 | 0), (this.lyricRectangles_[i].Height / 2 | 0)), (this.lyricTimes_[i] - this.lyricTimers_[i]) / this.lyricTimes_[i], SpriteEffects.None, 0);
			}
		}
	}

	TurnOn(lyricIndex) {
		this.actives_[lyricIndex] = true;
		this.lyricTimers_[lyricIndex] = 0;
		this.lyricTimes_[lyricIndex] = 2;
		this.positions_[lyricIndex] = new Vector2(213 + lyricIndex * 426, 360);
		this.rotations_[lyricIndex] = 0;
		this.rotationRate_ = Math.PI * 4 / this.lyricTimes_[lyricIndex];
	}

	TurnOff() {
		for (let i = 0; i < 3; i++) {
			this.actives_[i] = false;
		}
	}
}

export class MeatToMouth {
	active_ = false;
	meatPositions_ = Array.from({ length: 20 }, () => new Vector2());
	meatRotations_ = new Array(20).fill(0);
	meatVelocities_ = Array.from({ length: 20 }, () => new Vector2());
	meatRotationRates_ = [2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 4, 6];
	meatIndexes_ = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5, 4, 3];
	meatRects_ = [new Rectangle(0, 0, 64, 94), new Rectangle(64, 0, 34, 20), new Rectangle(64, 20, 25, 33), new Rectangle(98, 0, 69, 76), new Rectangle(167, 0, 90, 80), new Rectangle(257, 0, 108, 95)];
	mouth_ = null;
	mouthPosition_ = new Vector2(1220, 360);

	$ctor() {
		this.mouth_ = new AnimatedSpriteA().$ctor(Global.mouth);
		this.mouth_.SetAnimation(new Rectangle(0, 0, 216, 293), 10, 0.05);
		return this;
	}

	Update(dt) {
		if (!this.active_) {
			return;
		}
		for (let i = 0; i < this.meatPositions_.length; i++) {
			this.meatPositions_[i] = Vector2.add(this.meatPositions_[i], (Vector2.mul(this.meatVelocities_[i], dt)));
			this.meatRotations_[i] += this.meatRotationRates_[i] * dt;
			if (this.meatPositions_[i].X > 1250) {
				this.ResetMeat(i);
			}
		}
		this.mouth_.Update$AnimatedSpriteA(dt);
	}

	ResetMeat(index) {
		this.meatVelocities_[index] = new Vector2(Global.RandomBetween(600, 1000), Global.RandomBetween(-400, 400));
		this.meatPositions_[index].X = -150;
		let num = (this.mouthPosition_.X - this.meatPositions_[index].X) / this.meatVelocities_[index].X;
		this.meatPositions_[index].Y = this.mouthPosition_.Y - this.meatVelocities_[index].Y * num;
	}

	Draw(spriteBatch) {
		if (this.active_) {
			for (let i = 0; i < this.meatPositions_.length; i++) {
				spriteBatch.Draw(Global.meatsToMouth, this.meatPositions_[i], this.meatRects_[this.meatIndexes_[i]], Color.White, this.meatRotations_[i], new Vector2((this.meatRects_[this.meatIndexes_[i]].Width / 2 | 0), (this.meatRects_[this.meatIndexes_[i]].Height / 2 | 0)), 1, SpriteEffects.None, 0);
			}
			this.mouth_.Draw$AnimatedSpriteA(spriteBatch, this.mouthPosition_.c(), 0, 1, Color.White, SpriteEffects.FlipHorizontally);
		}
	}

	TurnOn() {
		this.active_ = true;
		for (let i = 0; i < this.meatPositions_.length; i++) {
			this.ResetMeat(i);
		}
	}

	TurnOff() {
		this.active_ = false;
	}
}

export class Menu {
	menuItems_ = null;
	index_ = 0;
	horizontal_ = false;

	$ctor(horizontal) {
		this.horizontal_ = horizontal;
		this.menuItems_ = [];
		return this;
	}

	AddMenuItem(menuItem) {
		this.menuItems_.push(menuItem);
	}

	Update$Menu(dt, currInput) {
		for (let i = 0; i < this.menuItems_.length; i++) {
			this.menuItems_[i].Update(dt, i == this.index_);
		}
		this.SetItemVertices();
		Global.itemSelectedEffect.Update(dt);
		if (this.horizontal_) {
			if (currInput.IsButtonPressed(Buttons.DPadRight) && this.index_ + 1 < this.menuItems_.length) {
				this.index_++;
			}
			if (currInput.IsButtonPressed(Buttons.DPadLeft) && this.index_ > 0) {
				this.index_--;
			}
		} else {
			if (currInput.IsButtonPressed(Buttons.DPadDown) && this.index_ + 1 < this.menuItems_.length) {
				this.index_++;
			}
			if (currInput.IsButtonPressed(Buttons.DPadUp) && this.index_ > 0) {
				this.index_--;
			}
		}
	}

	SetItemVertices() {
		if (this.index_ < this.menuItems_.length) {
			Global.itemSelectedEffect.SetItemVertices(this.menuItems_[this.index_].CollisionRect);
		}
	}

	Draw$Menu(spriteBatch) {
		for (let i = 0; i < this.menuItems_.length; i++) {
			this.menuItems_[i].Draw(spriteBatch);
		}
		Global.itemSelectedEffect.Draw(spriteBatch);
	}
}

export class CatSelectMenu extends Menu {
	lastGameState = 0;
	currentCat = 0;
	numCats_ = [5, 4, 4, 4, 3];
	startCatIndex_ = [0, 5, 9, 13, 17];
	catNames_ = ["JetPack Kitteh", "Byarf Kitteh", "Butterfly Kitteh", "Dream Kitteh", "Mermaid Kitteh", "Baby Kitteh", "Love Kitteh", "Angel Kitteh", "Death Kitteh", "Bat Kitteh", "Fire Kitteh", "Rock Kitteh", "Dragon Kitteh", "Steak Kitteh", "Bacon Kitteh", "HotDog Kitteh", "Burger Kitteh", "Alien Kitteh", "Grin Kitteh", "MC Kitteh"];
	lockedNames_ = ["Unlocked in\n Full Mode", "Unlocked at\n  40,000 P", "Unlocked at\n  60,000 P", "Unlocked at\n  80,000 P"];

	get LastGameState() {
		return this.lastGameState;
	}

	$ctor() {
		super.$ctor(true);
		this.SetCats(0);
		return this;
	}

	Update$CatSelectMenu(dt, currInput, gameState, currentLevel, scoreSystem) {
		this.SetCats(currentLevel);
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.A)) {
			switch (this.index_) {
			case 1:
				switch (currentLevel) {
				case 0:
					if (Global.IsTrialMode) {
						return;
					}
					break;
				case 1:
					if (!scoreSystem.cloudFortyUnlocked) {
						return;
					}
					break;
				case 2:
					if (!scoreSystem.lavaFortyUnlocked) {
						return;
					}
					break;
				case 3:
					if (!scoreSystem.meatFortyUnlocked) {
						return;
					}
					break;
				case 4:
					if (!scoreSystem.ronFortyUnlocked) {
						return;
					}
					break;
				}
				break;
			case 2:
				switch (currentLevel) {
				case 0:
					if (!scoreSystem.seaFortyUnlocked) {
						return;
					}
					break;
				case 1:
					if (!scoreSystem.cloudSixtyUnlocked) {
						return;
					}
					break;
				case 2:
					if (!scoreSystem.lavaSixtyUnlocked) {
						return;
					}
					break;
				case 3:
					if (!scoreSystem.meatSixtyUnlocked) {
						return;
					}
					break;
				case 4:
					if (!scoreSystem.ronSixtyUnlocked) {
						return;
					}
					break;
				}
				break;
			case 3:
				switch (currentLevel) {
				case 0:
					if (!scoreSystem.seaSixtyUnlocked) {
						return;
					}
					break;
				case 1:
					if (!scoreSystem.cloudEightyUnlocked) {
						return;
					}
					break;
				case 2:
					if (!scoreSystem.lavaEightyUnlocked) {
						return;
					}
					break;
				case 3:
					if (!scoreSystem.meatEightyUnlocked) {
						return;
					}
					break;
				case 4:
					if (!scoreSystem.ronEightyUnlocked) {
						return;
					}
					break;
				}
				break;
			case 4:
				if (!scoreSystem.seaEightyUnlocked) {
					return;
				}
				break;
			}
			Global.PlayCatSound();
			this.currentCat = this.startCatIndex_[currentLevel] + this.index_;
			this.index_ = 0;
			gameState.v = GameState.PLAY;
		}
		if (currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			this.index_ = 0;
			gameState.v = this.lastGameState;
		}
	}

	SetCats(currentLevel) {
		if (this.menuItems_.length != this.numCats_[currentLevel]) {
			this.menuItems_.length = 0;
			for (let i = 0; i < this.numCats_[currentLevel]; i++) {
				this.menuItems_.push(new MenuItem().$ctor(Global.selectCatTex, new Rectangle(0, 0, 0, 0), new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 240)));
			}
		}
		for (let i = 0; i < this.numCats_[currentLevel]; i++) {
			this.menuItems_[i].SetTexRect(new Rectangle((this.startCatIndex_[currentLevel] + i) % 5 * 242, 722 + ((this.startCatIndex_[currentLevel] + i) / 5 | 0) * 240, 240, 238));
		}
	}

	Draw$CatSelectMenu(spriteBatch, currentLevel, scoreSystem) {
		this.DrawBackground(spriteBatch, currentLevel);
		this.Draw$Menu(spriteBatch);
		this.DrawForeground(spriteBatch, currentLevel, scoreSystem);
	}

	DrawBackground(spriteBatch, currentLevel) {
		spriteBatch.Draw(Global.selectCatTex, Vector2.Zero, new Rectangle(0, 0, 1280, 118), Color.White);
		spriteBatch.Draw(Global.selectCatTex, new Vector2(0, 428), new Rectangle(0, 428, 1280, 292), Color.White);
	}

	DrawForeground(spriteBatch, currentLevel, scoreSystem) {
		let scale = 1;
		if (currentLevel == 0) {
			scale = 0.85;
		}
		for (let i = 0; i < this.numCats_[currentLevel]; i++) {
			spriteBatch.DrawString(Global.menuFont, this.catNames_[this.startCatIndex_[currentLevel] + i], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]) - 1.5, 389.5), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(this.catNames_[this.startCatIndex_[currentLevel] + i]), 2), scale, SpriteEffects.None, 0);
			spriteBatch.DrawString(Global.menuFont, this.catNames_[this.startCatIndex_[currentLevel] + i], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 388), Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.catNames_[this.startCatIndex_[currentLevel] + i]), 2), scale, SpriteEffects.None, 0);
			let flag = false;
			if (i == 1 && this.numCats_[currentLevel] == 5) {
				flag = Global.IsTrialMode;
			}
			if ((i == 2 && this.numCats_[currentLevel] == 5) || (i == 1 && this.numCats_[currentLevel] == 4) || (i == 1 && this.numCats_[currentLevel] == 3)) {
				switch (currentLevel) {
				case 0:
					flag = !scoreSystem.seaFortyUnlocked;
					break;
				case 1:
					flag = !scoreSystem.cloudFortyUnlocked;
					break;
				case 2:
					flag = !scoreSystem.lavaFortyUnlocked;
					break;
				case 3:
					flag = !scoreSystem.meatFortyUnlocked;
					break;
				case 4:
					flag = !scoreSystem.ronFortyUnlocked;
					break;
				}
			}
			if ((i == 3 && this.numCats_[currentLevel] == 5) || (i == 2 && this.numCats_[currentLevel] == 4) || (i == 2 && this.numCats_[currentLevel] == 3)) {
				switch (currentLevel) {
				case 0:
					flag = !scoreSystem.seaSixtyUnlocked;
					break;
				case 1:
					flag = !scoreSystem.cloudSixtyUnlocked;
					break;
				case 2:
					flag = !scoreSystem.lavaSixtyUnlocked;
					break;
				case 3:
					flag = !scoreSystem.meatSixtyUnlocked;
					break;
				case 4:
					flag = !scoreSystem.ronSixtyUnlocked;
					break;
				}
			}
			if ((i == 4 && this.numCats_[currentLevel] == 5) || (i == 3 && this.numCats_[currentLevel] == 4) || (i == 3 && this.numCats_[currentLevel] == 3)) {
				switch (currentLevel) {
				case 0:
					flag = !scoreSystem.seaEightyUnlocked;
					break;
				case 1:
					flag = !scoreSystem.cloudEightyUnlocked;
					break;
				case 2:
					flag = !scoreSystem.lavaEightyUnlocked;
					break;
				case 3:
					flag = !scoreSystem.meatEightyUnlocked;
					break;
				case 4:
					flag = !scoreSystem.ronEightyUnlocked;
					break;
				}
			}
			if (flag) {
				spriteBatch.Draw(Global.selectCatTex, new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 240), new Rectangle(0, 1682, 240, 240), Color.White, 0, new Vector2(120, 120), 1, SpriteEffects.None, 0);
				if (i == 1 && this.numCats_[currentLevel] == 5) {
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[0], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]) - 1.5, 433.5), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[0]), 2), scale, SpriteEffects.None, 0);
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[0], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 432), Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[0]), 2), scale, SpriteEffects.None, 0);
				}
				if ((i == 2 && this.numCats_[currentLevel] == 5) || (i == 1 && this.numCats_[currentLevel] == 4) || (i == 1 && this.numCats_[currentLevel] == 3)) {
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[1], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]) - 1.5, 433.5), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[1]), 2), scale, SpriteEffects.None, 0);
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[1], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 432), Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[1]), 2), scale, SpriteEffects.None, 0);
				}
				if ((i == 3 && this.numCats_[currentLevel] == 5) || (i == 2 && this.numCats_[currentLevel] == 4) || (i == 2 && this.numCats_[currentLevel] == 3)) {
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[2], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]) - 1.5, 433.5), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[2]), 2), scale, SpriteEffects.None, 0);
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[2], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 432), Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[2]), 2), scale, SpriteEffects.None, 0);
				}
				if ((i == 4 && this.numCats_[currentLevel] == 5) || (i == 3 && this.numCats_[currentLevel] == 4) || (i == 3 && this.numCats_[currentLevel] == 3)) {
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[3], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]) - 1.5, 433.5), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[3]), 2), scale, SpriteEffects.None, 0);
					spriteBatch.DrawString(Global.menuFont, this.lockedNames_[3], new Vector2((i + 0.5) * (1280 / this.numCats_[currentLevel]), 432), Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.lockedNames_[3]), 2), scale, SpriteEffects.None, 0);
				}
			}
		}
	}

	getCurrentCat() {
		return this.currentCat;
	}

	SetLastGameState(gameState) {
		this.lastGameState = gameState;
	}
}

export class CreditsMenu extends Menu {
	scrollRate_ = 0;
	scrollProgress_ = 0;
	scrollRectangle_ = new Rectangle();
	scrollPosition_ = new Vector2();

	$ctor() {
		super.$ctor(false);
		this.AddMenuItem(new MenuItem().$ctor(Global.creditsTex, new Rectangle(0, 1450, 259, 60), new Vector2(1039.5, 630)));
		this.scrollRate_ = 0.05;
		this.scrollProgress_ = 0;
		this.scrollRectangle_ = new Rectangle(1282, 0, 774, 0);
		this.scrollPosition_ = new Vector2(253, 720);
		return this;
	}

	Update$CreditsMenu(dt, currInput, gameState) {
		this.scrollProgress_ += this.scrollRate_ * dt;
		let num = this.scrollProgress_ * 1510;
		if (num > 720) {
			if (num > 1510) {
				let num2 = 2230 - num;
				if (num2 > 0) {
					this.scrollRectangle_ = new Rectangle(1282, ((1510 - num2) | 0), 774, (num2 | 0));
					this.scrollPosition_ = new Vector2(this.scrollPosition_.X, 0);
				} else {
					this.scrollProgress_ = 0;
					this.scrollPosition_ = new Vector2(this.scrollPosition_.X, 720);
					this.scrollRectangle_ = new Rectangle(1282, 0, 774, 0);
				}
			} else {
				this.scrollRectangle_ = new Rectangle(1282, ((num - 720) | 0), 774, 720);
			}
		} else {
			this.scrollRectangle_ = new Rectangle(1282, 0, 774, (num | 0));
			this.scrollPosition_ = new Vector2(this.scrollPosition_.X, 720 - num);
		}
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.A) || currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			gameState.v = GameState.OPTIONS;
		}
	}

	Draw$CreditsMenu(spriteBatch) {
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.creditsTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
		spriteBatch.Draw(Global.creditsTex, this.scrollPosition_, this.scrollRectangle_, Color.White);
		spriteBatch.Draw(Global.creditsTex, Vector2.Zero, new Rectangle(0, 722, 1280, 720), Color.White);
	}
}

export class LeaderboardsMenu extends Menu {
	lastGameState = GameState.MAIN_MENU;

	$ctor() {
		super.$ctor(false);
		this.AddMenuItem(new MenuItem().$ctor(Global.leaderboardTex, new Rectangle(0, 722, 173, 40), new Vector2(1086.5, 654)));
		return this;
	}

	Update$LeaderboardsMenu(dt, currInput, gameState) {
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.A) || currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			gameState.v = this.lastGameState;
		}
	}

	Draw$LeaderboardsMenu(spriteBatch, scoreSystem) {
		this.DrawBackground(spriteBatch);
		this.Draw$Menu(spriteBatch);
		scoreSystem.DrawAllScores(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.leaderboardTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
	}

	SetLastGameState(gameState) {
		this.lastGameState = gameState;
	}
}

export class MainMenu extends Menu {
	canBuyGame = false;
	shineRotation = 0;
	titleAnimFrame = 0;
	titleAnimTime = 0;
	titleAnimTimer = 0;
	titleAnimNumFrames = 0;
	catAnimFrame = 0;
	catAnimTime = 0;
	catAnimTimer = 0;
	catAnimNumFrames = 0;
	starPositions = Array.from({ length: 13 }, () => new Vector2());
	starRotations = new Array(13).fill(0);
	starScales = new Array(13).fill(0);
	starScaleInfos = Array.from({ length: 13 }, () => new Vector2());
	starScaleRates = new Array(13).fill(0);

	$ctor() {
		super.$ctor(true);
		this.shineRotation = 2.3177972;
		this.titleAnimFrame = 0;
		this.titleAnimTime = 1 / 30;
		this.titleAnimTimer = 0;
		this.titleAnimNumFrames = 20;
		this.catAnimFrame = 0;
		this.catAnimTime = 1 / 30;
		this.catAnimTimer = 0;
		this.catAnimNumFrames = 9;
		this.starPositions[0] = new Vector2(90, 148);
		this.starPositions[1] = new Vector2(224, 58);
		this.starPositions[2] = new Vector2(420, -6);
		this.starPositions[3] = new Vector2(370, 74);
		this.starPositions[4] = new Vector2(506, 40);
		this.starPositions[5] = new Vector2(666, 80);
		this.starPositions[6] = new Vector2(766, 28);
		this.starPositions[7] = new Vector2(1002, -4);
		this.starPositions[8] = new Vector2(1144, 50);
		this.starPositions[9] = new Vector2(1020, 94);
		this.starPositions[10] = new Vector2(1156, 202);
		this.starPositions[11] = new Vector2(1068, 216);
		this.starPositions[12] = new Vector2(1202, 286);
		this.starRotations[0] = 0.523599;
		this.starRotations[1] = 0.349066;
		this.starRotations[2] = 0.087266;
		this.starRotations[3] = 0;
		this.starRotations[4] = 0.314159;
		this.starRotations[5] = 0.575959;
		this.starRotations[6] = 0.523599;
		this.starRotations[7] = 0.5236;
		this.starRotations[8] = -0.2618;
		this.starRotations[9] = 0.36652;
		this.starRotations[10] = 0.31416;
		this.starRotations[11] = 0.5236;
		this.starRotations[12] = 0.13963;
		this.starScales[0] = 0.6;
		this.starScales[1] = 0.766;
		this.starScales[2] = 0.68;
		this.starScales[3] = 1;
		this.starScales[4] = 0.933;
		this.starScales[5] = 0.77;
		this.starScales[6] = 0.47;
		this.starScales[7] = 0.572;
		this.starScales[8] = 0.755;
		this.starScales[9] = 0.852;
		this.starScales[10] = 0.441;
		this.starScales[11] = 0.608;
		this.starScales[12] = 0.458;
		this.starScaleInfos[0] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[1] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[2] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[3] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[4] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[5] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[6] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[7] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[8] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[9] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[10] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[11] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleInfos[12] = new Vector2(Global.RandomBetween(0, 0.4), Global.RandomBetween(0.6, 1));
		this.starScaleRates[0] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[1] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[2] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[3] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[4] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[5] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[6] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[7] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[8] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[9] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[10] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[11] = Global.RandomBetween(1.25, 2.5);
		this.starScaleRates[12] = Global.RandomBetween(1.25, 2.5);
		return this;
	}

	Update$MainMenu(dt, currInput, gameState) {
		this.UpdateBackground(dt);
		this.Update$Menu(dt, currInput);
		if (!currInput.IsButtonPressed(Buttons.A)) {
			return;
		}
		Global.PlayCatSound();
		switch (this.index_) {
		case 0:
			this.index_ = 0;
			gameState.v = GameState.STAGE_SELECT;
			break;
		case 1:
			this.index_ = 0;
			gameState.v = GameState.OPTIONS;
			break;
		case 2:
			this.index_ = 0;
			gameState.v = GameState.LEADERBOARDS;
			break;
		case 3:
			if (this.canBuyGame) {
				if (Global.IsTrialMode && Global.CanBuyGame()) {
					Guide.ShowMarketplace(Global.playerIndex);
				}
			} else {
				gameState.v = GameState.EXIT;
			}
			break;
		case 4:
			gameState.v = GameState.EXIT;
			break;
		}
	}

	UpdateBackground(dt) {
		this.shineRotation += 0.464 * dt;
		this.titleAnimTimer += dt;
		if (this.titleAnimTimer > this.titleAnimTime) {
			this.titleAnimFrame = (this.titleAnimFrame + 1) % this.titleAnimNumFrames;
			this.titleAnimTimer = 0;
		}
		this.catAnimTimer += dt;
		if (this.catAnimTimer > this.catAnimTime) {
			this.catAnimFrame = (this.catAnimFrame + 1) % this.catAnimNumFrames;
			this.catAnimTimer = 0;
		}
		for (let i = 0; i < this.starPositions.length; i++) {
			this.starScales[i] += this.starScaleRates[i] * dt;
			if (this.starScales[i] < this.starScaleInfos[i].X) {
				this.starScales[i] = this.starScaleInfos[i].X;
				this.starScaleRates[i] = -this.starScaleRates[i];
			} else if (this.starScales[i] > this.starScaleInfos[i].Y) {
				this.starScales[i] = this.starScaleInfos[i].Y;
				this.starScaleRates[i] = -this.starScaleRates[i];
			}
		}
	}

	Draw$MainMenu(spriteBatch) {
		if (Global.IsTrialMode) {
			this.canBuyGame = Global.CanBuyGame();
		} else {
			this.canBuyGame = false;
		}
		if (this.canBuyGame && (this.menuItems_.length == 4 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1134, 722, 169, 42), new Vector2(204, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1134, 766, 284, 42), new Vector2(450, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1132, 810, 211, 42), new Vector2(718, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1132, 854, 126, 43), new Vector2(907, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1132, 899, 156, 42), new Vector2(1068, 600)));
			this.SetItemVertices();
		}
		if (!this.canBuyGame && (this.menuItems_.length == 5 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1134, 722, 169, 42), new Vector2(207, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1134, 766, 284, 42), new Vector2(505, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1132, 810, 211, 42), new Vector2(824, 600)));
			this.AddMenuItem(new MenuItem().$ctor(Global.mainTex, new Rectangle(1132, 899, 156, 42), new Vector2(1080, 600)));
			this.SetItemVertices();
		}
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.mainTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
		spriteBatch.Draw(Global.mainCircleTex, new Vector2(820, 288), null, Color.White, this.shineRotation, new Vector2(927, 927), 1, SpriteEffects.None, 0);
		spriteBatch.Draw(Global.mainTex, new Vector2(74, 0), new Rectangle(0, 720, 1132, 489), Color.White);
		spriteBatch.Draw(Global.mainCatTex, new Vector2(820, 288), new Rectangle(this.catAnimFrame % 3 * 445, (this.catAnimFrame / 3 | 0) * 319 + 1, 445, 318), Color.White, 0, new Vector2(222.5, 159.5), 1, SpriteEffects.None, 0);
		spriteBatch.Draw(Global.mainTitleTex, new Vector2(200, 222), new Rectangle(this.titleAnimFrame % 4 * 816, (this.titleAnimFrame / 4 | 0) * 320, 816, 320), Color.White);
		for (let i = 0; i < this.starPositions.length; i++) {
			spriteBatch.Draw(Global.mainStarTex, this.starPositions[i], null, Color.White, this.starRotations[i], new Vector2(20.5, 20), this.starScales[i], SpriteEffects.None, 0);
		}
	}
}

export class MenuItem {
	texture_ = null;
	texRect_ = new Rectangle();
	position_ = new Vector2();
	origin_ = new Vector2();
	rotation_ = 0;
	minRotation_ = -Math.PI / 32;
	maxRotation_ = Math.PI / 32;
	rotationRate_ = Math.PI;

	get CollisionRect() {
		return new Rectangle(((this.position_.X - this.origin_.X) | 0), ((this.position_.Y - this.origin_.Y) | 0), this.texRect_.Width, this.texRect_.Height);
	}

	$ctor(texture, texRect, position) {
		this.texture_ = texture;
		this.texRect_ = texRect.c();
		this.position_ = position.c();
		this.origin_ = new Vector2((texRect.Width / 2 | 0), (texRect.Height / 2 | 0));
		return this;
	}

	Update(dt, selected) {
		if (selected) {
			this.rotation_ += this.rotationRate_ * dt;
			if (this.rotation_ > this.maxRotation_) {
				this.rotation_ = this.maxRotation_;
				this.rotationRate_ = -this.rotationRate_;
			}
			if (this.rotation_ < this.minRotation_) {
				this.rotation_ = this.minRotation_;
				this.rotationRate_ = -this.rotationRate_;
			}
		} else {
			this.rotation_ = 0;
		}
	}

	Draw(spriteBatch) {
		spriteBatch.Draw(this.texture_, this.position_, this.texRect_, Color.White, this.rotation_, this.origin_, 1, SpriteEffects.None, 0);
	}

	SetTexRect(texRect) {
		this.texRect_ = texRect.c();
		this.origin_ = new Vector2((texRect.Width / 2 | 0), (texRect.Height / 2 | 0));
	}
}

export class OpeningMenu extends Menu {

	$ctor() {
		super.$ctor(true);
		this.AddMenuItem(new MenuItem().$ctor(Global.mainPressStartTex, new Rectangle(0, 0, 534, 135), new Vector2(640, 600)));
		return this;
	}

	Update$OpeningMenu(dt, currInput, gameState) {
		this.Update$Menu(dt, currInput);
	}

	Draw$OpeningMenu(spriteBatch) {
		super.Draw$Menu(spriteBatch);
	}
}

export class OptionsMenu extends Menu {
	lastGameState = 0;
	musicOn = true;
	sfxOn = true;
	vibrationOn = true;

	$ctor() {
		super.$ctor(false);
		this.AddMenuItem(new MenuItem().$ctor(Global.optionsTex, new Rectangle(0, 722, 190, 41), new Vector2(223, 191.5)));
		this.AddMenuItem(new MenuItem().$ctor(Global.optionsTex, new Rectangle(0, 765, 125, 41), new Vector2(190.5, 254.5)));
		this.AddMenuItem(new MenuItem().$ctor(Global.optionsTex, new Rectangle(0, 808, 412, 41), new Vector2(334, 318.5)));
		this.AddMenuItem(new MenuItem().$ctor(Global.optionsTex, new Rectangle(0, 851, 364, 54), new Vector2(640, 490)));
		this.AddMenuItem(new MenuItem().$ctor(Global.optionsTex, new Rectangle(0, 907, 236, 54), new Vector2(640, 587)));
		return this;
	}

	Update$OptionsMenu(dt, currInput, gameState) {
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.A)) {
			Global.PlayCatSound();
			switch (this.index_) {
			case 0:
				this.musicOn = !this.musicOn;
				break;
			case 1:
				this.sfxOn = !this.sfxOn;
				break;
			case 2:
				this.vibrationOn = !this.vibrationOn;
				break;
			case 3:
				this.index_ = 0;
				gameState.v = GameState.CREDITS;
				break;
			case 4:
				this.index_ = 0;
				gameState.v = this.lastGameState;
				break;
			}
			if (this.index_ < 3) {
				this.ChangeSettings();
			}
		}
		if (currInput.IsButtonPressed(Buttons.DPadLeft)) {
			Global.PlayCatSound();
			switch (this.index_) {
			case 0:
				this.musicOn = true;
				break;
			case 1:
				this.sfxOn = true;
				break;
			case 2:
				this.vibrationOn = true;
				break;
			}
			if (this.index_ < 3) {
				this.ChangeSettings();
			}
		}
		if (currInput.IsButtonPressed(Buttons.DPadRight)) {
			Global.PlayCatSound();
			switch (this.index_) {
			case 0:
				this.musicOn = false;
				break;
			case 1:
				this.sfxOn = false;
				break;
			case 2:
				this.vibrationOn = false;
				break;
			}
			if (this.index_ < 3) {
				this.ChangeSettings();
			}
		}
		if (currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			this.index_ = 0;
			gameState.v = this.lastGameState;
		}
	}

	ChangeSettings() {
		if (this.musicOn) {
			MediaPlayer.Volume = 1;
		} else {
			MediaPlayer.Volume = 0;
		}
		if (this.sfxOn) {
			Global.audioEngine.GetCategory("Default").SetVolume(1);
		} else {
			Global.audioEngine.GetCategory("Default").SetVolume(0);
		}
		if (this.vibrationOn) {
			Global.SetVibrationOn(true);
		} else {
			Global.SetVibrationOn(false);
		}
	}

	Draw$OptionsMenu(spriteBatch) {
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.optionsTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
		if (this.musicOn) {
			this.DrawOnOff(spriteBatch, new Vector2(900, 171));
		} else {
			this.DrawOffOn(spriteBatch, new Vector2(900, 171));
		}
		if (this.sfxOn) {
			this.DrawOnOff(spriteBatch, new Vector2(900, 234));
		} else {
			this.DrawOffOn(spriteBatch, new Vector2(900, 234));
		}
		if (this.vibrationOn) {
			this.DrawOnOff(spriteBatch, new Vector2(900, 298));
		} else {
			this.DrawOffOn(spriteBatch, new Vector2(900, 298));
		}
	}

	DrawOnOff(spriteBatch, position) {
		spriteBatch.Draw(Global.optionsTex, position, new Rectangle(747, 722, 89, 41), Color.White);
		spriteBatch.Draw(Global.optionsTex, Vector2.add(position, new Vector2(160, 0)), new Rectangle(414, 722, 119, 41), Color.White);
	}

	DrawOffOn(spriteBatch, position) {
		spriteBatch.Draw(Global.optionsTex, position, new Rectangle(653, 722, 92, 41), Color.White);
		spriteBatch.Draw(Global.optionsTex, Vector2.add(position, new Vector2(160, 0)), new Rectangle(535, 722, 116, 41), Color.White);
	}

	SetLastGameState(gameState) {
		this.lastGameState = gameState;
	}
}

export class Particle {
	WorldVelocity = new Vector2();
	Position = new Vector2();
	Velocity = new Vector2();
	Acceleration = new Vector2();
	Lifetime = 0;
	TimeSinceStart = 0;
	Scale = 0;
	Rotation = 0;
	RotationSpeed = 0;
	texIndex = 0;

	get Active() {
		return this.TimeSinceStart < this.Lifetime;
	}

	$ctor() { return this; }

	Initialize(worldVelocity, position, velocity, acceleration, lifetime, scale, rotationSpeed, numTexIndex) {
		this.WorldVelocity = worldVelocity.c();
		this.Position = position.c();
		this.Velocity = velocity.c();
		this.Acceleration = acceleration.c();
		this.Lifetime = lifetime;
		this.Scale = scale;
		this.RotationSpeed = rotationSpeed;
		this.TimeSinceStart = 0;
		this.Rotation = Global.RandomBetween(0, Math.PI * 2);
		this.texIndex = Global.Random.Next(0, numTexIndex);
	}

	Update(dt) {
		this.Velocity = Vector2.add(this.Velocity, (Vector2.mul(this.Acceleration, dt)));
		this.Position = Vector2.add(this.Position, (Vector2.mul((Vector2.add(this.Velocity, this.WorldVelocity)), dt)));
		this.Rotation += this.RotationSpeed * dt;
		this.TimeSinceStart += dt;
	}
}

export class ParticleEmitter {
	active = false;
	currPosition = new Vector2();
	currVelocity = new Vector2();
	rotation = 0;
	rotationVelocity = 3;
	particleSystem = null;

	$ctor(_currPosition, _currVelocity, effects) {
		this.particleSystem = new StarEffect().$ctor(effects);
		this.particleSystem.Initialize();
		this.currPosition = _currPosition.c();
		this.currVelocity = _currVelocity.c();
		return this;
	}

	Update(dt) {
		if (this.active) {
			this.currPosition = Vector2.add(this.currPosition, (Vector2.mul(this.currVelocity, dt)));
			this.rotation += this.rotationVelocity * dt;
			this.particleSystem.AddParticles(this.currPosition.c());
			this.particleSystem.Update(dt);
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			this.particleSystem.Draw(spriteBatch);
			spriteBatch.Draw(Global.bigStar, this.currPosition, null, Color.White, this.rotation, new Vector2(25, 25), 0.5, SpriteEffects.None, 0);
		}
	}

	Reset(_currPosition, _currVelocity) {
		this.particleSystem.Reset();
		this.currPosition = _currPosition.c();
		this.currVelocity = _currVelocity.c();
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

export class ParticleSystem {
	static AlphaBlendDrawOrder = null;
	static AdditiveDrawOrder = null;
	origin = new Vector2();
	howManyEffects = 0;
	particles = null;
	freeParticles = null;
	worldVelocity = new Vector2();
	minNumParticles = 0;
	maxNumParticles = 0;
	minInitialSpeed = 0;
	maxInitialSpeed = 0;
	minAcceleration = 0;
	maxAcceleration = 0;
	minRotationSpeed = 0;
	maxRotationSpeed = 0;
	minLifetime = 0;
	maxLifetime = 0;
	minScale = 0;
	maxScale = 0;

	get Free() {
		return this.freeParticles.length == this.particles.length;
	}

	$ctor(howManyEffects) {
		this.howManyEffects = howManyEffects;
		return this;
	}

	Initialize() {
		this.InitializeConstants();
		this.origin.X = (Global.stars[0].Width / 2 | 0);
		this.origin.Y = (Global.stars[0].Height / 2 | 0);
		this.particles = new Array(this.howManyEffects * this.maxNumParticles).fill(null);
		this.freeParticles = new Queue(this.howManyEffects * this.maxNumParticles);
		for (let i = 0; i < this.particles.length; i++) {
			this.particles[i] = new Particle().$ctor();
			this.freeParticles.Enqueue(this.particles[i]);
		}
	}

	InitializeConstants() {
	}

	AddParticles(where) {
		let num = Global.Random.Next(this.minNumParticles, this.maxNumParticles);
		for (let i = 0; i < num && this.freeParticles.length > 0; i++) {
			let p = this.freeParticles.Dequeue();
			this.InitializeParticle(p, where.c());
		}
	}

	InitializeParticle(p, where) {
		let vector = Global.PickDirection(0, Math.PI * 2);
		let num = Global.RandomBetween(this.minInitialSpeed, this.maxInitialSpeed);
		let num2 = Global.RandomBetween(this.minAcceleration, this.maxAcceleration);
		let lifetime = Global.RandomBetween(this.minLifetime, this.maxLifetime);
		let scale = Global.RandomBetween(this.minScale, this.maxScale);
		let rotationSpeed = Global.RandomBetween(this.minRotationSpeed, this.maxRotationSpeed);
		p.Initialize(this.worldVelocity.c(), where.c(), Vector2.mul(num, vector), Vector2.mul(num2, vector), lifetime, scale, rotationSpeed, Global.stars.length);
	}

	Update(dt) {
		let array = this.particles;
		for (const particle of array) {
			if (particle.Active) {
				particle.Update(dt);
				if (!particle.Active) {
					this.freeParticles.Enqueue(particle);
				}
			}
		}
	}

	Draw(spriteBatch) {
		let array = this.particles;
		for (const particle of array) {
			if (particle.Active) {
				let num = particle.TimeSinceStart / particle.Lifetime;
				let w = 4 * num * (1 - num);
				let color = new Color(new Vector4(1, 1, 1, w));
				let scale = particle.Scale * (0.75 + 0.25 * num);
				spriteBatch.Draw(Global.stars[particle.texIndex], particle.Position, null, color, particle.Rotation, this.origin, scale, SpriteEffects.None, 0);
			}
		}
	}

	Reset() {
		this.freeParticles.Clear();
		let array = this.particles;
		for (const item of array) {
			this.freeParticles.Enqueue(item);
		}
	}
}

export class FireworkEffect extends ParticleSystem {

	$ctor(effects) {
		super.$ctor(effects);
		return this;
	}

	InitializeConstants() {
		this.minInitialSpeed = 0;
		this.maxInitialSpeed = 120;
		this.minAcceleration = 0;
		this.maxAcceleration = 50;
		this.minLifetime = 0.68182;
		this.maxLifetime = 0.68182;
		this.minScale = 1;
		this.maxScale = 1.3;
		this.minNumParticles = 8;
		this.maxNumParticles = 10;
		this.minRotationSpeed = 0;
		this.maxRotationSpeed = Math.PI;
	}
}

export class PauseMenu extends Menu {
	canBuyGame = false;

	$ctor() {
		super.$ctor(false);
		return this;
	}

	Update$PauseMenu(dt, currInput, gameState) {
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.Start) || currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			gameState.v = GameState.PLAY;
			this.index_ = 0;
		}
		if (!currInput.IsButtonPressed(Buttons.A)) {
			return;
		}
		Global.PlayCatSound();
		switch (this.index_) {
		case 0:
			this.index_ = 0;
			gameState.v = GameState.PLAY;
			break;
		case 1:
			this.index_ = 0;
			gameState.v = GameState.OPTIONS;
			break;
		case 2:
			this.index_ = 0;
			gameState.v = GameState.STAGE_SELECT;
			break;
		case 3:
			this.index_ = 0;
			gameState.v = GameState.CAT_SELECT;
			break;
		case 4:
			this.index_ = 0;
			gameState.v = GameState.LEADERBOARDS;
			break;
		case 5:
			if (this.canBuyGame) {
				if (Global.IsTrialMode && Global.CanBuyGame()) {
					Guide.ShowMarketplace(Global.playerIndex);
				}
			} else {
				this.index_ = 0;
				gameState.v = GameState.MAIN_MENU;
			}
			break;
		case 6:
			this.index_ = 0;
			gameState.v = GameState.MAIN_MENU;
			break;
		}
	}

	Draw$PauseMenu(spriteBatch) {
		if (Global.IsTrialMode) {
			this.canBuyGame = Global.CanBuyGame();
		} else {
			this.canBuyGame = false;
		}
		if (this.canBuyGame && (this.menuItems_.length == 6 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 612, 207, 34), new Vector2(640, 140)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(211, 558, 168, 25), new Vector2(640, 197.2)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(381, 558, 290, 25), new Vector2(640, 249.8)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 585, 312, 25), new Vector2(640, 302.5)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(314, 585, 245, 25), new Vector2(640, 355.2)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(561, 585, 78, 25), new Vector2(640, 407.8)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 558, 209, 25), new Vector2(640, 460.5)));
			this.SetItemVertices();
		}
		if (!this.canBuyGame && (this.menuItems_.length == 7 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 612, 207, 34), new Vector2(640, 160)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(211, 558, 168, 25), new Vector2(640, 217.2)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(381, 558, 290, 25), new Vector2(640, 269.8)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 585, 312, 25), new Vector2(640, 322.5)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(314, 585, 245, 25), new Vector2(640, 375.2)));
			this.AddMenuItem(new MenuItem().$ctor(Global.pauseTex, new Rectangle(0, 558, 209, 25), new Vector2(640, 427.8)));
			this.SetItemVertices();
		}
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.pauseTex, new Vector2(222, 82), new Rectangle(0, 0, 836, 556), Color.White);
	}
}

export class PirateBoat {
	active = false;
	position = new Vector2();
	velocity = new Vector2();
	currFrame = 0;
	numFrames = 0;
	frameTimer = 0;
	frameTime = 0;

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.position = Vector2.add(this.position, (Vector2.mul(this.velocity, dt)));
			if (this.position.X > 1280 || this.position.X < -279) {
				this.active = false;
			}
			this.frameTimer += dt;
			if (this.frameTimer > this.frameTime) {
				this.currFrame = (this.currFrame + 1) % this.numFrames;
				this.frameTimer = 0;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.backgroundSpritesTexture, this.position, new Rectangle(this.currFrame * 279, 2558, 279, 211), Color.White);
		}
	}

	Reset() {
		this.active = true;
		this.position = new Vector2(-279, Global.RandomBetween(0, 509));
		this.velocity = new Vector2(Global.RandomBetween(500, 600), 0);
		this.currFrame = 0;
		this.numFrames = 11;
		this.frameTimer = 0;
		this.frameTime = 0.05;
	}

	TurnOff() {
		this.active = false;
	}
}

export class Rainbow {
	active = false;
	progress = 0;
	progressRate = 1;

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.progress += this.progressRate * dt;
			if (this.progress > 1.2) {
				this.progress = 0;
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			spriteBatch.Draw(Global.rainbow, Vector2.Zero, new Rectangle(0, 0, ((this.progress * 1280) | 0), 639), new Color(new Vector4(Color.White.ToVector3(), 1.2 - this.progress)));
		}
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}

	Reset() {
		this.active = false;
		this.progress = 0;
	}
}

export class RainbowTrail {
	visible_ = false;
	progress_ = 0;
	progressRate_ = 160;
	positions_ = [new Vector2(366, 0), new Vector2(372, 0), new Vector2(368, 0), new Vector2(364, 0), new Vector2(360, 0), new Vector2(356, 0), new Vector2(352, 0), new Vector2(348, 0), new Vector2(344, 0), new Vector2(340, 0), new Vector2(336, 0), new Vector2(332, 0), new Vector2(328, 0), new Vector2(324, 0), new Vector2(320, 0), new Vector2(316, 0), new Vector2(312, 0), new Vector2(308, 0), new Vector2(304, 0), new Vector2(300, 0), new Vector2(296, 0), new Vector2(292, 0), new Vector2(288, 0), new Vector2(284, 0), new Vector2(280, 0), new Vector2(276, 0), new Vector2(272, 0), new Vector2(268, 0), new Vector2(264, 0), new Vector2(260, 0), new Vector2(256, 0), new Vector2(252, 0), new Vector2(248, 0), new Vector2(244, 0), new Vector2(240, 0), new Vector2(236, 0), new Vector2(232, 0), new Vector2(228, 0), new Vector2(224, 0), new Vector2(220, 0), new Vector2(216, 0), new Vector2(212, 0), new Vector2(208, 0), new Vector2(204, 0), new Vector2(200, 0), new Vector2(196, 0), new Vector2(192, 0), new Vector2(188, 0), new Vector2(184, 0), new Vector2(180, 0), new Vector2(176, 0), new Vector2(172, 0), new Vector2(168, 0), new Vector2(164, 0), new Vector2(160, 0), new Vector2(156, 0), new Vector2(152, 0), new Vector2(148, 0), new Vector2(144, 0), new Vector2(140, 0), new Vector2(136, 0), new Vector2(132, 0), new Vector2(128, 0), new Vector2(124, 0), new Vector2(120, 0), new Vector2(116, 0), new Vector2(112, 0), new Vector2(108, 0), new Vector2(104, 0), new Vector2(100, 0), new Vector2(96, 0), new Vector2(92, 0), new Vector2(88, 0), new Vector2(84, 0), new Vector2(80, 0), new Vector2(76, 0), new Vector2(72, 0), new Vector2(68, 0), new Vector2(64, 0), new Vector2(60, 0), new Vector2(56, 0), new Vector2(52, 0), new Vector2(48, 0), new Vector2(44, 0), new Vector2(40, 0), new Vector2(36, 0), new Vector2(32, 0), new Vector2(28, 0), new Vector2(24, 0), new Vector2(20, 0), new Vector2(16, 0), new Vector2(12, 0), new Vector2(8, 0), new Vector2(4, 0), new Vector2(0, 0)];

	$ctor() { return this; }

	Update(dt, positionY) {
		if (!this.visible_) {
			return;
		}
		this.progress_ += this.progressRate_ * dt;
		while (this.progress_ >= 1) {
			for (let num = this.positions_.length - 1; num > 0; num--) {
				this.positions_[num].Y = this.positions_[num - 1].Y;
			}
			this.positions_[0].Y = positionY;
			this.progress_ -= 1;
		}
	}

	Draw(spriteBatch) {
		if (this.visible_) {
			for (let i = 0; i < this.positions_.length; i++) {
				spriteBatch.Draw(Global.cats, this.positions_[i], new Rectangle(410, 596, 4, 16), Color.White);
			}
		}
	}

	TurnOn() {
		this.visible_ = true;
	}

	TurnOff() {
		this.visible_ = false;
	}
}

export class SausageRainbow {
	largeSausage = false;
	active = false;
	position = new Vector2();
	progress = 0;
	progressRate = 0.5;

	$ctor(isLargeSausage) {
		this.largeSausage = isLargeSausage;
		if (this.largeSausage) {
			this.position = new Vector2(96.5, 50);
		} else {
			this.position = new Vector2(473.5, 210);
		}
		return this;
	}

	Update(dt) {
		if (this.active) {
			this.progress += this.progressRate * dt;
			if (this.progress > 2) {
				this.TurnOff();
			}
		}
	}

	Draw(spriteBatch) {
		if (!this.active) {
			return;
		}
		if (this.progress < 1) {
			if (this.largeSausage) {
				spriteBatch.Draw(Global.backgroundSpritesTexture, this.position, new Rectangle(0, 330, ((this.progress * 1087) | 0), 500), Color.White);
			} else {
				spriteBatch.Draw(Global.backgroundSpritesTexture, this.position, new Rectangle(1100, 330, ((this.progress * 333) | 0), 210), Color.White);
			}
		} else if (this.largeSausage) {
			spriteBatch.Draw(Global.backgroundSpritesTexture, Vector2.add(this.position, new Vector2((this.progress - 1) * 1087, 0)), new Rectangle((((this.progress - 1) * 1087) | 0), 330, ((1087 - (this.progress - 1) * 1087) | 0), 500), Color.White);
		} else {
			spriteBatch.Draw(Global.backgroundSpritesTexture, Vector2.add(this.position, new Vector2((this.progress - 1) * 333, 0)), new Rectangle(1100 + (((this.progress - 1) * 333) | 0), 330, ((333 - (this.progress - 1) * 333) | 0), 210), Color.White);
		}
	}

	Reset() {
		this.progress = 0;
		this.TurnOn();
	}

	TurnOn() {
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

export class ScoreInfo {
	highScore_ = 0;
	seaHigh_ = 0;
	cloudHigh_ = 0;
	lavaHigh_ = 0;
	meatHigh_ = 0;
	ronHigh_ = 0;
	stageIndexes_ = null;
	catIndexes_ = null;
	scores_ = null;

	get HighScore() {
		return this.highScore_;
	}

	get seaFortyUnlocked() {
		return this.seaHigh_ >= 40000;
	}

	get seaSixtyUnlocked() {
		return this.seaHigh_ >= 60000;
	}

	get seaEightyUnlocked() {
		return this.seaHigh_ >= 80000;
	}

	get cloudFortyUnlocked() {
		return this.cloudHigh_ >= 40000;
	}

	get cloudSixtyUnlocked() {
		return this.cloudHigh_ >= 60000;
	}

	get cloudEightyUnlocked() {
		return this.cloudHigh_ >= 80000;
	}

	get lavaFortyUnlocked() {
		return this.lavaHigh_ >= 40000;
	}

	get lavaSixtyUnlocked() {
		return this.lavaHigh_ >= 60000;
	}

	get lavaEightyUnlocked() {
		return this.lavaHigh_ >= 80000;
	}

	get meatFortyUnlocked() {
		return this.meatHigh_ >= 40000;
	}

	get meatSixtyUnlocked() {
		return this.meatHigh_ >= 60000;
	}

	get meatEightyUnlocked() {
		return this.meatHigh_ >= 80000;
	}

	get ronFortyUnlocked() {
		return this.ronHigh_ >= 40000;
	}

	get ronSixtyUnlocked() {
		return this.ronHigh_ >= 60000;
	}

	get ronEightyUnlocked() {
		return this.ronHigh_ >= 80000;
	}

	$ctor() { return this; }

	c() { return Object.assign(new ScoreInfo(), this); }

	$ctor1(someInt) {
		this.stageIndexes_ = new Array(10).fill(0);
		this.catIndexes_ = new Array(10).fill(0);
		this.scores_ = new Array(10).fill(0);
		this.highScore_ = 0;
		this.seaHigh_ = 0;
		this.cloudHigh_ = 0;
		this.lavaHigh_ = 0;
		this.meatHigh_ = 0;
		this.ronHigh_ = 0;
		this.stageIndexes_[0] = 0;
		this.stageIndexes_[1] = 0;
		this.stageIndexes_[2] = 1;
		this.stageIndexes_[3] = 1;
		this.stageIndexes_[4] = 2;
		this.stageIndexes_[5] = 2;
		this.stageIndexes_[6] = 3;
		this.stageIndexes_[7] = 3;
		this.stageIndexes_[8] = 4;
		this.stageIndexes_[9] = 4;
		this.catIndexes_[0] = 0;
		this.catIndexes_[1] = 1;
		this.catIndexes_[2] = 3;
		this.catIndexes_[3] = 4;
		this.catIndexes_[4] = 6;
		this.catIndexes_[5] = 7;
		this.catIndexes_[6] = 9;
		this.catIndexes_[7] = 10;
		this.catIndexes_[8] = 12;
		this.catIndexes_[9] = 13;
		this.scores_[0] = 0;
		this.scores_[1] = 0;
		this.scores_[2] = 0;
		this.scores_[3] = 0;
		this.scores_[4] = 0;
		this.scores_[5] = 0;
		this.scores_[6] = 0;
		this.scores_[7] = 0;
		this.scores_[8] = 0;
		this.scores_[9] = 0;
		return this;
	}

	AddScore(stageIndex, catIndex, score) {
		switch (stageIndex) {
		case 0:
			if (score > this.seaHigh_) {
				this.seaHigh_ = score;
			}
			break;
		case 1:
			if (score > this.cloudHigh_) {
				this.cloudHigh_ = score;
			}
			break;
		case 2:
			if (score > this.lavaHigh_) {
				this.lavaHigh_ = score;
			}
			break;
		case 3:
			if (score > this.meatHigh_) {
				this.meatHigh_ = score;
			}
			break;
		case 4:
			if (score > this.ronHigh_) {
				this.ronHigh_ = score;
			}
			break;
		}
		for (let i = 0; i < 10; i++) {
			if (score > this.scores_[i]) {
				if (i == 0) {
					this.highScore_ = score;
				}
				for (let num = 8; num >= i; num--) {
					this.stageIndexes_[num + 1] = this.stageIndexes_[num];
					this.catIndexes_[num + 1] = this.catIndexes_[num];
					this.scores_[num + 1] = this.scores_[num];
				}
				this.stageIndexes_[i] = stageIndex;
				this.catIndexes_[i] = catIndex;
				this.scores_[i] = score;
				break;
			}
		}
	}

	static LoadInfo() {
		let result;
		if (Global.DeviceManager.Device != null && Global.DeviceManager.Device.IsConnected) {
			let asyncResult = Global.DeviceManager.Device.BeginOpenContainer("Techno Kitten Adventure", null, null);
			asyncResult.AsyncWaitHandle.WaitOne();
			let storageContainer = Global.DeviceManager.Device.EndOpenContainer(asyncResult);
			asyncResult.AsyncWaitHandle.Close();
			let file = "ScoreInfo";
			if (!storageContainer.FileExists(file)) {
				result = new ScoreInfo().$ctor1(0);
				storageContainer.Dispose();
			} else {
				let stream = storageContainer.OpenFile(file, 3);
				let xmlSerializer = new XmlSerializer(ScoreInfo);
				result = xmlSerializer.Deserialize(stream);
				stream.Close();
				storageContainer.Dispose();
			}
		} else {
			result = new ScoreInfo().$ctor1(0);
		}
		return result.c();
	}

	SaveInfo() {
		if (Global.DeviceManager.Device != null && Global.DeviceManager.Device.IsConnected) {
			let asyncResult = Global.DeviceManager.Device.BeginOpenContainer("Techno Kitten Adventure", null, null);
			asyncResult.AsyncWaitHandle.WaitOne();
			let storageContainer = Global.DeviceManager.Device.EndOpenContainer(asyncResult);
			asyncResult.AsyncWaitHandle.Close();
			let file = "ScoreInfo";
			if (storageContainer.FileExists(file)) {
				storageContainer.DeleteFile(file);
			}
			let stream = storageContainer.CreateFile(file);
			let xmlSerializer = new XmlSerializer(ScoreInfo);
			xmlSerializer.Serialize(stream, this);
			stream.Close();
			storageContainer.Dispose();
		}
	}

	DrawAllScores(spriteBatch) {
		let array = ["Dream", "Cloud", "Lava", "Meat", "Popaganda"];
		let array2 = ["Jet Pack", "Byarf", "Butterfly", "Dream", "Mermaid", "Baby", "Love", "Angel", "Death", "Bat", "Fire", "Rock", "Dragon", "Steak", "Bacon", "HotDog", "Burger", "Alien", "Grin", "MC"];
		let num = 148;
		let num2 = 51;
		let num3 = num;
		for (let i = 0; i < 10; i++) {
			if (this.stageIndexes_[i] < array.length) {
				spriteBatch.DrawString(Global.menuFont, array[this.stageIndexes_[i]], new Vector2(255, num3), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(array[this.stageIndexes_[i]]), 2), 1, SpriteEffects.None, 0);
			}
			if (this.catIndexes_[i] < array2.length) {
				spriteBatch.DrawString(Global.menuFont, array2[this.catIndexes_[i]], new Vector2(660, num3), Color.White, 0, Vector2.div(Global.menuFont.MeasureString(array2[this.catIndexes_[i]]), 2), 1, SpriteEffects.None, 0);
			}
			this.DrawNumber(spriteBatch, this.scores_[i], new Vector2(1034, num3));
			num3 += num2;
		}
	}

	DrawNumber(spriteBatch, number, startingPosition) {
		let text = String(number);
		let origin = new Vector2(text.length * 20.1875 / 2, 16);
		for (let i = 0; i < text.length; i++) {
			let num = (Number(text[i]) | 0);
			spriteBatch.Draw(Global.numbersTexture, startingPosition, new Rectangle(num * 36, 0, 36, 32), Color.White, 0, origin, 17 / 32, SpriteEffects.None, 0);
			startingPosition.X += 20.1875;
		}
	}
}

export class ScoreSystem {
	scoreInfo = new ScoreInfo();
	currScore = 0;
	scoring = false;
	positionNormal = new Vector2(128, 623);
	positionHigh = new Vector2(900, 623);
	scale = 0.75;
	toTheBass = false;
	scaleChange = 4.399988;
	toMovement = false;
	velocityNormal = new Vector2();
	velocityHigh = new Vector2();

	get seaFortyUnlocked() {
		return this.scoreInfo.seaFortyUnlocked;
	}

	get seaSixtyUnlocked() {
		return this.scoreInfo.seaSixtyUnlocked;
	}

	get seaEightyUnlocked() {
		return this.scoreInfo.seaEightyUnlocked;
	}

	get cloudFortyUnlocked() {
		return this.scoreInfo.cloudFortyUnlocked;
	}

	get cloudSixtyUnlocked() {
		return this.scoreInfo.cloudSixtyUnlocked;
	}

	get cloudEightyUnlocked() {
		return this.scoreInfo.cloudEightyUnlocked;
	}

	get lavaFortyUnlocked() {
		return this.scoreInfo.lavaFortyUnlocked;
	}

	get lavaSixtyUnlocked() {
		return this.scoreInfo.lavaSixtyUnlocked;
	}

	get lavaEightyUnlocked() {
		return this.scoreInfo.lavaEightyUnlocked;
	}

	get meatFortyUnlocked() {
		return this.scoreInfo.meatFortyUnlocked;
	}

	get meatSixtyUnlocked() {
		return this.scoreInfo.meatSixtyUnlocked;
	}

	get meatEightyUnlocked() {
		return this.scoreInfo.meatEightyUnlocked;
	}

	get ronFortyUnlocked() {
		return this.scoreInfo.ronFortyUnlocked;
	}

	get ronSixtyUnlocked() {
		return this.scoreInfo.ronSixtyUnlocked;
	}

	get ronEightyUnlocked() {
		return this.scoreInfo.ronEightyUnlocked;
	}

	get CurrScore() {
		return this.currScore;
	}

	set CurrScore(value) {
		this.currScore = value;
	}

	$ctor() {
		this.scoreInfo = new ScoreInfo().$ctor1(0);
		return this;
	}

	LoadInfo() {
		this.scoreInfo = ScoreInfo.LoadInfo();
	}

	SaveInfo() {
		if (this.scoreInfo.HighScore != 0) {
			this.scoreInfo.SaveInfo();
		}
	}

	Update(dt) {
		if (this.scoring) {
			this.currScore += ((dt * 1000) | 0);
		}
		if (this.toTheBass) {
			this.scale += this.scaleChange * dt;
			if (this.scale > 1.5) {
				this.scale = 1.5;
				this.scaleChange = -this.scaleChange;
			}
			if (this.scale < 0) {
				this.scale = 0;
				this.scaleChange = -this.scaleChange;
			}
		} else {
			this.scale = 0.75;
		}
		if (this.toMovement) {
			this.positionNormal = Vector2.add(this.positionNormal, (Vector2.mul(this.velocityNormal, dt)));
			this.positionHigh = Vector2.add(this.positionHigh, (Vector2.mul(this.velocityHigh, dt)));
			if (this.positionNormal.X < 0) {
				this.positionNormal.X = 0;
				this.velocityNormal.X = -this.velocityNormal.X;
			}
			if (this.positionNormal.X > 900) {
				this.positionNormal.X = 900;
				this.velocityNormal.X = -this.velocityNormal.X;
			}
			if (this.positionNormal.Y < 0) {
				this.positionNormal.Y = 0;
				this.velocityNormal.Y = -this.velocityNormal.Y;
			}
			if (this.positionNormal.Y > 687) {
				this.positionNormal.Y = 687;
				this.velocityNormal.Y = -this.velocityNormal.Y;
			}
			if (this.positionHigh.X < 0) {
				this.positionHigh.X = 0;
				this.velocityHigh.X = -this.velocityHigh.X;
			}
			if (this.positionHigh.X > 900) {
				this.positionHigh.X = 900;
				this.velocityHigh.X = -this.velocityHigh.X;
			}
			if (this.positionHigh.Y < 0) {
				this.positionHigh.Y = 0;
				this.velocityHigh.Y = -this.velocityHigh.Y;
			}
			if (this.positionHigh.Y > 687) {
				this.positionHigh.Y = 687;
				this.velocityHigh.Y = -this.velocityHigh.Y;
			}
		}
	}

	Draw(spriteBatch) {
		spriteBatch.Draw(Global.scoreTexture, this.positionNormal, null, Global.tunnelColor, 0, Vector2.Zero, this.scale, SpriteEffects.None, 0);
		this.DrawNumber(spriteBatch, this.currScore, Vector2.add(this.positionNormal, new Vector2(204 * this.scale, 0)), Vector2.Zero);
		spriteBatch.Draw(Global.highScoreTexture, this.positionHigh, null, Global.tunnelColor, 0, Vector2.Zero, this.scale, SpriteEffects.None, 0);
		this.DrawNumber(spriteBatch, this.scoreInfo.HighScore, Vector2.add(this.positionHigh, new Vector2(144 * this.scale, 0)), Vector2.Zero);
	}

	DrawNumber(spriteBatch, number, startingPosition, startingOrigin) {
		let text = String(number);
		for (let i = 0; i < text.length; i++) {
			let num = (Number(text[i]) | 0);
			spriteBatch.Draw(Global.numbersTexture, startingPosition, new Rectangle(num * 36, 0, 36, 32), Global.tunnelColor, 0, startingOrigin, this.scale, SpriteEffects.None, 0);
			startingPosition.X += 38 * this.scale;
		}
	}

	DrawAllScores(spriteBatch) {
		this.scoreInfo.DrawAllScores(spriteBatch);
	}

	Begin() {
		this.SetZero();
		this.scoring = true;
	}

	SetZero() {
		this.currScore = 0;
	}

	End(stageIndex, catIndex) {
		this.scoreInfo.AddScore(stageIndex, catIndex, this.currScore);
		this.scoring = false;
	}

	Reset() {
		this.scoring = false;
		this.currScore = 0;
	}

	TurnOnBass() {
		this.toTheBass = true;
		this.scaleChange = 1.5 / Global.BPM;
	}

	TurnOffBass() {
		this.toTheBass = false;
	}

	TurnOnMovement() {
		this.toMovement = true;
		this.positionNormal = new Vector2(128, 623);
		this.positionHigh = new Vector2(900, 623);
		this.velocityNormal = new Vector2(600, -1200);
		this.velocityHigh = new Vector2(-1200, -600);
	}

	TurnOffMovement() {
		this.toMovement = false;
		this.positionNormal = new Vector2(128, 623);
		this.positionHigh = new Vector2(900, 623);
	}
}

export class ShineEffect {
	visible_ = false;
	textureIndex_ = 0;
	color_ = new Color();
	position_ = new Vector2();
	origin_ = new Vector2();
	scale_ = 0;
	scaleRate_ = 0;
	lifetime_ = 0;
	timeSinceStart_ = 0;
	alpha_ = 0;

	$ctor() {
		this.origin_ = new Vector2(130, 130);
		return this;
	}

	Update(dt) {
		this.scale_ += this.scaleRate_ * dt;
		this.timeSinceStart_ += dt;
		this.alpha_ = 1 - this.timeSinceStart_ / this.lifetime_;
		if (this.timeSinceStart_ > this.lifetime_) {
			this.visible_ = false;
		}
	}

	Draw(spriteBatch) {
		if (this.visible_) {
			spriteBatch.Draw(Global.shineShapes[this.textureIndex_], this.position_, null, new Color(new Vector4(this.color_.ToVector3(), this.alpha_)), 0, this.origin_, this.scale_, SpriteEffects.None, 0);
		}
	}

	TurnOn(position, startScale, scaleRate, lifetime, color, textureIndex) {
		this.color_ = color;
		this.textureIndex_ = textureIndex;
		this.position_ = position.c();
		this.scale_ = startScale;
		this.scaleRate_ = scaleRate;
		this.lifetime_ = lifetime;
		this.timeSinceStart_ = 0;
		this.visible_ = true;
	}

	Reset() {
		this.visible_ = false;
	}
}

export class ShineEffectManager {
	active1_ = false;
	active2_ = false;
	active3_ = false;
	active4_ = false;
	shineEffects = new Array(20).fill(null);
	eventTimer_ = 0;
	currEvent_ = 0;
	eventTimes_ = new Array(17).fill(0);
	eventTimes2_ = new Array(5).fill(0);
	emitterPosition_ = new Vector2();
	emitterPositionOffset_ = new Vector2();
	emitter2Angle_ = 0;
	emitter2Radius_ = 0;
	angleOffset_ = 0;
	radiusOffset_ = 0;
	minRadius_ = 0;
	maxRadius_ = 0;
	emitter3Timer_ = 0;
	directUpdwards_ = false;
	minStartScale_ = 0;
	maxStartScale_ = 0;
	minScaleRate_ = 0;
	maxScaleRate_ = 0;
	minLifetime_ = 0;
	maxLifetime_ = 0;

	$ctor() {
		for (let i = 0; i < this.shineEffects.length; i++) {
			this.shineEffects[i] = new ShineEffect().$ctor();
		}
		this.emitterPositionOffset_ = new Vector2(106, 106);
		this.emitter2Angle_ = 0;
		this.emitter2Radius_ = 100;
		this.angleOffset_ = Math.PI / 4;
		this.radiusOffset_ = 30;
		this.minRadius_ = 100;
		this.maxRadius_ = 288;
		this.minStartScale_ = 0;
		this.maxStartScale_ = 0;
		this.minScaleRate_ = 1;
		this.maxScaleRate_ = 1;
		this.minLifetime_ = 1;
		this.maxLifetime_ = 1;
		this.eventTimes_[0] = 0;
		this.eventTimes_[1] = 0.481;
		this.eventTimes_[2] = 0.481;
		this.eventTimes_[3] = 1.166;
		this.eventTimes_[4] = 1.383;
		this.eventTimes_[5] = 1.808;
		this.eventTimes_[6] = 2.148;
		this.eventTimes_[7] = 2.148;
		this.eventTimes_[8] = 2.611;
		this.eventTimes_[9] = 2.97;
		this.eventTimes_[10] = 3.461;
		this.eventTimes_[11] = 3.461;
		this.eventTimes_[12] = 3.876;
		this.eventTimes_[13] = 4.216;
		this.eventTimes_[14] = 4.585;
		this.eventTimes_[15] = 5.033;
		this.eventTimes_[16] = 5.033;
		this.eventTimes2_[0] = 0;
		this.eventTimes2_[1] = 0.335;
		this.eventTimes2_[2] = 0.531;
		this.eventTimes2_[3] = 0.939;
		this.eventTimes2_[4] = 1.245;
		return this;
	}

	Update(dt, catPosition) {
		if (this.active1_ || this.active2_) {
			this.eventTimer_ += dt;
			if (this.eventTimer_ > this.eventTimes_[this.currEvent_]) {
				if (this.active1_) {
					this.emitterPosition_ = Vector2.add(this.emitterPosition_, this.emitterPositionOffset_);
					if (this.emitterPosition_.X < 128 || this.emitterPosition_.X > 1152) {
						this.emitterPositionOffset_.X = -this.emitterPositionOffset_.X;
						this.emitterPosition_.X += 2 * this.emitterPositionOffset_.X;
					}
					if (this.emitterPosition_.Y < 72 || this.emitterPosition_.Y > 648) {
						this.emitterPositionOffset_.Y = -this.emitterPositionOffset_.Y;
						this.emitterPosition_.Y += 2 * this.emitterPositionOffset_.Y;
					}
					this.EmmitShine(this.emitterPosition_.c(), 1, Global.RandomColor());
				}
				if (this.active2_) {
					this.emitter2Angle_ += this.angleOffset_;
					this.emitter2Radius_ += this.radiusOffset_;
					if (this.emitter2Radius_ < this.minRadius_) {
						this.emitter2Radius_ = this.minRadius_;
						this.radiusOffset_ = -this.radiusOffset_;
					}
					if (this.emitter2Radius_ > this.maxRadius_) {
						this.emitter2Radius_ = this.maxRadius_;
						this.radiusOffset_ = -this.radiusOffset_;
					}
					let position = new Vector2(640 + this.emitter2Radius_ * Math.cos(this.emitter2Angle_), 360 + this.emitter2Radius_ * Math.sin(this.emitter2Angle_));
					this.EmmitShine(position.c(), 2, Global.RandomColor());
				}
				this.currEvent_++;
				if (this.currEvent_ >= this.eventTimes_.length) {
					this.active1_ = false;
					this.active2_ = false;
				}
			}
		}
		if (this.active3_) {
			this.emitter3Timer_ += dt;
			if (this.emitter3Timer_ > Global.BPM) {
				this.emitter2Angle_ += this.angleOffset_ / 2;
				let color = Global.RandomColor();
				this.EmmitShine(new Vector2(640 + this.emitter2Radius_ * Math.cos(this.emitter2Angle_), 360 + this.emitter2Radius_ * Math.sin(this.emitter2Angle_)), 1, color);
				this.EmmitShine(new Vector2(640 + this.emitter2Radius_ * Math.cos(this.emitter2Angle_ + Math.PI), 360 + this.emitter2Radius_ * Math.sin(this.emitter2Angle_ + Math.PI)), 1, color);
				this.emitter3Timer_ = 0;
			}
		}
		if (this.active4_) {
			this.eventTimer_ += dt;
			if (this.eventTimer_ > this.eventTimes2_[this.currEvent_]) {
				if (this.directUpdwards_) {
					this.emitterPosition_ = Vector2.add(this.emitterPosition_, new Vector2(32, -28.8));
				} else {
					this.emitterPosition_ = Vector2.add(this.emitterPosition_, new Vector2(32, 28.8));
				}
				let color = Global.RandomColor();
				this.EmmitShine(this.emitterPosition_.c(), 0, color);
				this.EmmitShine(new Vector2(1280 - this.emitterPosition_.X, this.emitterPosition_.Y), 0, color);
				this.EmmitShine(new Vector2(this.emitterPosition_.X, 720 - this.emitterPosition_.Y), 0, color);
				this.EmmitShine(new Vector2(1280 - this.emitterPosition_.X, 720 - this.emitterPosition_.Y), 0, color);
				this.currEvent_++;
				if (this.currEvent_ >= this.eventTimes2_.length) {
					this.active4_ = false;
				}
			}
		}
		let array = this.shineEffects;
		for (const shineEffect of array) {
			shineEffect.Update(dt);
		}
	}

	Draw(spriteBatch) {
		let array = this.shineEffects;
		for (const shineEffect of array) {
			shineEffect.Draw(spriteBatch);
		}
	}

	TurnOn1() {
		this.active1_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
		this.emitterPosition_ = new Vector2(640, 360);
	}

	Continue1() {
		this.active1_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
	}

	TurnOn2() {
		this.active2_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
		this.emitter2Angle_ = 0;
		this.emitter2Radius_ = this.minRadius_;
		this.radiusOffset_ = Math.abs(this.radiusOffset_);
	}

	Continue2() {
		this.active2_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
	}

	TurnOn3() {
		this.active3_ = true;
		this.emitter3Timer_ = 0;
		this.emitter2Radius_ = 230;
		this.emitter2Angle_ = 0;
	}

	TurnOff3() {
		this.active3_ = false;
	}

	TurnOn4() {
		this.active4_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
		this.directUpdwards_ = true;
		this.emitterPosition_ = new Vector2(0, 720);
	}

	Continue4(directUpwards) {
		this.active4_ = true;
		this.currEvent_ = 0;
		this.eventTimer_ = 0;
		this.directUpdwards_ = directUpwards;
	}

	TurnOff4() {
		this.active4_ = false;
	}

	TurnOff() {
		this.active1_ = false;
		this.active2_ = false;
		this.active3_ = false;
		this.active4_ = false;
	}

	Reset() {
		this.active1_ = false;
		this.active2_ = false;
		this.active3_ = false;
		this.active4_ = false;
		let array = this.shineEffects;
		for (const shineEffect of array) {
			shineEffect.Reset();
		}
	}

	SetCircle(circleRadius) {
		let num = 0;
		for (let i = 0; i < this.shineEffects.length; i++) {
			if (!this.shineEffects[i].visible_) {
				let position = new Vector2(640 + circleRadius * Math.cos(num * Math.PI / 4), 360 + circleRadius * Math.sin(num * Math.PI / 4));
				this.shineEffects[i].TurnOn(position.c(), 0, 0.35174114, 2.843, Global.rainbowColors8[num], 0);
				num++;
			}
			if (num == 8) {
				break;
			}
		}
	}

	EmmitShine(position, textureIndex, color) {
		let startScale = Global.RandomBetween(this.minStartScale_, this.maxStartScale_);
		let scaleRate = Global.RandomBetween(this.minScaleRate_, this.maxScaleRate_);
		let lifetime = Global.RandomBetween(this.minLifetime_, this.maxLifetime_);
		for (let i = 0; i < this.shineEffects.length; i++) {
			if (!this.shineEffects[i].visible_) {
				this.shineEffects[i].TurnOn(position.c(), startScale, scaleRate, lifetime, color, textureIndex);
				break;
			}
		}
	}
}

export class SongManager {
	Content = null;
	song = null;

	get CurrentSong() {
		return this.song;
	}

	$ctor(game) {
		this.Content = new ContentManager(game.Services, "Content\\Music");
		this.song = this.Content.Load("MenuSong");
		return this;
	}

	LoadNewSong(currentLevel) {
		this.song.Dispose();
		this.Content.Unload();
		switch (currentLevel) {
		case -1:
			this.song = this.Content.Load("MenuSong");
			break;
		case 0:
			this.song = this.Content.Load("SeaOfLove");
			Global.BPM = 15 / 44;
			break;
		case 1:
			this.song = this.Content.Load("LikeARainbow");
			Global.BPM = 12 / 35;
			break;
		case 2:
			this.song = this.Content.Load("YoureShining");
			Global.BPM = 0.3529412;
			break;
		case 3:
			this.song = this.Content.Load("TasteOfHeaven");
			Global.BPM = 1 / 3;
			break;
		case 4:
			this.song = this.Content.Load("IntergalacticalHigh");
			Global.BPM = 0.3448276;
			break;
		}
	}
}

export class SpreadLaser {
	active_ = false;
	position_ = new Vector2();
	scaleX_ = 0;
	minScaleX_ = 0;
	maxScaleX_ = 0;
	scaleXRate_ = 0;
	color_ = new Color();
	frameIndex_ = 0;
	numFrames_ = 0;
	frameTimer_ = 0;
	frameTime_ = 0;

	$ctor() {
		this.active_ = false;
		this.position_ = new Vector2(640, 600);
		this.color_ = Color.Red;
		this.scaleX_ = 0.6;
		this.minScaleX_ = 0;
		this.maxScaleX_ = 1;
		this.scaleXRate_ = 2;
		this.frameIndex_ = 0;
		this.numFrames_ = 2;
		this.frameTimer_ = 0;
		this.frameTime_ = 100;
		return this;
	}

	Update(dt) {
		if (this.active_) {
			this.frameTimer_ += dt;
			if (this.frameTimer_ > this.frameTime_) {
				this.frameIndex_ = (this.frameIndex_ + 1) % this.numFrames_;
				this.frameTimer_ = 0;
			}
			this.scaleX_ += this.scaleXRate_ * dt;
			if (this.scaleX_ > this.maxScaleX_) {
				this.scaleX_ = this.minScaleX_;
			}
			if (this.scaleX_ < this.minScaleX_) {
				this.scaleX_ = this.minScaleX_;
			}
		}
	}

	Draw(spriteBatch) {
	}

	TurnOff() {
		this.active_ = false;
	}
}

export class StageSelectMenu extends Menu {
	lastGameState = 0;
	currentLevel = 0;
	startingIndex = 0;
	maxIndex = 4;
	arrowOffsetX = 0;
	arrowOffsetRateX = 100;
	itemRects = [new Rectangle(0, 722, 328, 327), new Rectangle(1280, 1095, 328, 327), new Rectangle(1280, 722, 328, 327), new Rectangle(660, 722, 328, 327), new Rectangle(330, 722, 328, 327)];
	itemPositions = [new Vector2(302, 280), new Vector2(638, 280), new Vector2(970, 280)];
	nameRects = [new Rectangle(297, 1051, 197, 19), new Rectangle(0, 0, 0, 0), new Rectangle(297, 1080, 177, 19), new Rectangle(695, 1051, 177, 19), new Rectangle(496, 1051, 197, 19)];
	stageNames = ["Dream Pack", "Popaganda Pack", "Meat Pack", "Lava Pack", "Cloud Pack"];
	namePositions = [new Vector2(300, 503), new Vector2(640, 503), new Vector2(972, 503)];
	namePositionsTrial = [new Vector2(300, 476), new Vector2(640, 476), new Vector2(972, 476)];

	get ActualIndex() {
		return this.startingIndex + this.index_;
	}

	$ctor() {
		super.$ctor(true);
		this.AddMenuItem(new MenuItem().$ctor(Global.selectStageTex, this.itemRects[0].c(), this.itemPositions[0].c()));
		this.AddMenuItem(new MenuItem().$ctor(Global.selectStageTex, this.itemRects[1].c(), this.itemPositions[1].c()));
		this.AddMenuItem(new MenuItem().$ctor(Global.selectStageTex, this.itemRects[2].c(), this.itemPositions[2].c()));
		return this;
	}

	Update$StageSelectMenu(dt, currInput, gameState) {
		this.arrowOffsetX += this.arrowOffsetRateX * dt;
		if (this.arrowOffsetX > 5) {
			this.arrowOffsetX = 5;
			this.arrowOffsetRateX = -this.arrowOffsetRateX;
		}
		if (this.arrowOffsetX < -5) {
			this.arrowOffsetX = -5;
			this.arrowOffsetRateX = -this.arrowOffsetRateX;
		}
		if (currInput.IsButtonPressed(Buttons.DPadRight) && this.index_ == 2 && this.startingIndex + 2 < this.maxIndex) {
			this.startingIndex++;
			for (let i = 0; i < 3; i++) {
				this.menuItems_[i] = new MenuItem().$ctor(Global.selectStageTex, this.itemRects[i + this.startingIndex].c(), this.itemPositions[i].c());
			}
		}
		if (currInput.IsButtonPressed(Buttons.DPadLeft) && this.index_ == 0 && this.startingIndex > 0) {
			this.startingIndex--;
			for (let i = 0; i < 3; i++) {
				this.menuItems_[i] = new MenuItem().$ctor(Global.selectStageTex, this.itemRects[i + this.startingIndex].c(), this.itemPositions[i].c());
			}
		}
		this.Update$Menu(dt, currInput);
		if (currInput.IsButtonPressed(Buttons.A) && (!Global.IsTrialMode || this.ActualIndex == 0 || this.ActualIndex == 1)) {
			this.currentLevel = this.ActualIndex;
			switch (this.currentLevel) {
			case 1:
				this.currentLevel = 4;
				break;
			case 2:
				this.currentLevel = 3;
				break;
			case 3:
				this.currentLevel = 2;
				break;
			case 4:
				this.currentLevel = 1;
				break;
			}
			this.ResetMenu();
			Global.PlayCatSound();
			if (this.lastGameState == GameState.MAIN_MENU) {
				gameState.v = GameState.CAT_SELECT;
			} else {
				gameState.v = GameState.PLAY;
			}
		}
		if (currInput.IsButtonPressed(Buttons.B)) {
			Global.PlayCatSound();
			this.ResetMenu();
			gameState.v = this.lastGameState;
		}
	}

	ResetMenu() {
		this.index_ = 0;
		this.startingIndex = 0;
		for (let i = 0; i < 3; i++) {
			this.menuItems_[i] = new MenuItem().$ctor(Global.selectStageTex, this.itemRects[i].c(), this.itemPositions[i].c());
		}
	}

	Draw$StageSelectMenu(spriteBatch) {
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
		this.DrawForeground(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.selectStageTex, Vector2.Zero, new Rectangle(0, 0, 1280, 720), Color.White);
		if (this.startingIndex < this.maxIndex - 2) {
			spriteBatch.Draw(Global.selectStageTex, new Vector2(1210 + this.arrowOffsetX, 280), new Rectangle(1282, 0, 73, 106), Color.White, 0, new Vector2(36.5, 53), 1, SpriteEffects.None, 0);
		}
		if (this.startingIndex > 0) {
			spriteBatch.Draw(Global.selectStageTex, new Vector2(70 + this.arrowOffsetX, 280), new Rectangle(1360, 0, 73, 106), Color.White, 0, new Vector2(36.5, 53), 1, SpriteEffects.None, 0);
		}
		if (Global.IsTrialMode) {
			if (this.startingIndex == 0) {
				spriteBatch.Draw(Global.selectStageTex, new Vector2(300, 503), new Rectangle(0, 1051, 224, 48), Color.White, 0, new Vector2(112, 24), 1, SpriteEffects.None, 0);
				spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex + 1], this.namePositions[1], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex + 1]), 2), 1, SpriteEffects.None, 0);
				for (let i = 2; i < 3; i++) {
					spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex + i], this.namePositionsTrial[i], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex + i]), 2), 1, SpriteEffects.None, 0);
					spriteBatch.Draw(Global.selectStageTex, Vector2.add(this.namePositionsTrial[i], new Vector2(0, 38)), new Rectangle(874, 1051, 288, 50), Color.White, 0, new Vector2(144, 25), 1, SpriteEffects.None, 0);
				}
			} else if (this.startingIndex == 1) {
				spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex], this.namePositions[0], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex]), 2), 1, SpriteEffects.None, 0);
				for (let i = 1; i < 3; i++) {
					spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex + i], this.namePositionsTrial[i], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex + i]), 2), 1, SpriteEffects.None, 0);
					spriteBatch.Draw(Global.selectStageTex, Vector2.add(this.namePositionsTrial[i], new Vector2(0, 38)), new Rectangle(874, 1051, 288, 50), Color.White, 0, new Vector2(144, 25), 1, SpriteEffects.None, 0);
				}
			} else {
				for (let i = 0; i < 3; i++) {
					spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex + i], this.namePositionsTrial[i], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex + i]), 2), 1, SpriteEffects.None, 0);
					spriteBatch.Draw(Global.selectStageTex, Vector2.add(this.namePositionsTrial[i], new Vector2(0, 38)), new Rectangle(874, 1051, 288, 50), Color.White, 0, new Vector2(144, 25), 1, SpriteEffects.None, 0);
				}
			}
		} else {
			for (let i = 0; i < 3; i++) {
				spriteBatch.DrawString(Global.menuFont, this.stageNames[this.startingIndex + i], this.namePositions[i], Color.Black, 0, Vector2.div(Global.menuFont.MeasureString(this.stageNames[this.startingIndex + i]), 2), 1, SpriteEffects.None, 0);
			}
		}
	}

	DrawForeground(spriteBatch) {
		if (!Global.IsTrialMode) {
			return;
		}
		if (this.startingIndex == 0) {
			spriteBatch.Draw(Global.selectStageTex, this.itemPositions[0], new Rectangle(1000, 722, 269, 92), Color.White, 0, new Vector2(134.5, 46), 1, SpriteEffects.None, 0);
			for (let i = 2; i < 3; i++) {
				spriteBatch.Draw(Global.selectStageTex, this.itemPositions[i], new Rectangle(0, 1103, 319, 319), Color.White, 0, new Vector2(159.5, 159.5), 1, SpriteEffects.None, 0);
			}
		} else if (this.startingIndex == 1) {
			for (let i = 1; i < 3; i++) {
				spriteBatch.Draw(Global.selectStageTex, this.itemPositions[i], new Rectangle(0, 1103, 319, 319), Color.White, 0, new Vector2(159.5, 159.5), 1, SpriteEffects.None, 0);
			}
		} else {
			for (let i = 0; i < 3; i++) {
				spriteBatch.Draw(Global.selectStageTex, this.itemPositions[i], new Rectangle(0, 1103, 319, 319), Color.White, 0, new Vector2(159.5, 159.5), 1, SpriteEffects.None, 0);
			}
		}
	}

	getCurrentLevel() {
		return this.currentLevel;
	}

	SetLastGameState(gameState) {
		this.lastGameState = gameState;
	}
}

export class StarEffect extends ParticleSystem {

	$ctor(effects) {
		super.$ctor(effects);
		return this;
	}

	InitializeConstants() {
		this.minInitialSpeed = 20;
		this.maxInitialSpeed = 40;
		this.minAcceleration = 0;
		this.maxAcceleration = 10;
		this.minLifetime = 0.25;
		this.maxLifetime = 0.75;
		this.minScale = 1;
		this.maxScale = 1;
		this.minNumParticles = 3;
		this.maxNumParticles = 5;
		this.minRotationSpeed = 0;
		this.maxRotationSpeed = 0;
	}
}

export class StaticBackgroundElement {
	texture_ = null;
	texRect_ = new Rectangle();
	position_ = new Vector2();

	$ctor() { return this; }

	Draw(spriteBatch) {
		spriteBatch.Draw(this.texture_, this.position_, this.texRect_, Color.White);
	}

	Reset(texture, texRect, position) {
		this.texture_ = texture;
		this.texRect_ = texRect.c();
		this.position_ = position.c();
	}
}

export class StorageDeviceEventArgs extends EventArgs {
	EventResponse = 0;

	$ctor() { return this; }
}

export class StorageDeviceManager extends GameComponent {
	static ReselectStorageDeviceText = null;
	static DisconnectReselectDeviceText = null;
	static ForceReselectDeviceText = null;
	static ForceDisconnectReselectText = null;
	wasDeviceConnected = false;
	showDeviceSelector = false;
	promptToReSelectDevice = false;
	promptToForceReselect = false;
	promptForDisconnect = false;
	promptForDisconnectForced = false;
	eventArgs = new StorageDeviceEventArgs().$ctor();
	promptEventArgs = new StorageDevicePromptEventArgs().$ctor();
	DeviceSelected = null;
	DeviceSelectorCanceled = null;
	DevicePromptClosed = null;
	DeviceDisconnected = null;
	Device = null;
	Player = null;
	PlayerToPrompt = 0;
	RequiredBytes = 0;

	$ctor1(game) {
		this.$ctor5(game, null, 0);
		return this;
	}

	$ctor2(game, player) {
		this.$ctor4(game, player, 0);
		return this;
	}

	$ctor3(game, requiredBytes) {
		this.$ctor5(game, null, requiredBytes);
		return this;
	}

	$ctor4(game, player, requiredBytes) {
		this.$ctor5(game, player, requiredBytes);
		return this;
	}

	$ctor5(game, player, requiredBytes) {
		this.Player = player;
		this.RequiredBytes = requiredBytes;
		this.PlayerToPrompt = PlayerIndex.One;
		return this;
	}

	PromptForDevice() {
		this.showDeviceSelector = true;
	}

	Update(gameTime) {
		if (this.Device != null && !this.Device.IsConnected && this.wasDeviceConnected) {
			this.FireDeviceDisconnectedEvent();
		}
		try {
			if (!Guide.IsVisible) {
				if (this.showDeviceSelector) {
					this.showDeviceSelector = false;
					if ((this.Player != null)) {
						StorageDevice.BeginShowSelector(this.Player, this.RequiredBytes, 0, this.deviceSelectorCallback.bind(this), null);
					} else {
						StorageDevice.BeginShowSelector(this.RequiredBytes, 0, this.deviceSelectorCallback.bind(this), null);
					}
				} else if (this.promptToReSelectDevice) {
					if ((this.Player != null)) {
						Guide.BeginShowMessageBox(this.Player, "Reselect Storage Device?", "No storage device was selected. Would you like to re-select the storage device?", ["Yes. Select new device.", "No. Continue without device."], 0, MessageBoxIcon.None, this.reselectPromptCallback.bind(this), null);
					} else {
						Guide.BeginShowMessageBox("Reselect Storage Device?", "No storage device was selected. Would you like to re-select the storage device?", ["Yes. Select new device.", "No. Continue without device."], 0, MessageBoxIcon.None, this.reselectPromptCallback.bind(this), null);
					}
				} else if (this.promptForDisconnect) {
					if ((this.Player != null)) {
						Guide.BeginShowMessageBox(this.Player, "Storage Device Disconnected", "An active storage device has been disconnected. Would you like to select a new storage device?", ["Yes. Select new device.", "No. Continue without device."], 0, MessageBoxIcon.None, this.reselectPromptCallback.bind(this), null);
					} else {
						Guide.BeginShowMessageBox("Storage Device Disconnected", "An active storage device has been disconnected. Would you like to select a new storage device?", ["Yes. Select new device.", "No. Continue without device."], 0, MessageBoxIcon.None, this.reselectPromptCallback.bind(this), null);
					}
				} else if (this.promptToForceReselect) {
					if ((this.Player != null)) {
						Guide.BeginShowMessageBox(this.Player, "Reselect Storage Device", "No storage device was selected. A storage device is required to continue. Select Ok to choose a storage device.", ["Ok"], 0, MessageBoxIcon.None, this.forcePromptCallback.bind(this), null);
					} else {
						Guide.BeginShowMessageBox("Reselect Storage Device", "No storage device was selected. A storage device is required to continue. Select Ok to choose a storage device.", ["Ok"], 0, MessageBoxIcon.None, this.forcePromptCallback.bind(this), null);
					}
				} else if (this.promptForDisconnectForced) {
					if ((this.Player != null)) {
						Guide.BeginShowMessageBox(this.Player, "Storage Device Disconnected", "An active storage device has been disconnected. A storage device is required to continue. Select Ok to choose a storage device.", ["Ok"], 0, MessageBoxIcon.None, this.forcePromptCallback.bind(this), null);
					} else {
						Guide.BeginShowMessageBox("Storage Device Disconnected", "An active storage device has been disconnected. A storage device is required to continue. Select Ok to choose a storage device.", ["Ok"], 0, MessageBoxIcon.None, this.forcePromptCallback.bind(this), null);
					}
				}
			}
		} catch (e) {
			if (!(e instanceof GamerServicesNotAvailableException || e instanceof GuideAlreadyVisibleException)) throw e;
		}
		this.wasDeviceConnected = this.Device != null && this.Device.IsConnected;
	}

	forcePromptCallback(ar) {
		this.promptToForceReselect = false;
		this.promptForDisconnectForced = false;
		Guide.EndShowMessageBox(ar);
		this.showDeviceSelector = true;
	}

	reselectPromptCallback(ar) {
		this.promptForDisconnect = false;
		this.promptToReSelectDevice = false;
		let num = Guide.EndShowMessageBox(ar);
		this.showDeviceSelector = (num != null) && num == 0;
		this.promptEventArgs.PromptForDevice = this.showDeviceSelector;
		if (this.DevicePromptClosed != null) {
			this.DevicePromptClosed(this, this.promptEventArgs);
		}
	}

	deviceSelectorCallback(ar) {
		this.Device = StorageDevice.EndShowSelector(ar);
		if (this.Device != null) {
			if (this.DeviceSelected != null) {
				this.DeviceSelected(this, EventArgs.Empty);
			}
			return;
		}
		this.eventArgs.EventResponse = StorageDeviceSelectorEventResponse.Prompt;
		if (this.DeviceSelectorCanceled != null) {
			this.DeviceSelectorCanceled(this, this.eventArgs);
		}
		this.HandleEventArgResults();
	}

	FireDeviceDisconnectedEvent() {
		this.eventArgs.EventResponse = StorageDeviceSelectorEventResponse.Prompt;
		if (this.DeviceDisconnected != null) {
			this.DeviceDisconnected(this, this.eventArgs);
		}
		this.HandleEventArgResults();
	}

	HandleEventArgResults() {
		this.Device = null;
		switch (this.eventArgs.EventResponse) {
		case StorageDeviceSelectorEventResponse.Prompt:
			if (this.wasDeviceConnected) {
				this.promptForDisconnect = true;
			} else {
				this.promptToReSelectDevice = true;
			}
			break;
		case StorageDeviceSelectorEventResponse.Force:
			if (this.wasDeviceConnected) {
				this.promptForDisconnectForced = true;
			} else {
				this.promptToForceReselect = true;
			}
			break;
		default:
			this.promptForDisconnect = false;
			this.promptForDisconnectForced = false;
			this.promptToForceReselect = false;
			this.showDeviceSelector = false;
			break;
		}
	}
}

export class StorageDevicePromptEventArgs extends EventArgs {
	PromptForDevice = false;

	$ctor() { return this; }
}

export class TrialMenu extends Menu {
	startTimer = 0;
	canBuyGame = false;

	$ctor() {
		super.$ctor(true);
		return this;
	}

	Update$TrialMenu(dt, currInput, gameState) {
		this.startTimer += dt;
		if (!(this.startTimer > 1)) {
			return;
		}
		this.Update$Menu(dt, currInput);
		if (!currInput.IsButtonPressed(Buttons.A)) {
			return;
		}
		Global.PlayCatSound();
		switch (this.index_) {
		case 0:
			if (this.canBuyGame) {
				if (Global.IsTrialMode && Global.CanBuyGame()) {
					Guide.ShowMarketplace(Global.playerIndex);
				}
			} else {
				this.index_ = 0;
				gameState.v = GameState.MAIN_MENU;
			}
			break;
		case 1:
			this.index_ = 0;
			gameState.v = GameState.MAIN_MENU;
			break;
		}
	}

	Draw$TrialMenu(spriteBatch) {
		if (Global.IsTrialMode) {
			this.canBuyGame = Global.CanBuyGame();
		} else {
			this.canBuyGame = false;
		}
		if (this.canBuyGame && (this.menuItems_.length == 1 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.trialTex, new Rectangle(0, 558, 379, 106), new Vector2(438.5, 557)));
			this.AddMenuItem(new MenuItem().$ctor(Global.trialTex, new Rectangle(380, 558, 379, 106), new Vector2(841.5, 557)));
			this.SetItemVertices();
		}
		if (!this.canBuyGame && (this.menuItems_.length == 2 || this.menuItems_.length == 0)) {
			this.menuItems_.length = 0;
			this.index_ = 0;
			this.AddMenuItem(new MenuItem().$ctor(Global.trialTex, new Rectangle(380, 558, 379, 106), new Vector2(841.5, 557)));
			this.SetItemVertices();
		}
		this.DrawBackground(spriteBatch);
		super.Draw$Menu(spriteBatch);
	}

	DrawBackground(spriteBatch) {
		spriteBatch.Draw(Global.trialTex, new Vector2(222, 82), new Rectangle(0, 0, 836, 556), Color.White);
	}

	ResetStartTimer() {
		this.startTimer = 0;
	}
}

export class Tunnel {
	visible_ = true;
	tunnelEffects_ = null;
	normalColor = new Color();
	BColor = new Color();
	WColor = new Color();
	velocity = 476;
	vertices = null;
	vertices2 = null;
	animFrames = null;
	animOffset = 0;
	animTimer = 0;
	animTime = 0.04166666;
	symbolIndexes = null;
	symbolLineInfo = null;
	symbolCollisionRects = null;
	firstIndex = 0;
	lastIndex = 0;
	width = 0;
	width2 = 0;
	lineWidth = 3;
	height = 500;
	minHeight = 350;
	a = 0;
	b = 0;
	c = 0;
	d = 0;
	x = 0;
	maxSlope = 2;
	effect = 0;
	colorIndex = 0;
	t2 = 0;
	t = 0;

	$ctor(_num, _num2) {
		this.tunnelEffects_ = new TunnelEffects().$ctor();
		this.Reset(_num, _num2);
		this.animFrames = new Array(_num + 1).fill(0);
		for (let i = 0; i <= _num; i++) {
			this.animFrames[i] = Global.Random.Next(18);
		}
		this.symbolIndexes = new Array(3).fill(0);
		for (let i = 0; i < this.symbolIndexes.length; i++) {
			this.symbolIndexes[i] = Global.Random.Next(10);
		}
		this.symbolLineInfo = [[new Vector2(50, 88), new Vector2(32, 69), new Vector2(13, 57), new Vector2(6, 45), new Vector2(6, 29), new Vector2(14, 15), new Vector2(28, 11), new Vector2(42, 16), new Vector2(50, 27), new Vector2(58, 16), new Vector2(72, 11), new Vector2(86, 15), new Vector2(94, 29), new Vector2(94, 45), new Vector2(87, 57), new Vector2(68, 69)], [new Vector2(14, 14), new Vector2(86, 14), new Vector2(86, 86), new Vector2(14, 86)], [new Vector2(2, 37), new Vector2(33, 32), new Vector2(50, 4), new Vector2(66, 32), new Vector2(98, 37), new Vector2(74, 61), new Vector2(78, 92), new Vector2(50, 79), new Vector2(21, 92), new Vector2(24, 61)], [new Vector2(9, 52), new Vector2(10, 41), new Vector2(13, 31), new Vector2(21, 21), new Vector2(30, 15), new Vector2(40, 11), new Vector2(48, 9), new Vector2(54, 10), new Vector2(62, 11), new Vector2(72, 14), new Vector2(80, 20), new Vector2(88, 31), new Vector2(91, 42), new Vector2(92, 51), new Vector2(83, 47), new Vector2(73, 52), new Vector2(64, 47), new Vector2(54, 52), new Vector2(54, 85), new Vector2(48, 93), new Vector2(40, 93), new Vector2(32, 88), new Vector2(35, 81), new Vector2(41, 86), new Vector2(46, 80), new Vector2(46, 52), new Vector2(36, 47), new Vector2(27, 52), new Vector2(19, 46)], [new Vector2(75, 90), new Vector2(25, 90), new Vector2(9, 42), new Vector2(49, 12), new Vector2(89, 42)], [new Vector2(6, 82), new Vector2(50, 8), new Vector2(94, 82)], [new Vector2(5, 25), new Vector2(5, 75), new Vector2(50, 75), new Vector2(50, 95), new Vector2(95, 50), new Vector2(50, 5), new Vector2(50, 25)], [new Vector2(10, 50), new Vector2(15, 30), new Vector2(30, 15), new Vector2(50, 10), new Vector2(70, 15), new Vector2(85, 30), new Vector2(90, 50), new Vector2(85, 70), new Vector2(70, 85), new Vector2(50, 90), new Vector2(30, 85), new Vector2(15, 70)], [new Vector2(5, 50), new Vector2(28, 10), new Vector2(74, 10), new Vector2(95, 50), new Vector2(74, 90), new Vector2(28, 90)], [new Vector2(9, 69), new Vector2(22, 74), new Vector2(39, 73), new Vector2(57, 58), new Vector2(62, 40), new Vector2(57, 22), new Vector2(40, 7), new Vector2(57, 6), new Vector2(77, 15), new Vector2(91, 33), new Vector2(93, 58), new Vector2(87, 76), new Vector2(69, 91), new Vector2(49, 95), new Vector2(28, 90), new Vector2(15, 80)]];
		this.symbolCollisionRects = [[new Rectangle(17, 12, 22, 7), new Rectangle(10, 19, 34, 28), new Rectangle(21, 47, 60, 15), new Rectangle(31, 62, 41, 12), new Rectangle(41, 74, 18, 11), new Rectangle(44, 22, 12, 25), new Rectangle(56, 18, 34, 29), new Rectangle(62, 12, 22, 6)], [new Rectangle(14, 14, 72, 72)], [new Rectangle(23, 82, 13, 8), new Rectangle(63, 82, 14, 8), new Rectangle(25, 54, 50, 28), new Rectangle(17, 47, 66, 7), new Rectangle(10, 39, 80, 8), new Rectangle(30, 35, 43, 4), new Rectangle(37, 25, 8, 10), new Rectangle(45, 12, 10, 23), new Rectangle(55, 25, 8, 10)], [new Rectangle(42, 11, 22, 4), new Rectangle(37, 15, 38, 5), new Rectangle(24, 20, 54, 7), new Rectangle(19, 27, 65, 9), new Rectangle(14, 36, 75, 13), new Rectangle(44, 49, 12, 39), new Rectangle(34, 83, 10, 11)], [new Rectangle(15, 39, 69, 19), new Rectangle(19, 59, 61, 13), new Rectangle(26, 73, 48, 16), new Rectangle(29, 28, 40, 10), new Rectangle(41, 19, 6, 8)], [new Rectangle(15, 75, 71, 6), new Rectangle(20, 64, 61, 11), new Rectangle(26, 54, 49, 10), new Rectangle(31, 45, 39, 9), new Rectangle(36, 35, 30, 10), new Rectangle(39, 26, 24, 9), new Rectangle(44, 17, 14, 9), new Rectangle(48, 11, 6, 6)], [new Rectangle(53, 85, 2, 6), new Rectangle(52, 75, 9, 9), new Rectangle(79, 42, 8, 16), new Rectangle(73, 34, 5, 33), new Rectangle(52, 9, 2, 7), new Rectangle(6, 26, 66, 48), new Rectangle(52, 16, 9, 9)], [new Rectangle(11, 45, 78, 12), new Rectangle(14, 33, 72, 12), new Rectangle(21, 24, 58, 12), new Rectangle(38, 12, 24, 12), new Rectangle(14, 57, 72, 12), new Rectangle(21, 69, 58, 12), new Rectangle(38, 81, 24, 10)], [new Rectangle(11, 42, 6, 15), new Rectangle(17, 30, 6, 40), new Rectangle(23, 27, 7, 57), new Rectangle(30, 13, 43, 74), new Rectangle(73, 22, 7, 56), new Rectangle(80, 31, 6, 36), new Rectangle(86, 44, 5, 12)], [new Rectangle(45, 8, 6, 7), new Rectangle(51, 10, 9, 12), new Rectangle(60, 12, 12, 60), new Rectangle(72, 19, 9, 13), new Rectangle(72, 32, 16, 41), new Rectangle(48, 61, 12, 11), new Rectangle(14, 72, 68, 8), new Rectangle(19, 80, 54, 8), new Rectangle(32, 88, 29, 5)]];
		return this;
	}

	Update(dt, helicopter, scoreSystem, stageIndex, catIndex) {
		this.t2 += dt;
		this.animTimer += dt;
		if (this.animTimer > this.animTime) {
			this.animTimer = 0;
			this.animOffset = (this.animOffset + 1) % 18;
		}
		if (!this.IsOn() && !helicopter.IsDead()) {
			this.Reset(40, 3);
		}
		if (this.IsOn()) {
			this.Collides(helicopter, scoreSystem, stageIndex, catIndex);
			this.t += dt;
			if (this.t > 0.5) {
				if (this.height > this.minHeight) {
					this.height--;
				}
				this.t = 0;
			}
			this.Shift(dt);
		}
		switch (this.effect) {
		case TunnelEffect.Normal:
			Global.tunnelColor = this.normalColor;
			break;
		case TunnelEffect.BW:
			if (this.t2 > Global.BPM) {
				if (Color.eq(Global.tunnelColor, this.WColor)) {
					Global.tunnelColor = this.BColor;
				} else {
					Global.tunnelColor = this.WColor;
				}
				this.t2 = 0;
			}
			break;
		case TunnelEffect.BWDouble:
			if (this.t2 > Global.BPM / 2) {
				if (Color.eq(Global.tunnelColor, this.WColor)) {
					Global.tunnelColor = this.BColor;
				} else {
					Global.tunnelColor = this.WColor;
				}
				this.t2 = 0;
			}
			break;
		case TunnelEffect.BWQuad:
			if (this.t2 > Global.BPM / 4) {
				if (Color.eq(Global.tunnelColor, this.WColor)) {
					Global.tunnelColor = this.BColor;
				} else {
					Global.tunnelColor = this.WColor;
				}
				this.t2 = 0;
			}
			break;
		case TunnelEffect.Rainbow:
			this.colorIndex = (this.colorIndex + 1) % 6;
			Global.tunnelColor = Global.rainbowColors[this.colorIndex];
			break;
		case TunnelEffect.RainbowPunctuated:
			if (this.t2 > Global.BPM) {
				this.colorIndex = (this.colorIndex + 3) % 8;
				Global.tunnelColor = Global.rainbowColors8[this.colorIndex];
				this.t2 = 0;
			}
			break;
		case TunnelEffect.Disappear:
			if (this.t2 > Global.BPM) {
				this.visible_ = !this.visible_;
				this.t2 = 0;
			}
			break;
		}
		this.tunnelEffects_.UpdateTunnel(dt, this.vertices, this.width, this.height, this.velocity);
		this.tunnelEffects_.UpdateSymbols(dt, this.vertices2, this.symbolLineInfo[this.symbolIndexes[0]], this.symbolLineInfo[this.symbolIndexes[1]], this.symbolLineInfo[this.symbolIndexes[2]], this.velocity);
	}

	Shift(dt) {
		for (let i = 0; i < this.vertices.length; i++) {
			this.vertices[i].X -= this.velocity * dt;
		}
		for (let j = 0; j < this.vertices2.length; j++) {
			this.vertices2[j].X -= this.velocity * dt;
			if (this.vertices2[j].X < (-this.width2)) {
				this.vertices2[j].X = Math.max(this.vertices2[(j + 1) % 3].X, this.vertices2[(j + 2) % 3].X) + 500;
				this.symbolIndexes[j] = Global.Random.Next(10);
				this.vertices2[j].Y = this.GenerateBlock(this.vertices[this.lastIndex].Y);
			}
		}
		if (this.vertices[this.firstIndex].X < (-this.width)) {
			this.vertices[this.firstIndex].X = this.vertices[this.lastIndex].X + this.width;
			this.vertices[this.firstIndex].Y = this.GenerateHeight(this.vertices[this.lastIndex].Y, (648 - this.height) - this.vertices[this.lastIndex].Y);
			this.lastIndex = this.firstIndex;
			this.firstIndex = (this.firstIndex + 1) % this.vertices.length;
		}
	}

	GenerateHeight(dH1, dH2) {
		this.x += this.width;
		if (this.x > this.c) {
			this.x = 0;
			this.d = dH1;
			this.c = Global.Random.Next(3, (640 / this.width | 0)) * this.width;
			this.b = Math.PI / this.c;
			let num = -dH1 + 72;
			this.a = Global.RandomBetween((num > -this.maxSlope / this.b) ? num : (-this.maxSlope / this.b), (dH2 < this.maxSlope / this.b) ? dH2 : (this.maxSlope / this.b));
		}
		return this.d + this.a * (Math.cos((this.b * this.x) + Math.PI) + 1) / 2;
	}

	GenerateBlock(dH1) {
		return dH1 + Global.RandomBetween(0, this.height - 100);
	}

	Draw(spriteBatch) {
		if (this.visible_) {
			this.tunnelEffects_.Draw(spriteBatch);
		}
	}

	DrawRectangle(spriteBatch, position_, rect_) {
		spriteBatch.Draw(Global.pixel, new Rectangle((position_.X | 0) + rect_.X, (position_.Y | 0) + rect_.Y, rect_.Width, this.lineWidth), Global.tunnelColor);
		spriteBatch.Draw(Global.pixel, new Rectangle((position_.X | 0) + rect_.X, (position_.Y | 0) + rect_.Y + rect_.Height, rect_.Width, this.lineWidth), Global.tunnelColor);
		spriteBatch.Draw(Global.pixel, new Rectangle((position_.X | 0) + rect_.X, (position_.Y | 0) + rect_.Y, this.lineWidth, rect_.Height), Global.tunnelColor);
		spriteBatch.Draw(Global.pixel, new Rectangle((position_.X | 0) + rect_.X + rect_.Width, (position_.Y | 0) + rect_.Y, this.lineWidth, rect_.Height), Global.tunnelColor);
	}

	Reset(_num, _num2) {
		this.t = 0;
		this.height = 500;
		this.width = (1280 / _num | 0);
		this.width2 = 100;
		this.vertices = Array.from({ length: _num + 1 }, () => new Vector2());
		for (let i = 0; i <= _num; i++) {
			this.vertices[i] = new Vector2(i * this.width, 72);
		}
		this.firstIndex = 0;
		this.lastIndex = _num;
		this.vertices2 = Array.from({ length: _num2 }, () => new Vector2());
		for (let j = 0; j < _num2; j++) {
			this.vertices2[j] = new Vector2(1280 + j * 500, this.GenerateBlock(72));
		}
		this.velocity = 0;
		this.a = 0;
		this.b = 0;
		this.c = 0;
		this.d = 0;
		this.x = 0;
		if (this.effect != TunnelEffect.Disappear) {
			this.visible_ = true;
		}
	}

	TurnOn() {
		this.velocity = 476;
	}

	TurnOff() {
		this.velocity = 0;
	}

	IsOn() {
		return this.velocity != 0;
	}

	Set(tunnelEffect) {
		this.effect = tunnelEffect;
		this.t2 = 0;
		this.visible_ = true;
	}

	SetColor(normalColor, bColor, wColor) {
		this.normalColor = normalColor;
		this.BColor = bColor;
		this.WColor = wColor;
	}

	Collides(helicopter, scoreSystem, stageIndex, catIndex) {
		if (helicopter.IsDead()) {
			return;
		}
		for (let i = 0; i < this.vertices2.length; i++) {
			for (let j = 0; j < this.symbolCollisionRects[this.symbolIndexes[i]].length; j++) {
				if (new Rectangle((this.vertices2[i].X | 0) + this.symbolCollisionRects[this.symbolIndexes[i]][j].X, (this.vertices2[i].Y | 0) + this.symbolCollisionRects[this.symbolIndexes[i]][j].Y, this.symbolCollisionRects[this.symbolIndexes[i]][j].Width, this.symbolCollisionRects[this.symbolIndexes[i]][j].Height).Intersects(helicopter.CollisionRect)) {
					helicopter.Kill();
					Global.SetVibrationTemp(true);
					this.velocity = 0;
					scoreSystem.End(stageIndex, catIndex);
					return;
				}
			}
		}
		let num = this.vertices[this.firstIndex].X;
		let num2 = (((helicopter.CollisionRect.X - num) / this.width) | 0);
		let num3 = ((((helicopter.CollisionRect.X + helicopter.CollisionRect.Width) - num) / this.width) | 0);
		for (let i = num2; i <= num3; i++) {
			if (this.vertices[(this.firstIndex + i) % this.vertices.length].Y > helicopter.CollisionRect.Y || this.vertices[(this.firstIndex + i) % this.vertices.length].Y + this.height < (helicopter.CollisionRect.Y + helicopter.CollisionRect.Height)) {
				helicopter.Kill();
				Global.SetVibrationTemp(true);
				this.velocity = 0;
				scoreSystem.End(stageIndex, catIndex);
				break;
			}
		}
	}
}

export class TunnelEffects {
	particles_ = new Array(246).fill(null);
	particles2_ = new Array(100).fill(null);
	activeParticles2_ = 0;
	particleDensity_ = 0;
	minStartScale_ = 0;
	maxStartScale_ = 0;
	minLifetime_ = 0;
	maxLifetime_ = 0;
	scaleRate_ = 0;
	speed_ = 0;
	acceleration_ = 0;

	$ctor() {
		this.particleDensity_ = 3;
		this.minStartScale_ = 0.5;
		this.maxStartScale_ = 0.8;
		this.minLifetime_ = 0.3;
		this.maxLifetime_ = 0.5;
		this.scaleRate_ = 1.5;
		this.speed_ = 21;
		this.acceleration_ = 32;
		for (let i = 0; i < this.particles_.length; i++) {
			this.particles_[i] = new TunnelParticle().$ctor();
		}
		for (let i = 0; i < this.particles2_.length; i++) {
			this.particles2_[i] = new TunnelParticle().$ctor();
		}
		return this;
	}

	UpdateTunnel(dt, vertices, width, height, tunnelVelocity) {
		for (let i = 0; i < this.particles_.length; i++) {
			this.particles_[i].Update(dt, tunnelVelocity);
		}
		for (let i = 0; i < 41; i++) {
			for (let j = i * 2 * this.particleDensity_; j < this.particleDensity_ + i * 2 * this.particleDensity_; j++) {
				if (!this.particles_[j].visible_) {
					let x = vertices[i].X + Global.RandomBetween(0, width);
					let y = vertices[i].Y;
					let num = Global.RandomBetween(0, Math.PI * 2);
					let num2 = Math.cos(num);
					let num3 = Math.sin(num);
					let lifetime = Global.RandomBetween(this.minLifetime_, this.maxLifetime_);
					let startScale = Global.RandomBetween(this.minStartScale_, this.maxStartScale_);
					this.particles_[j].Reset(new Vector2(x, y), new Vector2(this.speed_ * num2, this.speed_ * num3), new Vector2(this.acceleration_ * num2, this.acceleration_ * num3), startScale, this.scaleRate_, lifetime);
				}
			}
			for (let j = this.particleDensity_ + i * 2 * this.particleDensity_; j < 2 * this.particleDensity_ + i * 2 * this.particleDensity_; j++) {
				if (!this.particles_[j].visible_) {
					let x = vertices[i].X + Global.RandomBetween(0, width);
					let y = vertices[i].Y + height;
					let num = Global.RandomBetween(0, Math.PI * 2);
					let num2 = Math.cos(num);
					let num3 = Math.sin(num);
					let lifetime = Global.RandomBetween(this.minLifetime_, this.maxLifetime_);
					let startScale = Global.RandomBetween(this.minStartScale_, this.maxStartScale_);
					this.particles_[j].Reset(new Vector2(x, y), new Vector2(this.speed_ * num2, this.speed_ * num3), new Vector2(this.acceleration_ * num2, this.acceleration_ * num3), startScale, this.scaleRate_, lifetime);
				}
			}
		}
	}

	UpdateSymbols(dt, symbolPositions, symbolVertices1, symbolVertices2, symbolVertices3, tunnelVelocity) {
		this.activeParticles2_ = 0;
		for (let i = 0; i < this.particles2_.length; i++) {
			this.particles2_[i].Update(dt, tunnelVelocity);
		}
		this.UpdateSymbolParticles(symbolPositions[0].c(), symbolVertices1);
		this.UpdateSymbolParticles(symbolPositions[1].c(), symbolVertices2);
		this.UpdateSymbolParticles(symbolPositions[2].c(), symbolVertices3);
	}

	UpdateSymbolParticles(symbolPosition, symbolVertices) {
		for (let i = 0; i < symbolVertices.length; i++) {
			let num = ((Vector2.Distance(symbolVertices[i], symbolVertices[(i + 1) % symbolVertices.length]) * this.particleDensity_ / 32 * 3 / 4) | 0);
			if (num == 0) {
				num = 1;
			}
			for (let j = 0; j < num; j++) {
				if (!this.particles2_[this.activeParticles2_].visible_) {
					let position = Vector2.add(symbolPosition, Vector2.Lerp(symbolVertices[i], symbolVertices[(i + 1) % symbolVertices.length], j / num));
					let velocity = Vector2.mul(Vector2.mul(Vector2.Normalize(Vector2.sub(symbolVertices[(i + 1) % symbolVertices.length], symbolVertices[i])), this.speed_), 1.5);
					let lifetime = Global.RandomBetween(this.minLifetime_, this.maxLifetime_);
					let startScale = this.minStartScale_ + Global.RandomBetween(0, (this.maxStartScale_ - this.minStartScale_) / 2);
					this.particles2_[this.activeParticles2_].Reset(position.c(), velocity.c(), Vector2.Zero, startScale, this.scaleRate_ * 3 / 4, lifetime);
				}
				this.activeParticles2_++;
			}
		}
	}

	Draw(spriteBatch) {
		let array = this.particles_;
		for (const tunnelParticle of array) {
			tunnelParticle.Draw(spriteBatch);
		}
		for (let j = 0; j < this.activeParticles2_; j++) {
			this.particles2_[j].Draw(spriteBatch);
		}
	}
}

export class TunnelParticle {
	visible_ = false;
	position_ = new Vector2();
	velocity_ = new Vector2();
	acceleration_ = new Vector2();
	origin_ = new Vector2();
	scale_ = 0;
	scaleRate_ = 0;
	lifetime_ = 0;
	timeSinceStart_ = 0;

	$ctor() {
		this.origin_ = new Vector2(16, 15);
		this.visible_ = false;
		return this;
	}

	Update(dt, tunnelVelocity) {
		this.velocity_ = Vector2.add(this.velocity_, (Vector2.mul(this.acceleration_, dt)));
		this.position_ = Vector2.add(this.position_, (Vector2.mul(this.velocity_, dt)));
		this.position_.X -= tunnelVelocity * dt;
		this.scale_ -= this.scaleRate_ * dt;
		this.timeSinceStart_ += dt;
		if (this.timeSinceStart_ > this.lifetime_ || this.position_.X < 0) {
			this.visible_ = false;
		}
	}

	Draw(spriteBatch) {
		spriteBatch.Draw(Global.tunnelStar, this.position_, null, new Color(new Vector4(Global.tunnelColor.ToVector3(), 0.75)), 0, this.origin_, this.scale_, SpriteEffects.None, 0);
	}

	Reset(position, velocity, acceleration, startScale, scaleRate, lifetime) {
		this.position_ = position.c();
		this.velocity_ = velocity.c();
		this.acceleration_ = acceleration.c();
		this.scale_ = startScale;
		this.scaleRate_ = scaleRate;
		this.lifetime_ = lifetime;
		this.timeSinceStart_ = 0;
		this.visible_ = true;
	}
}

export class Vine {
	active = false;
	position = new Vector2(0, -90);
	progress = 0;
	progressRate = 0.5;
	animTime = 0;
	animTimer = 0;
	animFrame = 0;

	$ctor() { return this; }

	Update(dt) {
		if (this.active) {
			this.progress += this.progressRate * dt;
			if (this.progress > 2) {
				this.TurnOff();
			}
			this.animTimer += dt;
			if (this.animTimer > this.animTime) {
				this.animTimer = 0;
				this.animFrame = (this.animFrame + 1) % 2;
			}
		}
	}

	Draw(spriteBatch) {
		if (this.active) {
			if (this.progress < 1) {
				spriteBatch.Draw(Global.backgroundSpritesTexture, Vector2.add(this.position, new Vector2(0, 810 - this.progress * 810)), new Rectangle(this.animFrame * 295, 1761 - ((this.progress * 810) | 0), 295, ((this.progress * 810) | 0)), Color.White);
			} else {
				spriteBatch.Draw(Global.backgroundSpritesTexture, Vector2.add(this.position, new Vector2(0, 810 - (2 - this.progress) * 810)), new Rectangle(this.animFrame * 295, 1761 - (((2 - this.progress) * 810) | 0), 295, (((2 - this.progress) * 810) | 0)), Color.White);
			}
		}
	}

	Reset() {
		this.progress = 0;
		this.animTime = 0.1;
		this.animTimer = 0;
		this.animFrame = 0;
		this.active = true;
	}

	TurnOff() {
		this.active = false;
	}
}

// Static initialisers, run once every class exists.
Camera.effectIndex = 0;
Camera.alpha = 1;
Camera.alphaMin = 0;
Camera.alphaMax = 1;
Camera.alphaRate = 1;
Camera.strength = 0.5;
Camera.effectOffset = new Vector2();
Camera.effectOffsetRate = new Vector2();
Camera.effectOffsetMax = new Vector2();
Camera.effects = new Array(5).fill(null);
Camera.shakeOffset = new Vector2();
Camera.moving_ = false;
Camera.movingVelocity_ = new Vector2(0, 0);
Camera.movingBound_ = 10;
Camera.rotating_ = false;
Camera.rotationRate_ = 0;
Camera.rotationMin_ = -Math.PI / 60;
Camera.rotationMax_ = Math.PI / 60;
Camera.scaling_ = false;
Camera.scaleRate_ = 0;
Camera.scaleMin_ = 1.1;
Camera.scaleMax_ = 1.2;
Camera.coloring_ = false;
Camera.colorHue_ = 0;
Camera.colorRate_ = 0;
Camera.colorMin_ = 0;
Camera.colorMax_ = 360;
Camera.position_ = new Vector2(640, 360);
Camera.rotation_ = 0;
Camera.scale_ = 1.1;
Camera.color_ = Color.White;
Global.IsTrialMode = false;
Global.playerIndex = null;
Global.mountainVelocity = 200;
Global.tunnelColor = Color.Black;
Global.rainbowColors = [Color.Red, Color.Orange, Color.Yellow, Color.Green, Color.Blue, Color.Violet];
Global.rainbowColors8 = [Color.Red, Color.Orange, Color.Yellow, Color.GreenYellow, Color.Green, Color.Blue, Color.Indigo, Color.Violet];
Global.menuItemOffset = Vector2.Zero;
Global.menuItemVelocity = new Vector2(200, 134);
Global.random = new Random();
Global.vibrationOn = true;
Global.vibratingTemp = false;
Global.vibratingEndless = false;
Global.vibratingPaused = false;
Global.vibrationTimer = 0;
Global.vibrationTime = 0.1;
ParticleSystem.AlphaBlendDrawOrder = 100;
ParticleSystem.AdditiveDrawOrder = 200;
StorageDeviceManager.ReselectStorageDeviceText = "No storage device was selected. Would you like to re-select the storage device?";
StorageDeviceManager.DisconnectReselectDeviceText = "An active storage device has been disconnected. Would you like to select a new storage device?";
StorageDeviceManager.ForceReselectDeviceText = "No storage device was selected. A storage device is required to continue. Select Ok to choose a storage device.";
StorageDeviceManager.ForceDisconnectReselectText = "An active storage device has been disconnected. A storage device is required to continue. Select Ok to choose a storage device.";
