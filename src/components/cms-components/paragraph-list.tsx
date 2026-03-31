import React from 'react';
import {
	EditorParagraph as EditorParagraphModel,
	TwoColumnTextAndImageParagraph as TwoColumnTextAndImageParagraphModel,
} from '../../model/paragraph';
import styles from './paragraph-list.module.scss';
import { ParagraphListBuilder } from '../../services/paragraph-list-builder';
import TwoColumnTextAndImageParagraph from './two-column-text-and-image-paragraph';
import { TwoColumnTextAndImageParagraphBuilder } from '../../services/two-column-text-and-image-paragraph-builder';
import { EditorParagraphBuilder } from '../../services/editor-paragraph-builder';
import EditorParagraph from './editor-paragraph';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const ParagraphList = ({ cmsContent }) => {
	const { type, id } = Array.isArray(cmsContent.data)
		? cmsContent.data[0]
		: cmsContent.data;
	const contentList = new ParagraphListBuilder(type, id);
	contentList.build(cmsContent);

	return (
		<>
			{contentList.paragraphList.map((paragraph) => {
				let props;
				switch (paragraph.type) {
					case 'paragraph--two_columns_image_and_text':
						props = paragraph as TwoColumnTextAndImageParagraphModel;
						let twoColumn = new TwoColumnTextAndImageParagraphBuilder(
							props.type,
							props.id
						);
						twoColumn.build(cmsContent);
						return (
							<TwoColumnTextAndImageParagraph
								key={twoColumn.id}
								type={twoColumn.type}
								id={twoColumn.id}
								text={twoColumn.text}
								image={twoColumn.image}
							></TwoColumnTextAndImageParagraph>
						);
					case 'paragraph--editor':
						props = paragraph as EditorParagraphModel;
						let editor = new EditorParagraphBuilder(
							props.type,
							props.id
						);
						editor.build(cmsContent);
						return (
							<EditorParagraph
								key={editor.id}
								type={editor.type}
								id={editor.id}
								text={editor.text}
							></EditorParagraph>
						);
					default:
						props = paragraph;
						return (
							<p
								key={`${props.id + props.type}`}
								className={Style('unKnownParagraph')}
							>{`Paragraph content can't be display`}</p>
						);
				}
			})}
		</>
	);
};

export default ParagraphList;
