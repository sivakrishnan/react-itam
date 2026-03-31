import React from 'react';
import { GetServerSideProps, NextPage } from 'next/types';
import { fetchPageContent } from '../../api/content';
import { ServerSideNewsPage } from '../../model/news';
import styles from './[news].module.scss';
import ParagraphList from '../../components/cms-components/paragraph-list';
import { WithBasicContent } from '../../components/withBasicContent';
import { NewsDetailsBuilder } from '../../services/news-detail-builder';
import classNames from 'classnames/bind';
classNames.bind(styles);

export const getServerSideProps: GetServerSideProps = async ({
	params,
	locale,
}) => {
	try {
		const pagePath = `news/${params.news}`;
		const response = await fetchPageContent({ locale, pagePath });
		const newsDetails = new NewsDetailsBuilder(response.data.id);
		newsDetails.build(response);
		return {
			props: {
				page: newsDetails.toJSON(),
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

const NewsDetailsPage: NextPage<ServerSideNewsPage> = ({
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
				publicationDate={page.publicationDate}
			>
				<ParagraphList cmsContent={cmsResponse}></ParagraphList>
			</WithBasicContent>
		</>
	);
};

export default NewsDetailsPage;
