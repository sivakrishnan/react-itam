import React from 'react';
import Header from './header';
import Footer from './footer';
import styles from './layout.module.scss';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const Layout = ({ children }) => {
	return (
		<div className={Style('layout')}>
			<header className={Style('page-header')}>
				<Header></Header>
			</header>
			<main className={Style('page-body')}>{children}</main>
			<footer className={Style('page-footer')}>
				<Footer></Footer>
			</footer>
		</div>
	);
};

export default Layout;
