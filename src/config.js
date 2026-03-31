/* eslint-disable no-process-env, no-undef */
module.exports = {
	baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
	headerAccept: process.env.NEXT_PUBLIC_HEADER_ACCEPT,
	headerContentTypes: process.env.NEXT_PUBLIC_HEADER_CONTENT_TYPES,
	isI18nFeatureEnabled: process.env.NEXT_PUBLIC_I18N_FEATURE === 'true',
	CMACGMCorporateUrl: 'https://www.cmacgm-group.com/en/',
	LinkedInContainerships: 'https://www.linkedin.com/company/containerships/',
	FacebookContainerships: undefined,
	TwitterContainerships: undefined,
	InstagramContainerships: undefined,
};
