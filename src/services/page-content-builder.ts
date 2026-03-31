import { ContentPage } from '../model/page-content';
import { Paragraph } from '../model/paragraph';
import {
	parsePageTitle,
	parsePageMeta,
	parsePageBanner,
	parsePageExcerpt,
} from './parseHelper';

export class PageContentBuilder implements ContentPage {
	constructor(id: string) {
		this.id = id;
		this.banner = {
			url: undefined,
			alt: undefined,
		};
		this.excerpt = undefined;
		this.meta = {
			title: undefined,
			description: undefined,
		};
		this.cmsResponse = undefined;
		this.paragraphs = [];
		this.title = undefined;
	}

	//#region Properties
	type: 'node--page';
	id: string;
	banner?: { url: string; alt: string };
	excerpt: HTMLElement;
	meta: { title: string; description: string };
	cmsResponse: any;
	paragraphs: Paragraph[];
	title: string;
	//#endregion

	//#region Setters
	setBanner({ url, alt }) {
		this.banner.url = url;
		this.banner.alt = alt;
	}

	setTitle(title) {
		this.title = title;
	}

	setExcerpt(excerpt) {
		this.excerpt = excerpt;
	}

	setMeta({ title, description }) {
		this.meta.title = title;
		this.meta.description = description;
	}

	setCmsResponse(cmsResponse) {
		this.cmsResponse = cmsResponse;
	}
	//#endregion

	toJSON() {
		return {
			id: this.id,
			banner: this.banner,
			excerpt: this.excerpt,
			meta: this.meta,
			cmsResponse: this.cmsResponse,
			paragraphs: this.paragraphs,
			title: this.title,
		};
	}

	//#region Builders
	/**
	 * Build content from CMS
	 * @param cmsContent: JSON to parse
	 */
	build(cmsContent) {
		let result = {
			title: undefined,
			meta: undefined,
			banner: undefined,
			excerpt: undefined,
		};
		result.title = parsePageTitle(cmsContent);
		result.meta = parsePageMeta(cmsContent);
		result.banner = parsePageBanner(cmsContent);
		result.excerpt = parsePageExcerpt(cmsContent);
		this.setCmsResponse(cmsContent);
		this.buildStatic(result);
	}

	/**
	 * Build static content
	 * @param param0: Object use to set static content
	 */
	buildStatic({ title, meta, banner, excerpt }) {
		this.setMeta(meta);
		this.setTitle(title);
		this.setBanner(banner);
		this.setExcerpt(excerpt);
	}
	//#endregion
}
