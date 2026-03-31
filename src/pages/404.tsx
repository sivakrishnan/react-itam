import { useTranslation } from 'react-i18next';
import Head from 'next/head';
import Layout from '../components/layout/layout';

export default function Page404() {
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
				<h1>{t('common:404Error')}</h1>
			</Layout>
		</>
	);
}
