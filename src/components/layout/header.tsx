import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './language-switcher';
import Navigation from './navigation';
import styles from './header.module.scss';
import Link from 'next/link';
import config from '../../config';
import Img from 'react-optimized-image';
import classNames from 'classnames/bind';
import { useState } from 'react';
const Style = classNames.bind(styles);
const Header = () => {
	const { t } = useTranslation();
	const [menuOpen, setMenuOpen] = useState(null);
	const [burgerOpen, setBurgerOpen] = useState(false);
	const handleMenuOpen = (id: string) => setMenuOpen(id);
	const handleMenuClose = () => {
		setMenuOpen(null);
	};
	return (
		<>
			<ul className={Style('header-wrapper-mobile')}>
				<li>
					<button
						onClick={() => {
							setBurgerOpen(true);
						}}
					>
						<span className="u-hidden">Open the menu</span>
						<span className={Style('burger-icon')}></span>
					</button>
				</li>
				<li>
					<Link href="/">
						<a className="logo">
							<Img
								src={require('../../public/img/containerships-logo.svg')}
								type="svg"
								alt="logo containersships"
							></Img>
						</a>
					</Link>
				</li>
			</ul>
			<div
				className={Style('header-wrapper', {
					'sub-lvl-open': menuOpen != null,
					isOpen: burgerOpen,
				})}
			>
				<button
					className={Style('close')}
					onClick={() => {
						setBurgerOpen(false);
					}}
				>
					<Img
						src={require('../../public/icon/close.svg')}
						type="svg"
						alt={t('common:AltCloseMenu')}
					></Img>
				</button>
				<button
					className={Style('back')}
					onClick={() => handleMenuClose()}
				>
					{t('common:BackMainMenu')}
				</button>
				<div className={Style('menu-group')}>
					<nav>
						<ul>
							<li>
								<Link href="/cma-cgm-group">
									<a>{t('common:HeaderCMACGM')}</a>
								</Link>
							</li>
							<li>
								<Link href={config.CMACGMCorporateUrl}>
									<a rel="external" target="_blank">
										{t('common:HeaderCorporateLink')}
										<Img
											src={require('../../public/icon/external.svg')}
											type="svg"
											alt={t('common:external')}
										/>
									</a>
								</Link>
							</li>
						</ul>
					</nav>
					<LanguageSwitcher></LanguageSwitcher>
				</div>
				<Navigation
					handleMenuOpen={handleMenuOpen}
					menuOpen={menuOpen}
				></Navigation>
			</div>
		</>
	);
};
export default Header;
