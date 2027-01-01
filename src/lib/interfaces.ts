import type { AssetPath } from '$app/types';

export interface Project {
	name: string;
	desc: string;
	techStack: string[];
	url: string;
	logo?: AssetPath;
	/** Monochrome black logo: inverted in dark mode so it stays visible. */
	logoMono?: boolean;
}

export interface SocialNetwork {
	name: string;
	url: string;
}

export interface Skill {
	name: string;
	url: string;
}

export interface Version {
	id: string;
	name?: string;
	from: string;
	to?: string;
	tag: string;
	url?: string;
}

export type RainbowColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'violet';

export interface Section {
	id: string;
	path: string;
	color: RainbowColor;
}
