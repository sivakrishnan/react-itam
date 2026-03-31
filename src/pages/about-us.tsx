import React from 'react';
import Head from 'next/head';
import Layout from '../components/layout/layout';
import { GetStaticProps, NextPage } from 'next/types';
import parse from 'html-react-parser';
import { AboutUsContent } from '../model/aboutus';
import styles from './[about-us].module.scss';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);
import { useTranslation } from 'react-i18next';

export const getStaticProps: GetStaticProps = async ({ locale }) => {
	return {
		props: {
			title: 'About Us',
			body: '<p>About us text</p>',
		},
	};
};

const AboutUsPage: NextPage<AboutUsContent> = ({ title, body }) => {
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
				{/* <div className={Style('page-aboutus')}>
				<h1>{title}</h1>
				<>{parse(`${body}`)}</>
			</div> */}
				<div className="main-wrapper">
					<h1>H1 - Lorem ipsum dolor sit amet.</h1>
					<h2>H2 - Lorem ipsum dolor sit amet.</h2>
					<h3>H3 - Lorem ipsum dolor sit amet.</h3>
					<h4>H4 - Lorem ipsum dolor sit amet.</h4>
					<h5>H5 - Lorem ipsum dolor sit amet.</h5>
					<p className="chapo">
						It is a long established fact that a reader will be
						distracted by the readable content of a page when
						looking at its layout. The point of using Lorem Ipsum is
						that it has a more-or-less normal distribution of
						letters, as opposed to using 'Content here, content
						here', making it look like readable English.
					</p>

					<p>
						Lorem Ipsum is simply dummy text of{' '}
						<a href="#">the printing</a> and typesetting industry.
						Lorem Ipsum has been the industry's standard dummy text
						ever since the 1500s, when an unknown printer took a
						galley of type and scrambled it to make a type specimen
						book. It has survived not only five centuries, but also
						the leap into electronic typesetting, remaining
						essentially unchanged.
					</p>

					<ol>
						<li>
							Lorem ipsum dolor sit amet, consectetur adipiscing
							elit.
						</li>
						<li>
							Sed quis neque sit amet arcu hendrerit dapibus sit
							amet vel orci.
						</li>
						<li>
							Proin posuere justo id magna consectetur
							scelerisque.
						</li>
						<li>
							Vivamus at tortor eget ex pellentesque hendrerit.
						</li>
						<li>
							Sed sed tellus tincidunt, suscipit arcu vitae,
							cursus neque.
						</li>
						<li>Duis et velit ac velit interdum elementum.</li>
					</ol>

					<ul>
						<li>
							Integer finibus quam posuere odio efficitur, quis
							vehicula ante tincidunt.
						</li>
						<li>
							Fusce sit amet felis vitae est posuere finibus et ut
							orci.
						</li>
						<li>
							Nunc rutrum risus et lectus sagittis, non congue
							nulla luctus.
						</li>
						<li>
							Aenean ac velit ut felis porta sodales a at lorem.
						</li>
					</ul>

					<button className="primary">
						<span>Primary button</span>
					</button>

					<button className="secondary">
						<span>Secondary button</span>
					</button>
				</div>
			</Layout>
		</>
	);
};

export default AboutUsPage;
