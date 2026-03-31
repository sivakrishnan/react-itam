import { Paragraph as ParagraphModel } from '../model/paragraph';

export abstract class Paragraph implements ParagraphModel {
	type: string;
	id: string;

	constructor(type: string, id: string) {
		this.type = type;
		this.id = id;
	}
}
