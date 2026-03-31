import { Navigation, NavigationLink } from '../model/navigation';
import { v4 as uuid } from 'uuid';

export class NavigationBuilder implements Navigation {
	links: NavigationLink[];
	handleMenuOpen: void;
	menuOpen: string;
	constructor() {
		this.links = [];
		this.menuOpen = '';
	}

	setLinks({ links }: { links: NavigationLink[] }): void {
		this.links = links;
	}

	parseNavigationContent(cmsContent): NavigationLink[] {
		throw new Error('Not yet implemented');
	}

	build(cmsContent): void {
		try {
			const parsedNavigationContent = this.parseNavigationContent(
				cmsContent
			);
			this.setLinks({ links: parsedNavigationContent });
		} catch (error) {
			console.warn(error);
			this.setLinks({ links: mockNavigationTree });
		}
	}
}

const mockNavigationTree = [
	{
		id: uuid(),
		translationCode: 'router:AboutUs',
		path: '/about-us',
		subItems: [
			{
				id: uuid(),
				translationCode: 'router:AboutUs',
				path: '/about-us',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:History',
				path: '/about-us/history',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:Management',
				path: '/about-us/management',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:Sustainability',
				path: '/about-us/sustainability',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:Careers',
				path: '/about-us/careers',
				subItems: [],
			},
		],
	},
	{
		id: uuid(),
		translationCode: 'router:Services',
		path: '/services',
		subItems: [
			{
				id: uuid(),
				translationCode: 'router:Services',
				path: '/services',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:CMACGMForContainerships',
				path: '/services/cma-cgm-for-containerships',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:SERENITYCargoValue',
						path:
							'/services/cma-cgm-for-containerships/serenity-cargo-value-guarantee',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:SERENITYCaontainer',
						path:
							'/services/cma-cgm-for-containerships/serenity-container-guarantee',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:ContainerGrade',
						path:
							'/services/cma-cgm-for-containerships/container-grade-selection',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:ActWithCMACGM',
						path:
							'/services/cma-cgm-for-containerships/act-with-CMA-CGM',
						subItems: [],
					},
				],
			},
			{
				id: uuid(),
				translationCode: 'router:OurSolutions',
				path: '/services/our-solutions',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:ShortSeaServices',
						path: '/services/our-solutions/short-sea-services',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:RoadServices',
						path: '/services/our-solutions/road-services',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:RailServices',
						path: '/services/our-solutions/rail-services',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:Warehousing',
						path: '/services/our-solutions/warehousing',
						subItems: [],
					},
				],
			},
			{
				id: uuid(),
				translationCode: 'router:YourCargo',
				path: '/services/your-cargo',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:RefrigiratedCargo',
						path: '/services/your-cargo/refrigirated-cargo',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:DryCargo',
						path: '/services/your-cargo/dry-cargo',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:ProjectCargo',
						path: '/services/your-cargo/project-cargo',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:PalletizedCargo',
						path: '/services/your-cargo/palletized-cargo',
						subItems: [],
					},
				],
			},
		],
	},
	{
		id: uuid(),
		translationCode: 'router:MyContainerships',
		path: '/my-containerships',
		subItems: [
			{
				id: uuid(),
				translationCode: 'router:MyContainerships',
				path: '/my-containerships',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:Routes',
				path: '/my-containerships/routes',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:ShortSeaServices',
						path: '/my-containerships/routes/short-sea-services',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:SailingSchedule',
						path: '/my-containerships/routes/sailing-schedule',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:RailSchedule',
						path: '/my-containerships/routes',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:EcoCalculator',
						path: '/my-containerships/routes/eco-calculator',
						subItems: [],
					},
				],
			},
			{
				id: uuid(),
				translationCode: 'router:Tariffs',
				path: '/my-containerships/tariffs',
				subItems: [],
			},
			{
				id: uuid(),
				translationCode: 'router:Preparation',
				path: '/my-containerships/preparation',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:VesselSearch',
						path: '/my-containerships/preparation/vessel-search',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:TareFinder',
						path: '/my-containerships/preparation/tare-finder',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:VGM',
						path: '/my-containerships/preparation/vgm',
						subItems: [],
					},
				],
			},
			{
				id: uuid(),
				translationCode: 'router:Visibility',
				path: '/my-containerships/visibility',
				subItems: [
					{
						id: uuid(),
						translationCode: 'router:ContainerStatus',
						path: '/my-containerships/visibility/container-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BillOfLading',
						path: '/bill-of-lading',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
					{
						id: uuid(),
						translationCode: 'router:BookingStatus',
						path: '/my-containerships/visibility/booking-status',
						subItems: [],
					},
				],
			},
		],
	},
	{
		id: uuid(),
		translationCode: 'router:Network',
		path: '/network',
		subItems: [],
	},
	{
		id: uuid(),
		translationCode: 'router:News',
		path: '/news',
		subItems: [],
	},
	{
		id: uuid(),
		translationCode: 'router:Help',
		path: '/help',
		subItems: [],
	},
] as NavigationLink[];
