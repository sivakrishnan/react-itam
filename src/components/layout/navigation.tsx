import { useTranslation } from 'react-i18next';
import { ReactElement } from 'react';
import Img from 'react-optimized-image';
import Link from 'next/link';
import { Navigation as NavigationModel } from '../../model/navigation';
import styles from './navigation.module.scss';
import NavigationLink from './navigation-link';
import { NavigationBuilder } from '../../services/navigation';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const Navigation = ({
	menuOpen,
	handleMenuOpen,
}): ReactElement<NavigationModel> => {
	const navContent = new NavigationBuilder();
	navContent.build(null);
	const { t } = useTranslation();
	return (
		<div className={Style('navigation')}>
			<Link href="/">
				<a className="logo">
					<Img
						src={require('../../public/img/containerships-logo.svg')}
						type="svg"
						alt={t('common:AltContainerShipLogo')}
					></Img>
				</a>
			</Link>
			<nav>
				<ul>
					{navContent.links.map((link) => {
						return (
							<NavigationLink
								key={link.id}
								{...link}
								handleMenuOpen={handleMenuOpen}
								handleSubMenuOpen={null}
								mainMenuOpen={menuOpen}
								menuOpen={menuOpen}
							></NavigationLink>
						);
					})}
				</ul>
			</nav>
		</div>
	);
};
export default Navigation;
