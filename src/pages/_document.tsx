import React from 'react';
import Document, { Html, Head, Main, NextScript } from 'next/document';
import { useTranslation } from 'react-i18next';

function AppDocument() {
	const { i18n } = useTranslation();

	React.useEffect(() => {
		// Remove the server-side injected CSS.
		i18n.on('languageChanged', function (lng) {
			try {
				globalThis.document.dir = i18n.dir(lng);
				globalThis.document.documentElement.lang = lng;
			} catch (error) {
				console.error(error);
				throw error;
			}
		});
	}, [i18n, i18n.language]);

	return (
		<Html lang={i18n.language} dir={i18n.dir()}>
			<Head />
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
AppDocument.getInitialProps = Document.getInitialProps;
AppDocument.renderDocument = Document.renderDocument;
export default AppDocument;
