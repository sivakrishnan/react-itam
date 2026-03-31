import React from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../../translations/i18n';
import { useRouter } from 'next/router';
import config from '../../config';
import styles from './language-switcher.module.scss';
import dayjs from 'dayjs';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const getInitialLocale = (defaultValue, key) => {
	const { i18n } = useTranslation();
	const router = useRouter();
	const [value, setValue] = React.useState(defaultValue);

	React.useEffect(() => {
		i18n.changeLanguage(router.locale);
		require(`dayjs/locale/${router.locale}`);
		dayjs.locale(router.locale);
		setValue(router.locale);
	}, [key]);

	React.useEffect(() => {
		i18n.changeLanguage(`${value}`);
	}, [key, value]);

	return [value, setValue];
};

/**
 * Component is disable for MVP version,
 * but i18n as to be setup from start for future versions.
 * Feature can be flipped by config
 */
const LanguageSwitcher = () => {
	const [localeValue, setValue] = getInitialLocale('en', 'locale');
	const router = useRouter();

	if (config.isI18nFeatureEnabled) {
		return (
			<select
				className={Style('language-selector')}
				value={localeValue}
				onChange={(e) => {
					setValue(e.target.value);
					router.push(router.pathname, router.basePath, {
						locale: e.target.value,
					});
				}}
			>
				{Array.from(supportedLanguages, ([key, value]) => {
					return (
						<option key={key} value={key}>
							{value}
						</option>
					);
				})}
			</select>
		);
	} else {
		return <></>;
	}
};

export default LanguageSwitcher;
