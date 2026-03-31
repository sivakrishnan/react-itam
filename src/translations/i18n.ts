import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import common_en from './en/common.json';
import common_fr from './fr/common.json';
import router_en from './en/router.json';
import router_fr from './fr/router.json';
import config from '../config';
import dayjs from 'dayjs';
require('dayjs/locale/en');
var localizedFormat = require('dayjs/plugin/localizedFormat');
dayjs.extend(localizedFormat);

export const supportedLanguages = new Map([
	['en', 'English'],
	['fr', 'Français'],
]);

const i18nOptions: any = {
	resources: {
		en: {
			common: common_en,
			router: router_en,
		},
		fr: {
			common: common_fr,
			router: router_fr,
		},
	},
	fallbackLng: 'en',
	keySeparator: false,
	interpolation: {
		escapeValue: false,
	},
	debug: config.env !== 'production',
};

i18n.use(initReactI18next).init(i18nOptions);

export default i18n;
