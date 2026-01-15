import type { PageLoad } from './$types';
import listsData from '$lib/lists.json';

export const prerender = true;

export const entries = () => {
	return listsData.lists.map(list => ({ id: list.id }));
};

export const load: PageLoad = () => {
	return {};
};
