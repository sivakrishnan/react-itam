import Img from 'react-optimized-image';
import { useTranslation } from 'react-i18next';
import styles from './footer.module.scss';
import Link from 'next/link';
import { v4 as uuid } from 'uuid';
import config from '../../config';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const Footer = () => {
	const { t } = useTranslation();
	const links = [
		{
			id: uuid(),
			translationCode: 'router:Imprint',
			url: '/imprint',
		},
		{
			id: uuid(),
			translationCode: 'router:DataPrivacyPolicy',
			url: '/privacy-policy',
		},
		{
			id: uuid(),
			translationCode: 'router:LegalTerms',
			url: '/legal-terms',
		},
		{
			id: uuid(),
			translationCode: 'router:ContactUs',
			url: '/contact-us',
		},
		{
			id: uuid(),
			translationCode: 'router:SiteMap',
			url: '/site-map',
		},
	];
	return (
		<div className={Style('footer-wrapper')}>
			<Img
				className={Style('logo')}
				src={require('../../public/img/logo_cmacgm_white.svg')}
				type="svg"
				alt={t('common:AltCMACGMLogo')}
			></Img>
			<ul className={Style('menu-infos')}>
				{links.map((link) => (
					<li key={link.id}>
						<Link href={link.url}>
							<a target="_blank">{t(link.translationCode)}</a>
						</Link>
					</li>
				))}
			</ul>
			<div>
				<ul className={Style('menu-social')}>
					{config.TwitterContainerships && (
						<li>
							<a
								href={config.TwitterContainerships}
								rel="external"
								target="_blank"
							>
								<figure>
									<Img
										src={require('../../public/icon/twitter-white.svg')}
										type="svg"
										alt={t('common:FollowTwitter')}
									/>
									<figcaption>
										{t('common:FollowTwitter')}
									</figcaption>
								</figure>
							</a>
						</li>
					)}
					{config.LinkedInContainerships && (
						<li>
							<a
								href={config.LinkedInContainerships}
								rel="external"
								target="_blank"
							>
								<figure>
									<Img
										src={require('../../public/icon/linkedin-white.svg')}
										type="svg"
										alt={t('common:FollowLinkedIn')}
									/>
									<figcaption>
										{t('common:FollowLinkedIn')}
									</figcaption>
								</figure>
							</a>
						</li>
					)}
					{config.FacebookContainerships && (
						<li>
							<a
								href={config.FacebookContainerships}
								rel="external"
								target="_blank"
							>
								<figure>
									<Img
										src={require('../../public/icon/facebook-white.svg')}
										type="svg"
										alt={t('common:FollowFacebook')}
									/>
									<figcaption>
										{t('common:FollowFacebook')}
									</figcaption>
								</figure>
							</a>
						</li>
					)}
					{config.InstagramContainerships && (
						<li>
							<a
								href={config.InstagramContainerships}
								rel="external"
								target="_blank"
							>
								<figure>
									<Img
										src={require('../../public/icon/instagram-white.svg')}
										type="svg"
										alt={t('common:FollowInstagram')}
									/>
									<figcaption>
										{t('common:FollowInstagram')}
									</figcaption>
								</figure>
							</a>
						</li>
					)}
				</ul>
			</div>
		</div>
	);
};
export default Footer;
