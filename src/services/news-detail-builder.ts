import { NewsDetails } from '../model/news';
import { Paragraph } from '../model/paragraph';
import {
	parsePageTitle,
	parsePageMeta,
	parsePageBanner,
	parsePageExcerpt,
	parsePageThumbnail,
} from './parseHelper';

export class NewsDetailsBuilder implements NewsDetails {
	constructor(id: string) {
		this.id = id;
		this.banner = {
			url: undefined,
			alt: undefined,
			title: undefined,
		};
		this.thumbnail = {
			url: undefined,
			alt: undefined,
			title: undefined,
		};
		this.excerpt = undefined;
		this.meta = {
			title: undefined,
			description: undefined,
		};
		this.cmsResponse = undefined;
		this.paragraphs = [];
		this.publicationDate = undefined;
		this.title = undefined;
	}

	//#region Properties
	type: 'node--article';
	id: string;
	banner?: { url: string; alt: string; title: string };
	thumbnail?: { url: string; alt: string; title: string };
	cmsResponse: any;
	excerpt: HTMLElement;
	meta: { title: string; description: string };
	paragraphs: Paragraph[];
	publicationDate: string;
	title: string;
	//#endregion

	//#region Parsers
	parsePublicationDate(cmsContent: any): string {
		let result = undefined;
		try {
			if (cmsContent.data.attributes.title) {
				result =
					cmsContent.data.attributes?.changed ??
					cmsContent.data.attributes?.created;
			}
			return result;
		} catch (error) {
			console.error(error);
			throw error;
		}
	}
	//#endregion

	//#region Setters
	setBanner({ url, alt, title }) {
		this.banner.url = url;
		this.banner.alt = alt;
		this.banner.title = title;
	}

	setThumbnail({ url, alt, title }) {
		this.thumbnail.url = url;
		this.thumbnail.alt = alt;
		this.thumbnail.title = title;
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

	setPublicationDate(publicationDate: string) {
		this.publicationDate = publicationDate;
	}

	setCmsResponse(cmsResponse) {
		this.cmsResponse = cmsResponse;
	}
	//#endregion

	toJSON() {
		return {
			id: this.id,
			banner: this.banner,
			thumbnail: this.thumbnail,
			excerpt: this.excerpt,
			meta: this.meta,
			cmsResponse: this.cmsResponse,
			paragraphs: this.paragraphs,
			publicationDate: this.publicationDate,
			title: this.title,
		};
	}

	//#region Builders
	/**
	 * Build content from CMS
	 * @param cmsContent: JSON to parse
	 */
	build(cmsContent) {
		let parseResult = {
			banner: undefined,
			excerpt: undefined,
			meta: undefined,
			publicationDate: undefined,
			thumbnail: undefined,
			title: undefined,
		};
		parseResult.banner = parsePageBanner(cmsContent);
		parseResult.excerpt = parsePageExcerpt(cmsContent);
		parseResult.meta = parsePageMeta(cmsContent);
		parseResult.publicationDate = this.parsePublicationDate(cmsContent);
		parseResult.thumbnail = parsePageThumbnail(cmsContent);
		parseResult.title = parsePageTitle(cmsContent);

		this.setCmsResponse(cmsContent);
		this.buildStatic(parseResult);
	}

	/**
	 * Build static content
	 * @param param0: Object use to set static content
	 */
	buildStatic({ banner, excerpt, meta, publicationDate, thumbnail, title }) {
		this.setBanner(banner);
		this.setExcerpt(excerpt);
		this.setMeta(meta);
		this.setPublicationDate(publicationDate);
		this.setThumbnail(thumbnail);
		this.setTitle(title);
	}
	//#endregion
}
