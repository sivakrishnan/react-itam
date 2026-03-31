export interface Navigation {
	links: NavigationLink[];
	handleMenuOpen: void;
	menuOpen: string;
}

export interface NavigationLink {
	id: string;
	translationCode: string;
	path: string;
	subItems: NavigationLink[];
	handleMenuOpen?: void;
	handleSubMenuOpen?: void;
	mainMenuOpen: string;
	menuOpen: string;
}
