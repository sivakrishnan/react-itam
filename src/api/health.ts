import urlJoin from 'url-join';
import config from '../config';
export async function drupalHealthCheck() {
	let result: Response;
	try {
		const url = urlJoin(config.baseUrl, '/health');
		let requestOptions: RequestInit = {
			method: 'GET',
		};
		result = await fetch(url, requestOptions);
		return result.json();
	} catch (error) {
		console.error(error);
		console.log(result);
		throw error;
	}
}
