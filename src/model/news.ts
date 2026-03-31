import { NewsDetailsBuilder } from '../services/news-detail-builder';
import { Paragraph } from './paragraph';

export interface ServerSideNewsPage {
	cmsResponse: any;
	page: NewsDetailsBuilder;
	error?: Error;
}

export interface NewsDetails {
	type: 'node--article';
	id: string;
	banner?: {
		url: string;
		alt: string;
		title: string;
	};
	thumbnail?: {
		url: string;
		alt: string;
		title: string;
	};
	cmsResponse: any;
	excerpt: HTMLElement;
	meta: {
		title: string;
		description: string;
	};
	paragraphs: Paragraph[];
	publicationDate: string;
	title: string;
}
