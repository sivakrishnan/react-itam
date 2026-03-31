export const paragraphMap = new Map([
	['paragraph--two_columns_image_and_text', 'TwoColumnTextAndImageParagraph'],
	['paragraph--editor', 'EditorParagraph'],
]);

export interface ParagraphContent {
	cmsResponse: JSON;
	title: string;
}
export interface Paragraph {
	type: string;
	id: string;
}

export interface ParagraphList {
	paragraphList: Paragraph[];
}

export interface EditorParagraph extends Paragraph {
	type: string;
	id: string;
	text: string;
}

export interface TwoColumnTextAndImageParagraph extends Paragraph {
	type: string;
	id: string;
	text: string;
	image: {
		alt: string;
		title: string;
		uri: string;
	};
}
