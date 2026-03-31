import { Paragraph } from './paragraph';
import { BasicContent } from './basicContent';

export interface ServerSideContentPage {
	cmsResponse: any;
	page: BasicContent;
	error?: Error;
}

export interface ContentPage {
	type: 'node--page';
	id: string;
	banner?: {
		url: string;
		alt: string;
	};
	cmsResponse: any;
	excerpt: HTMLElement;
	meta: {
		title: string;
		description: string;
	};
	paragraphs: Paragraph[];
	title: string;
}
