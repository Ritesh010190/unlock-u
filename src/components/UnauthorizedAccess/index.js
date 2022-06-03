import React, { Fragment } from 'react';
import { Typography, Button, Link, Box } from '@material-ui/core';
import '../../styles/pages/error-pages/errors.scss';
import { useTranslation } from 'react-i18next';

export default function UnauthorizedAccess(props) {
	const { t } = useTranslation();
	return (
		<Fragment>
			<Box className='not-found-area'>
				<Box className='inner-area-wrapper'>
					<Box className='inner'>
						<Typography variant='h1'>{t('forbiddenPrimaryMsg')}</Typography>

						<Typography>{t('UnauthorizedAccess')}</Typography>
						<Box className='btn-group'>
							<Link>Give us Feedback</Link>
							<Button className='btn-primary'>Back to Home</Button>
						</Box>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
}
