import { ReactElement } from 'react';
import { Paragraph } from './paragraph';

export interface BasicContent {
	id: string;
	banner?: {
		url: string;
		alt?: string;
		title?: string;
	};
	thumbnail?: {
		url: string;
		alt?: string;
		title?: string;
	};
	excerpt?: HTMLElement;
	meta: {
		title: string;
		description: string;
	};
	cmsResponse: any;
	paragraphs: Paragraph[];
	publicationDate?: string;
	title: string;
}

export interface BasicContentHeader {
	page: BasicContent;
	hasBanner: boolean;
	banner?: ReactElement;
	hasTitle: boolean;
	title?: ReactElement;
	hasExcerpt: boolean;
	excerpt?: ReactElement;
	publicationDate?: string;
	children?: any;
}
