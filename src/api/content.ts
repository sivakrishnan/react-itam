import urlJoin from 'url-join';
import config from '../config';
let myHeaders = new Headers();
const headerContentType = 'application/json';
myHeaders.append('Accept', headerContentType);
myHeaders.append('Content-Type', headerContentType);
export async function fetchPageContent({ locale, pagePath }) {
	const url = urlJoin(config.baseUrl, locale, '/subrequests?_format=json');
	let requestOptions: RequestInit = {
		method: 'POST',
		headers: myHeaders,
		body: `[
{
	"requestId": "router",
	"action": "view",
	"uri": "/router/translate-path?path=/${locale}/${
			Array.isArray(pagePath) ? pagePath.join('/') : pagePath
		}&_format=json"
	},
	{
		
		"requestId": "resolvedResource",
		"waitFor": ["router"],
		"uri": "/jsonapi/node/{{router.body@$.entity.bundle}}/{{router.body@$.entity.uuid}}",
		"action": "view",
		"headers": {
			"Content-Type": "application/vnd.api+json",
			"Accept": "application/vnd.api+json"
		}
		
	}
]`,
	};
	const result = await fetch(url, requestOptions);
	const res = await result.json();
	if (!res['router']['headers']['status'].includes(200)) {
		throw new Error('Unreachable content');
	}
	return JSON.parse(res['resolvedResource#uri{0}']['body']);
}
