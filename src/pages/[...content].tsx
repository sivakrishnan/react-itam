import React from 'react';
import { GetServerSideProps, NextPage } from 'next/types';
import { fetchPageContent } from '../api/content';
import { ServerSideContentPage } from '../model/page-content';
import styles from './[content].module.scss';
import ParagraphList from '../components/cms-components/paragraph-list';
import { WithBasicContent } from '../components/withBasicContent';
import { PageContentBuilder } from '../services/page-content-builder';
import classNames from 'classnames/bind';
classNames.bind(styles);

export const getServerSideProps: GetServerSideProps = async ({
	params,
	locale,
}) => {
	try {
		const pagePath = params.content;
		const response = await fetchPageContent({ locale, pagePath });
		const pageContent = new PageContentBuilder(response.data.id);
		pageContent.build(response);

		return {
			props: {
				page: pageContent.toJSON(),
				cmsResponse: response,
				error: null,
			},
		};
	} catch (error) {
		console.error(error);
		return {
			notFound: true,
		};
	}
};

const ContentPage: NextPage<ServerSideContentPage> = ({
	page,
	cmsResponse,
}) => {
	return (
		<>
			<WithBasicContent
				page={page}
				hasBanner={true}
				hasTitle={true}
				hasExcerpt={true}
			>
				<ParagraphList cmsContent={cmsResponse}></ParagraphList>
			</WithBasicContent>
		</>
	);
};

export default ContentPage;
