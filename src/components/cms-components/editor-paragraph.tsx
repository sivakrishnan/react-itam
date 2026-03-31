import { EditorParagraph as EditorParagraphModel } from '../../model/paragraph';
import parse from 'html-react-parser';
import styles from './editor-paragraph.module.scss';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const EditorParagraph = ({ text }: EditorParagraphModel) => {
	return <div className={Style('editor')}>{parse(`${text}`)}</div>;
};

export default EditorParagraph;
