const HeadMeta = () => {
	return (
		<>
			<meta
				name="viewport"
				content="width=device-width, initial-scale=1, viewport-fit=cover"
			></meta>
			{/* Standard favicon */}
			<link rel="icon" type="image/x-icon" href="/favicon.ico"></link>
			{/* Recommended favicon format */}
			<link rel="icon" type="image/png" href="/favicon.png"></link>
			{/* TODO: Apple Touch Icon (at least 200x200px) */}
			<link rel="apple-touch-icon" href="/custom-icon.png"></link>
			{/* To run web application in full-screen */}
			<meta name="apple-mobile-web-app-capable" content="yes"></meta>
			{/* Status Bar Style (see Supported Meta Tags below for available values) */}
			{/* Has no effect unless you have the previous meta tag */}
			<meta
				name="apple-mobile-web-app-status-bar-style"
				content="black"
			></meta>

			{/* Windows Tile */}
			{/* TODO: Icons needs to be generated into 70x70 + 150x150 + 310x310 */}
			<meta name="msapplication-config" content="browserconfig.xml" />

			{/* Social meta */}
			{/* Facebook OG */}
			{/*<meta property="og:type" content="website"></meta>
				<meta property="og:url" content="https://example.com/page.html"></meta>
				<meta property="og:title" content={i18n.t('common:ApplicationTitle')}></meta>
				<meta property="og:image" content="https://example.com/image.jpg"></meta>

				<meta property="og:description" content={i18n.t('common:ApplicationDescription')}></meta>
				<meta property="og:site_name" content="Site Name"></meta>
				<meta property="og:locale" content="en_US"></meta>*/}
			{/* Next tags are optional but recommended */}
			{/*<meta property="og:image:width" content="1200"></meta>
				<meta property="og:image:height" content="630"></meta>*/}

			{/* Twitter card */}
			{/*<meta name="twitter:card" content="summary"></meta>
				<meta name="twitter:site" content="@site_account"></meta>
				<meta name="twitter:creator" content="@individual_account"></meta>
				<meta name="twitter:url" content="https://example.com/page.html"></meta>
				<meta name="twitter:title" content={i18n.t('common:ApplicationTitle')}></meta>
				<meta name="twitter:description" content={i18n.t('common:ApplicationDescription')}></meta>
				<meta name="twitter:image" content="https://example.com/image.jpg"></meta>*/}
		</>
	);
};

export default HeadMeta;
