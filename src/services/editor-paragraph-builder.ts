import { EditorParagraph } from '../model/paragraph';
import { Paragraph } from './paragraph';
import { parseText } from './parseHelper';
export class EditorParagraphBuilder
	extends Paragraph
	implements EditorParagraph {
	constructor(type: string, id: string) {
		super(type, id);
		this.text = undefined;
	}
	text: string;
	image: { alt: string; title: string; uri: string };

	setText({ text }: { text: string }): void {
		this.text = text;
	}

	build(cmsContent) {
		const parsedTextResult = parseText(cmsContent, this.type, this.id);
		this.setText(parsedTextResult);
	}

	buildStatic({ text }) {
		this.setText(text);
	}
}
