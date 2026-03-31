import { TwoColumnTextAndImageParagraph } from '../model/paragraph';
import { Paragraph } from './paragraph';
import { parseText, parseImage } from './parseHelper';

export class TwoColumnTextAndImageParagraphBuilder
	extends Paragraph
	implements TwoColumnTextAndImageParagraph {
	constructor(type: string, id: string) {
		super(type, id);
		this.text = undefined;
		this.image = {
			alt: undefined,
			title: undefined,
			uri: undefined,
		};
	}
	text: string;
	image: { alt: string; title: string; uri: string };

	setText({ text }: { text: string }): void {
		this.text = text;
	}

	setImage({ uri, title, alt }): void {
		this.image.title = title;
		this.image.alt = alt;
		this.image.uri = uri;
	}

	build(cmsContent) {
		const parsedTextResult = parseText(cmsContent, this.type, this.id);
		const parsedImageResult = parseImage(cmsContent, this.type, this.id);
		this.setText(parsedTextResult);
		this.setImage(parsedImageResult);
	}

	buildStatic({ text, image }) {
		this.setText(text);
		this.setImage(image);
	}
}
