import type { NextApiRequest, NextApiResponse } from 'next';
import { drupalHealthCheck } from '../../../api/health';

export default (req: NextApiRequest, res: NextApiResponse) => {
	Promise.allSettled([drupalHealthCheck()]).then((readyness) => {
		const status = readyness.every(
			(r) => r.status === 'fulfilled' && !!r?.value
		)
			? 200
			: 503;
		const response = {
			drupal:
				readyness[0].status === 'fulfilled' && !!readyness[0]?.value
					? 'OK'
					: 'KO',
		};
		res.status(status).json(response);
	});
};
