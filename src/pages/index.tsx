import React from 'react';
import Head from 'next/head';
import Layout from '../components/layout/layout';
import { GetServerSideProps, NextPage } from 'next/types';
import { fetchHomeContent } from '../api/home';
import { useTranslation } from 'react-i18next';
import { HomeContent } from '../model/home';
import ParagraphList from '../components/cms-components/paragraph-list';

export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
	try {
		const response = await fetchHomeContent({ locale });
		return {
			props: {
				title: response.data[0].attributes.title,
				cmsResponse: response,
			},
		};
	} catch (error) {
		console.error(error);
		return {
			notFound: true,
		};
	}
};

const HomePage: NextPage<HomeContent> = ({ cmsResponse, title, body }) => {
	const { t } = useTranslation();
	return (
		<>
			<Head>
				<title>{t('common:ApplicationTitle')}</title>
				<meta
					name="description"
					content={t('common:ApplicationDescription')}
				/>
			</Head>
			<Layout>
				<div className="main-wrapper">
					<h1>{title}</h1>
					<ParagraphList cmsContent={cmsResponse}></ParagraphList>
				</div>
			</Layout>
		</>
	);
};

export default HomePage;
