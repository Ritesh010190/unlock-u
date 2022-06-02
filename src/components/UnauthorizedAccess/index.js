import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import '../../styles/pages/error-pages/errors.scss';
import { useTranslation } from 'react-i18next';

export default function UnauthorizedAccess(props) {
	const { t } = useTranslation();
	return (
		<Fragment>
			<div className='not-found-area'>
				<div className='inner-area-wrapper'>
					<div className='inner'>
						<Typography variant='h1'>{t('forbiddenPrimaryMsg')}</Typography>

						<Typography>{t('UnauthorizedAccess')}</Typography>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
