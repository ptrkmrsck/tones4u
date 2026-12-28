import { writable } from 'svelte/store';

const NUMFREQS = 4;
let rndmMin = 39;
let rndmMax = 99;

let emptyArray = new Array(NUMFREQS).fill(0);

export const rndmmtof = () => {
	return (Math.pow(2, (Math.random() * (rndmMax - rndmMin) + rndmMin - 69) / 12) * 440).toFixed(2);
};

let appState = emptyArray.map(() => {
	return {
		freq: rndmmtof(),
		osc: 'sine',
		status: false,
		volume: -10,
		rampTime: 2,
		locked: false
	};
});

export const allData = writable(appState);

export const validateURL = (url) => {
	const regex = /\d[=]/gm;
	return regex.exec(url.href);
};
