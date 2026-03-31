export const imageContentType = 'file--file';

export const parseText = (cmsContent, paragraphType, paragraphId) => {
	let result = {
		text: '',
	};
	try {
		if (
			cmsContent.included.some(
				(t) => t.type == paragraphType && t.id == paragraphId
			)
		) {
			const cmsTextElement = cmsContent.included.find(
				(t) => t.type === paragraphType && t.id === paragraphId
			);
			const {
				attributes: {
					field_editor: { processed: text },
				},
			} = cmsTextElement;
			result.text = text;
		}
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parseImage = (cmsContent, paragraphType, paragraphId) => {
	let result = {
		uri: '',
		relatedId: '',
		alt: '',
		title: '',
	};
	try {
		const imageLambdaTarget: any = (t) =>
			t.type === paragraphType &&
			t.id === paragraphId &&
			t.relationships?.field_image.data.type === imageContentType;
		if (cmsContent.included.some(imageLambdaTarget)) {
			const parseImageMeta = cmsContent.included.find(imageLambdaTarget);

			const {
				relationships: {
					field_image: {
						data: {
							id,
							meta: { alt, title },
						},
					},
				},
			} = parseImageMeta;
			result.alt = alt;
			result.title = title;
			result.relatedId = id;
		}

		if (
			result.relatedId &&
			cmsContent.included.some(
				(t) => t.type === imageContentType && t.id === result.relatedId
			)
		) {
			const {
				attributes: {
					uri: { url },
				},
			} = cmsContent.included.find(
				(t) => t.type === imageContentType && t.id === result.relatedId
			);

			result.uri = url;
		}
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parsePageBanner = (cmsContent) => {
	let result = {
		url: undefined,
		relatedId: undefined,
		alt: undefined,
		title: undefined,
	};

	try {
		if (cmsContent.data.relationships?.field_image_banner) {
			result.relatedId =
				cmsContent.data.relationships?.field_image_banner.data.id;
			result.alt =
				cmsContent.data.relationships?.field_image_banner.data.meta.alt;
			result.title =
				cmsContent.data.relationships?.field_image_banner.data.meta.title;
		}

		setImage(result, cmsContent);
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parsePageThumbnail = (cmsContent) => {
	let result = {
		url: undefined,
		relatedId: undefined,
		alt: undefined,
		title: undefined,
	};

	try {
		if (cmsContent.data.relationships?.field_image_thumbnail) {
			result.relatedId =
				cmsContent.data.relationships?.field_image_thumbnail.data.id;
			result.alt =
				cmsContent.data.relationships?.field_image_thumbnail.data.meta.alt;
			result.title =
				cmsContent.data.relationships?.field_image_thumbnail.data.meta.title;
		}

		setImage(result, cmsContent);
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parsePageTitle = (cmsContent) => {
	let result = undefined;
	try {
		if (cmsContent.data.attributes.title) {
			result = cmsContent.data.attributes.title;
		}
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parsePageExcerpt = (cmsContent) => {
	let result = undefined;
	try {
		if (cmsContent.data.attributes?.field_summary) {
			result = cmsContent.data.attributes.field_summary;
		}
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const parsePageMeta = (cmsContent) => {
	let result = {
		title: undefined,
		description: undefined,
	};

	try {
		const title = cmsContent.data.attributes.metatag_normalized.find(
			(meta) => meta.tag === 'meta' && meta.attributes.name === 'title'
		);

		const description = cmsContent.data.attributes.metatag_normalized.find(
			(meta) =>
				meta.tag === 'meta' && meta.attributes.name === 'description'
		);
		if (title) {
			result.title = title.attributes.content;
		}
		if (description) {
			result.description = title.attributes.content;
		}
		return result;
	} catch (error) {
		console.error(error);
		throw error;
	}
};
function setImage(
	result: { url: string; relatedId: string; alt: string; title: string },
	cmsContent: any
) {
	if (
		result.relatedId &&
		cmsContent.included.some(
			(t) => t.type === imageContentType && t.id === result.relatedId
		)
	) {
		const {
			attributes: {
				uri: { url },
			},
		} = cmsContent.included.find(
			(t) => t.type === imageContentType && t.id === result.relatedId
		);

		result.url = url;
	}
}
