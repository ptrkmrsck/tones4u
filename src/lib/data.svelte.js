const NUM_FREQS = 4;
const RNDM_MIN = 39;
const RNDM_MAX = 99;
export const MIN_FREQ = 0.01;
export const MAX_FREQ = 10000;

const DEFAULT_FREQS = [220, 330, 440, 550];

export const rndmmtof = () => {
	return Number(
		(Math.pow(2, (Math.random() * (RNDM_MAX - RNDM_MIN) + RNDM_MIN - 69) / 12) * 440).toFixed(2)
	);
};

export const parseFrequency = (value) => {
	const num = Number(value);
	if (!Number.isFinite(num) || num < MIN_FREQ || num > MAX_FREQ) {
		return null;
	}
	return Number(num.toFixed(2));
};

export const parseToneQuery = (url) => {
	const parsed = [];
	for (const [k, v] of url.searchParams.entries()) {
		if (!/^\d+$/.test(k)) continue;
		const index = Number(k) - 1;
		if (index < 0 || index >= NUM_FREQS) continue;
		const freq = parseFrequency(v);
		if (freq !== null) {
			parsed.push([index, freq]);
		}
	}
	return parsed;
};

export const hasActiveToneParams = (url) => parseToneQuery(url).length > 0;

export const tones = $state(
	Array.from({ length: NUM_FREQS }, (_, i) => ({
		id: i + 1,
		freq: DEFAULT_FREQS[i],
		osc: 'sine',
		status: false,
		volume: -10,
		rampTime: 2,
		locked: false
	}))
);
