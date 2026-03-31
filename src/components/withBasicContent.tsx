import { ReactElement, ReactNode } from 'react';
import Head from 'next/head';
import Layout from './layout/layout';
import parse from 'html-react-parser';
import urlJoin from 'url-join';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import config from '../config';
import { BasicContent, BasicContentHeader } from '../model/basicContent';

//#region Default renderer
function DefaultBanner(bannerUrl: any, page: BasicContent): ReactNode {
	return (
		<div className="banner">
			<img src={bannerUrl} alt={page.banner.alt}></img>
		</div>
	);
}
function DefaultTitle(page: BasicContent): ReactNode {
	return <h1>{page.title}</h1>;
}
function DefaultExcerpt(page: BasicContent): ReactNode {
	return <p className="chapo">{parse(`${page.excerpt}`)}</p>;
}
function PublicationDate(
	date: string,
	locale?: string,
	format?: string
): ReactNode {
	if (!dayjs(date).isValid()) {
		return <></>;
	}
	const formater = format ?? 'LLLL';
	const formatedDate = locale
		? dayjs(date).locale(locale).format(formater)
		: dayjs(date).format(formater);
	return <p>{formatedDate}</p>;
}
//#endregion

export function WithBasicContent({
	page,
	hasBanner,
	banner,
	hasTitle,
	title,
	hasExcerpt,
	excerpt,
	publicationDate,
	children,
}: BasicContentHeader): ReactElement {
	const router = useRouter();
	const { t } = useTranslation();

	const bannerUrl = page.banner.url.startsWith('/')
		? urlJoin(config.baseUrl, page.banner.url)
		: page.banner.url;

	return (
		<>
			<Head>
				<title>{page.meta.title}</title>
				<meta name="description" content={page.meta.description} />
				<link rel="icon" type="image/x-icon" href="/favicon.ico"></link>
				<link rel="icon" type="image/png" href="/favicon.png"></link>
				<meta property="og:type" content="website"></meta>
				<meta property="og:url" content={router.pathname}></meta>
				<meta property="og:image" content={bannerUrl}></meta>
				<meta
					property="og:description"
					content={page.meta.description}
				></meta>
				<meta
					property="og:site_name"
					content={t('common:ApplicationTitle')}
				></meta>
				<meta property="og:locale" content={router.locale}></meta>
			</Head>
			<Layout>
				{hasBanner && (banner || DefaultBanner(bannerUrl, page))}
				<div className="main-wrapper">
					{hasTitle && (title || DefaultTitle(page))}
					{publicationDate && PublicationDate(publicationDate)}
					{hasExcerpt && (excerpt || DefaultExcerpt(page))}
					{children}
				</div>
			</Layout>
		</>
	);
}
