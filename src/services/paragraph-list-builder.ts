import {
	Paragraph as ParagraphModel,
	ParagraphList,
	paragraphMap,
} from '../model/paragraph';
import { Paragraph } from './paragraph';

export class ParagraphListBuilder extends Paragraph implements ParagraphList {
	paragraphList: Paragraph[];

	constructor(type: string, id: string) {
		super(type, id);
		this.paragraphList = [];
	}

	private parseCmsContent(cmsContent): ParagraphModel[] {
		const result = [] as ParagraphModel[];
		try {
			if (cmsContent?.included.some((t) => !!t?.type && !!t?.id)) {
				cmsContent.included.forEach((t) => {
					if (paragraphMap.has(t.type)) {
						result.push({ type: t.type, id: t.id });
					}
				});
			}
			return result;
		} catch (error) {
			console.log(error);
			throw error;
		}
	}

	public setParagraphList({ list }: { list: ParagraphModel[] }): void {
		this.paragraphList = list;
	}

	public build(cmsContent: Response) {
		const parsedParagraphList = this.parseCmsContent(cmsContent);
		this.setParagraphList({ list: parsedParagraphList });
	}
}
