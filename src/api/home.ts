import urlJoin from 'url-join';
import config from '../config';
let myHeaders = new Headers();
myHeaders.append('Accept', config.headerAccept);
myHeaders.append('Content-Type', config.headerContentTypes);
export async function fetchHomeContent({ locale }) {
	try {
		const url = urlJoin(config.baseUrl, locale, '/jsonapi/node/homepage');
		let requestOptions: RequestInit = {
			method: 'GET',
			headers: myHeaders,
		};

		const result = await fetch(url, requestOptions);
		return result.json();
	} catch (error) {
		console.error(error);
	}
}
