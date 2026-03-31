import { TwoColumnTextAndImageParagraph as TwoColumnTextAndImageParagraphModel } from '../../model/paragraph';
import config from '../../config';
import urlJoin from 'url-join';
import parse from 'html-react-parser';
import styles from './two-column-text-and-image-paragraph.module.scss';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const TwoColumnTextAndImageParagraph = ({
	text,
	image,
}: TwoColumnTextAndImageParagraphModel) => {
	const uri = urlJoin(config.baseUrl, image.uri);
	return (
		<div className={Style('twoColumn')}>
			<div className={Style('text')}>{parse(`${text}`)}</div>
			<div className={Style('picture')}>
				<img src={uri} alt={image.alt} title={image.title}></img>
			</div>
		</div>
	);
};

export default TwoColumnTextAndImageParagraph;
