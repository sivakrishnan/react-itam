import Link from 'next/link';
import styles from './navigation.module.scss';
import { NavigationLink as NavigationLinkModel } from '../../model/navigation';
import { useRouter } from 'next/router';
import { createRef, ReactElement, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames/bind';
const Style = classNames.bind(styles);

const NavigationLink = ({
	id,
	translationCode,
	path,
	subItems,
	depth = 0,
	handleMenuOpen = (_id: string) => {
		console.debug('handleMenuOpen', _id);
	},
	handleSubMenuOpen = (_id: string) => {
		console.debug('handleSubMenuOpen', _id);
	},
	setParentHeight = (height: number) => {
		console.debug('setParentHeight', height);
	},
	mainMenuOpen,
	menuOpen = null,
}): ReactElement<NavigationLinkModel> => {
	const ref = createRef<HTMLLIElement>();
	const childrenRef = createRef<HTMLUListElement>();
	const { t } = useTranslation();
	const { asPath } = useRouter();
	const hasSubItem = subItems && subItems.length > 0;
	const subItemDepth = depth + 1;
	const isActive = asPath === path;
	const [childrenMaxHeight, setChildrenMaxHeight] = useState(null);
	const [childrenMinHeight, setChildrenMinHeight] = useState<number>(0);
	const [subOpenMenu, setSubOpenMenu] = useState(null);
	const handleSubMenu = (menuId: string) => {
		subOpenMenu === menuId ? setSubOpenMenu(null) : setSubOpenMenu(menuId);
	};

	const handleSubMenuHeight = (_height: number) => {
		if (_height > childrenMinHeight) {
			setChildrenMinHeight(_height);
		}
	};

	useEffect(() => {
		if (mainMenuOpen === null) {
			setSubOpenMenu(null);
		}

		if (depth === 1 && menuOpen === id) {
			if (childrenMaxHeight === null) {
				const nodeLIst = childrenRef.current.childNodes as NodeList;
				const children = Array.from(nodeLIst);
				let acc = 0;
				children.forEach((child: HTMLLIElement) => {
					acc += child.clientHeight;
				});
				setChildrenMaxHeight(acc);
			} else {
				setChildrenMaxHeight(null);
			}
		} else {
			setChildrenMaxHeight(null);
		}

		if (depth === 1 && hasSubItem) {
			setParentHeight(childrenRef.current.clientHeight);
		}
	}, [depth, mainMenuOpen, asPath, menuOpen, subOpenMenu, hasSubItem]);

	return (
		<li
			ref={ref}
			key={id}
			onClick={() => {
				if (depth === 0 && hasSubItem) {
					handleMenuOpen(id);
				}
				if (depth > 0 && hasSubItem) {
					handleSubMenuOpen(id);
				}
			}}
			className={classNames({
				'sub-lvl': hasSubItem,
				isOpen: menuOpen === id || subOpenMenu !== null,
			})}
		>
			<Link href={path}>
				<a
					className={classNames({
						isActive: isActive,
					})}
				>
					{t(translationCode)}
				</a>
			</Link>
			{hasSubItem && (
				<ul
					ref={childrenRef}
					style={{
						maxHeight: childrenMaxHeight,
						minHeight: childrenMinHeight || null,
					}}
				>
					{subItems.map((item: NavigationLinkModel) => (
						<NavigationLink
							key={item.id}
							id={item.id}
							path={item.path}
							subItems={item.subItems}
							translationCode={item.translationCode}
							depth={subItemDepth}
							handleSubMenuOpen={handleSubMenu}
							mainMenuOpen={mainMenuOpen}
							menuOpen={subOpenMenu}
							setParentHeight={handleSubMenuHeight}
						/>
					))}
				</ul>
			)}
		</li>
	);
};

export default NavigationLink;
