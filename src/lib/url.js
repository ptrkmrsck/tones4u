import { goto } from '$app/navigation';
import { resolve } from '$app/paths';

export const syncToneQuery = (tones) => {
	const url = new URL(window.location.href);

	for (const tone of tones) {
		const key = String(tone.id);
		if (tone.status && tone.freq) {
			url.searchParams.set(key, String(tone.freq));
		} else {
			url.searchParams.delete(key);
		}
	}

	if (url.search !== window.location.search) {
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- base path is resolved via resolve('/'), with query params appended
		goto(`${resolve('/')}${url.search}`, { shallow: true, replace: true });
	}
};
