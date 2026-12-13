import type { Project } from '../interfaces';

const projects: Project[] = [
	{
		name: 'Portfolio',
		desc: 'portfolio',
		logo: '/projects/portfolio.svg',
		techStack: ['Svelte', 'TypeScript'],
		url: 'https://github.com/rexwithluv/rexwithluv-dev'
	},
	{
		name: 'PtasPoly',
		desc: 'ptaspoly',
		logo: '/projects/ptaspoly.svg',
		techStack: ['Python', 'FastAPI', 'MariaDB', 'Svelte', 'TypeScript'],
		url: 'https://ptaspoly.rexwithluv.dev'
	},
	{
		name: 'ViolettaGM',
		desc: 'violettagm',
		techStack: ['NodeJS', 'Hono', 'SQLite', 'JavaScript'],
		url: 'https://violettagm.com'
	},
	{
		name: 'Puntada',
		desc: 'puntada',
		logo: '/projects/puntada.svg',
		techStack: ['Svelte', 'TypeScript'],
		url: 'https://puntada.rexwithluv.dev'
	},
	{
		name: 'Chuvasqueiro',
		desc: 'chuvasqueiro',
		logo: '/projects/chuvasqueiro.svg',
		techStack: ['Svelte', 'TypeScript'],
		url: 'https://rexwithluv.dev/chuvasqueiro'
	},
	{
		name: 'MongoVerba',
		desc: 'mongo-verba',
		techStack: ['NodeJS', 'ExpressJS', 'MongoDB', 'VueJS', 'TypeScript'],
		url: 'https://rexwithluv.dev/mongo-verba'
	},
	{
		name: 'ParkingVigo',
		desc: 'parking-vigo',
		logo: '/projects/parking-vigo.png',
		logoMono: true,
		techStack: ['Svelte', 'TypeScript', 'Tailwind CSS'],
		url: 'https://github.com/rexwithluv/parking-vigo'
	},
	{
		name: 'NAGA-FCT',
		desc: 'naga',
		techStack: ['Spring Boot', 'Vue', 'TypeScript', 'MariaDB'],
		url: 'https://github.com/rexwithluv/naga-fct'
	},
	{
		name: 'ProyectoPokémon',
		desc: 'proyecto-pokemon',
		techStack: ['HTML5', 'CSS3', 'JavaScript'],
		url: 'https://github.com/rexwithluv/ProyectoPokemon'
	}
];

export default projects;
