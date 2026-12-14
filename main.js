import { Timeline } from './timeline.js';
import { ease } from './animation.js';
import { TimelineCanvas } from './timelinecanvas.js';
// import { injectEditor } from './editor/index.js';
// import { Path } from './path.js';
// injectEditor();

const timeline = new Timeline();
timeline.background().at(1).set('#000');

const HELLO = document.querySelector('.hello');
const square = document.querySelector('#bg-square');

timeline.anim(HELLO).at(1).place({ x: 200, y: 0 });
timeline.anim(HELLO).at(1).hide();

timeline.anim(square).at(1).place({ x: 200, y: 0 });
timeline.anim(square).at(1).hide();

// pos movement
timeline
	.anim(HELLO)
	.at(1)
	.show()
	.then()
	.for(300)
	.type('translateX')
	.spline([
		{ x: 0, y: 0.5 },
		{ x: 0.4, y: 0.8 },
	])
	.to(0)
	.then()
	.for(300)
	.type('translateX')
	.spline([
		{ x: 0.6, y: 0.2 },
		{ x: 1, y: 0.5 },
	])
	.to(-200)
	.then()
	.hide();

// scaling
timeline.anim(HELLO).at(1).type('scale').to(2).then().for(600).type('scale').spline(ease.expOut).to(1);
timeline.anim(HELLO)
	.at(1).type('scaleY').set(2)
	.then().at(50).type('scaleY').set(5)
	.then().at(100).type('scaleY').set(4)
	.then().at(150).type('scaleY').set(3)
	.then().at(200).type('scaleY').set(1);

timeline.anim(HELLO)
	.at(400).type('scaleX').set(0.5)
	.then().at(450).type('scaleX').set(5)
	.then().at(500).type('scaleX').set(2)
	.then().at(550).type('scaleX').set(0.1);

// elements
// timeline.anim(square).at(100).show().type('scale').set(2).then().at(150).hide();
timeline.anim(square).at(550).place({x: -200, y: 0}).show().type('scaleX').set(5).type('scaleY').set(0.1).then().at(600).hide();

const flare1 = document.querySelector('#flare1');
timeline.anim(flare1).at(1).type('color').set('#6064ea');
timeline.anim(flare1).at(1).place({x: 400, y: 300}).show().type('rotate').set(60).type('scale').set(1.5)
	.then().for(600).type('rotate').spline(ease.expIn).to(-15)
	.type('translateX').to(0)
	.then().hide();

// HELLO LEAVES at 600

// I AM starts --------------------------------------------

const IAM = document.querySelector('.iam');
timeline.anim(IAM).at(1).hide();

// timeline.background().at(600).set('#ffffff');
timeline.anim(IAM).at(600).place({x: 200, y:0}).show();
timeline
	.anim(IAM)
	.at(600)
	.show()
	.then()
	.for(300)
	.type('translateX')
	.spline([
		{ x: 0, y: 0.5 },
		{ x: 0.4, y: 0.8 },
	])
	.to(0)
	.then()
	.for(300)
	.type('translateX')
	.spline([
		{ x: 0.6, y: 0.2 },
		{ x: 1, y: 0.5 },
	])
	.to(-200)
	.then()
	.hide();

const charI = document.querySelector('#char-I');
const charApos = document.querySelector('#char-apos');
const charM = document.querySelector('#char-M');

timeline.anim(charI).at(1).hide();
timeline.anim(charApos).at(1).hide();
timeline.anim(charM).at(1).hide();

[charI, charApos, charM].forEach((char) => {
	timeline.anim(char).at(600).place({x: 200, y:0});
	timeline
		.anim(char)
		.at(600)
		.then()
		.for(300)
		.type('translateX')
		.spline([
			{ x: 0, y: 0.5 },
			{ x: 0.4, y: 0.8 },
		])
		.to(0)
		.then()
		.for(300)
		.type('translateX')
		.spline([
			{ x: 0.6, y: 0.2 },
			{ x: 1, y: 0.5 },
		])
		.to(-200)
		.then()
		.hide();
});

timeline.anim(charI).at(600).show().at(750).hide().at(900).show();
timeline.anim(charApos).at(650).show().at(800).hide().at(950).show();
timeline.anim(charM).at(700).show().at(850).hide().at(1000).show();

// color?
timeline.anim(IAM)
	.at(650)
	.type('color')
	.set('#6064ea')
	.then()
	.at(720)
	.type('color')
	.set('#000000');

// elements

const blackSquare = document.querySelector('.blackSquare');
timeline.anim(blackSquare).at(1).hide().type('color').set('#fff');

timeline.anim(blackSquare).at(600)
	.type('scaleY').set(0.2)
	.type('scaleX').set(3)
	.place({x: 200, y:0}).show()
	.then().for(100).type('translateX').to(-200)
	.then().at(650).hide();

const flare2 = document.querySelector('#flare2');
timeline.anim(flare2).at(1).type('color').set('#6064ea').hide();
timeline.anim(flare2).at(600).place({x: 100, y: 300}).show().type('rotate').set(762).type('scale').set(0.2)
	.then().for(600).type('rotate').spline([{x: 0.1, y: 0.5}, {x: 0.9, y: 0.5}]).by(-90)
	.type('translateX').by(-300)
	.then().hide();

const flare3 = document.querySelector('#flare3');
timeline.anim(flare3).at(1).type('color').set('#6064ea').hide();
timeline.anim(flare3).at(600).place({x: 500, y: -200}).show().type('rotate').set(1234).type('scale').set(0.15)
	.then().for(600).type('rotate').spline([{x: 0.1, y: 0.5}, {x: 0.9, y: 0.5}]).by(-68)
	.type('translateX').by(-500)
	.then().hide();



// SECTION ENDS AT 1200

// NAME COMES IN --------------------------------------------
timeline.background().at(1200).set('#000');

const customEase = [{ x: 0, y: 0.5 }, { x: 0.2, y: 1 }];
const customEaseFast = [{ x: 0, y: 0.8 }, { x: 0.2, y: 1 }];

const nameContainer = document.querySelector('.name');

timeline.anim(nameContainer).at(1).hide();
timeline.anim(nameContainer).at(1200).place({x: 600, y: 0}).show();
timeline.anim(nameContainer).at(1200).then().for(1600).type('translateX')
	.spline([{ x: 0, y: 0.8 }, { x: 0.2, y: 1 }]).to(0);

timeline.anim(nameContainer).at(1200).type('scale').set(10)
	.then().at(1250).type('scale').set(5)
	.then().at(1300).type('scale').set(2)
	.then().at(1350).type('scale').set(1.5)
	.then().at(1400).type('scale').set(1)
	.then().at(1750).type('scale').set(0.3);

const layers = [
	['.name-shadow2', 200],
	['.name-shadow1', 100],
	['.name-main', 0],
];

layers.forEach(([selector, offset]) => {
	const layer = document.querySelector(selector);
	const n1 = layer.querySelector('.name1');
	const n2 = layer.querySelector('.name2');
	const n3 = layer.querySelector('.name3');
	const n4 = layer.querySelector('.name4');
	const n5 = layer.querySelector('.name5');
	const n6 = layer.querySelector('.name6');
	const n7 = layer.querySelector('.name7');
	const n8 = layer.querySelector('.name8');
	const n9 = layer.querySelector('.name9');
	const n10 = layer.querySelector('.name10');

	[n1, n2, n3, n4, n5, n6, n7, n8, n9, n10].forEach(el => {
		timeline.anim(el).at(1).hide();
	});

	// L
	timeline.anim(n1).at(1900 + offset).place({x: 1000, y: 0}).show().type('scaleX').set(8)
		.then().for(1000).type('translateX').spline(customEaseFast).to(0)
		.for(1000).type('scaleX').spline(customEaseFast).to(1);

	timeline.anim(n2).at(1365 + offset).place({x: 0, y: -150}).show()
		.then().for(500).type('translateY').spline(customEase).to(0);

	// E
	timeline.anim(n3).at(1525 + offset).place({x: 0, y: 150}).show()
		.then().for(500).type('translateY').spline(customEase).to(0);

	timeline.anim(n4).at(1350 + offset).place({x: 200, y: 0}).show()
		.then().for(500).type('translateX').spline(customEase).to(0);

	timeline.anim(n5).at(1600 + offset).place({x: -200, y: 0}).show()
		.then().for(500).type('translateX').spline(customEase).to(0);

	timeline.anim(n6).at(1450 + offset).place({x: 200, y: 0}).show()
		.then().for(500).type('translateX').spline(customEase).to(0);

	// O
	timeline.anim(n7).at(1205 + offset).place({x: 0, y: -150}).show()
		.then().for(500).type('translateY').spline(customEase).to(0);

	// N
	timeline.anim(n8).at(1620 + offset).place({x: 0, y: -150}).show()
		.then().for(800).type('translateY').spline(customEase).to(0);

	timeline.anim(n9).at(1720 + offset).place({x: -126, y: -155}).type('rotate').set(-39).show()
		.then().for(500).type('translateX').spline(customEase).to(0)
		.type('translateY').spline(customEase).to(0);

	timeline.anim(n10).at(1310 + offset).place({x: 0, y: 150}).show()
		.then().for(500).type('translateY').spline(customEase).to(0);
});

// mask
const mask1 = document.querySelector('#mask1');
const mask2 = document.querySelector('#mask2');

timeline.anim(mask1).at(1).hide();
timeline.anim(mask2).at(1).hide();

[mask1, mask2].forEach(mask => {
	timeline.anim(mask).at(1).type('rotate').set(-39);
});

timeline.anim(mask1).at(1745).show().place({x: 898, y: -18});
timeline.anim(mask2).at(1745).show().place({x: 1060, y: 329});


// MAIN ANIM DONE NOW AT 2000 ---------------------------------------------------------------------

timeline.anim(nameContainer).at(1750).then().for(1250).type('translateX').spline([{ x: 1, y: 0 }, { x: 0, y: 1 }]).to(-1200).then().hide();

const blackOverlay = document.querySelector('#black-overlay');
timeline.anim(blackOverlay).at(1).hide().place({x: window.innerWidth, y: 0});
timeline.anim(blackOverlay).at(1750).show();
timeline.anim(blackOverlay).at(1750).then().for(1250).type('translateX').spline([{ x: 1, y: 0 }, { x: 0, y: 1 }]).to(-window.innerWidth);

const websiteCover = document.querySelector('#website-cover');
timeline.anim(websiteCover).at(1).show();
timeline.anim(websiteCover).at(1750 + 1250/2).hide();
timeline.hide(1750 + 1250/2);

// PLUGINS LINK ---------------------------------------------
const pluginsHoverEase = [{ x: 0.16, y: 1 }, { x: 0.3, y: 1 }];

const pluginsLink = document.querySelector('.plugins-link');
timeline.anim(pluginsLink).at(1).hide();
timeline.anim(pluginsLink).at(2800).place({x: -180, y: 0}).show()
	.then().for(600).type('translateX').spline(pluginsHoverEase).to(0);

const pluginIntroRects = [
	['.plugins-intro-white', 0],
	['.plugins-intro-shadow1', 70],
	['.plugins-intro-shadow2', 140],
];

pluginIntroRects.forEach(([selector, offset]) => {
	const el = document.querySelector(selector);
	timeline.anim(el).at(1).hide();
	timeline.anim(el).at(2800).type('clipRight').set(100).type('clipLeft').set(0).show()
		.then().for(120).type('clipRight').spline(pluginsHoverEase).to(0);
	timeline.anim(el).at(2910 + offset).for(600).type('clipLeft').spline(pluginsHoverEase).to(100)
		.then().hide();
});

const skipIntro = sessionStorage.getItem('comingFromProjects') === 'true';
sessionStorage.removeItem('comingFromProjects');
if (skipIntro) {
	const canvas = document.querySelector('timeline-canvas');
	if (canvas) canvas.style.display = 'none';
	const blackOverlay = document.querySelector('#black-overlay');
	if (blackOverlay) blackOverlay.style.display = 'none';
	const websiteCover = document.querySelector('#website-cover');
	if (websiteCover) websiteCover.style.display = 'none';
} else {
	const controller = timeline.play();
}

// Helper to load a single video and return a promise when it has loaded the first frame
function loadVideo(video) {
	return new Promise((resolve) => {
		const source = video.querySelector('source');
		if (!source || !source.dataset.src) {
			resolve();
			return;
		}

		// Set actual video source to start fetching
		source.src = source.dataset.src;
		video.load();

		let resolved = false;
		const onVideoLoad = () => {
			if (resolved) return;
			resolved = true;

			// Fade in video and resolve skeleton loader
			video.classList.add('loaded');
			const wrapper = video.closest('.video-wrapper');
			if (wrapper) {
				wrapper.classList.remove('skeleton-loading');
			}
			resolve();
		};

		// Listen to HTML5 video load events to proceed to next video
		video.addEventListener('loadeddata', onVideoLoad);
		video.addEventListener('playing', onVideoLoad);
		video.addEventListener('canplay', onVideoLoad);

		// Trigger autoplay play
		video.play().catch(err => {
			console.warn('Playback request was interrupted or failed:', err);
		});

		// 2.5s fallback timeout to prevent slow network from freezing the queue
		setTimeout(onVideoLoad, 2500);
	});
}

// Sequentially load all portfolio videos starting from the top of the viewport
async function loadVideosSequentially() {
	const videos = Array.from(document.querySelectorAll('.portfolio-video'));
	
	// Sort videos dynamically by their vertical position in the viewport
	videos.sort((a, b) => {
		const rectA = a.getBoundingClientRect();
		const rectB = b.getBoundingClientRect();
		return rectA.top - rectB.top;
	});

	// Load one video after another
	for (const video of videos) {
		await loadVideo(video);
	}
}

// Start loading videos in the background the moment the animation starts playing on screen
Promise.all([
	document.fonts.ready,
	customElements.whenDefined('timeline-canvas')
]).then(() => {
	requestAnimationFrame(() => {
		requestAnimationFrame(() => {
			loadVideosSequentially();
		});
	});
});

// Minimal cursor-following label for desktop hover
function initCursorLabel() {
	if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

	const grid = document.querySelector('.portfolio-grid');
	const cursorLabel = document.querySelector('#cursor-label');
	const labelText = cursorLabel?.querySelector('.cursor-label-text');
	if (!grid || !cursorLabel || !labelText) return;

	const OFFSET_X = 14;
	const OFFSET_Y = 18;
	const EDGE_PADDING = 12;

	let targetX = 0;
	let targetY = 0;
	let currentX = 0;
	let currentY = 0;
	let isVisible = false;
	let rafId = null;
	let lastTime = 0;

	function clampPosition(clientX, clientY) {
		const width = cursorLabel.offsetWidth;
		const height = cursorLabel.offsetHeight;
		return {
			x: Math.max(EDGE_PADDING, Math.min(clientX + OFFSET_X, window.innerWidth - width - EDGE_PADDING)),
			y: Math.max(EDGE_PADDING, Math.min(clientY + OFFSET_Y, window.innerHeight - height - EDGE_PADDING)),
		};
	}

	function tick(now) {
		const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
		lastTime = now;

		const factor = 1 - Math.exp(-18 * dt);
		currentX += (targetX - currentX) * factor;
		currentY += (targetY - currentY) * factor;

		cursorLabel.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

		const settled = Math.abs(targetX - currentX) < 0.1 && Math.abs(targetY - currentY) < 0.1;
		if (!isVisible && settled) {
			rafId = null;
			lastTime = 0;
			return;
		}

		rafId = requestAnimationFrame(tick);
	}

	function startLoop() {
		if (rafId !== null) return;
		lastTime = 0;
		rafId = requestAnimationFrame(tick);
	}

	function show(card, clientX, clientY) {
		labelText.textContent = card.dataset.title;
		const pos = clampPosition(clientX, clientY);
		targetX = pos.x;
		targetY = pos.y;

		if (!isVisible) {
			currentX = pos.x;
			currentY = pos.y;
			cursorLabel.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
			isVisible = true;
			labelText.classList.remove('opacity-0');
			labelText.classList.add('opacity-100');
		}

		startLoop();
	}

	function hide() {
		if (!isVisible) return;
		isVisible = false;
		labelText.classList.remove('opacity-100');
		labelText.classList.add('opacity-0');
	}

	grid.addEventListener('pointerover', (e) => {
		const card = e.target.closest('.video-wrapper[data-title]');
		if (card) {
			show(card, e.clientX, e.clientY);
		} else {
			hide();
		}
	});

	grid.addEventListener('pointermove', (e) => {
		const card = e.target.closest('.video-wrapper[data-title]');
		if (!card) {
			hide();
			return;
		}
		if (!isVisible) {
			show(card, e.clientX, e.clientY);
			return;
		}
		const pos = clampPosition(e.clientX, e.clientY);
		targetX = pos.x;
		targetY = pos.y;
	});

	grid.addEventListener('pointerleave', hide);
	window.addEventListener('blur', hide);
}

initCursorLabel();

