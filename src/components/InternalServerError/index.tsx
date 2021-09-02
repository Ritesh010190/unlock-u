import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import '../../styles/errors.scss';
import { getLocalStorageItem } from '../../services/StorageService';
import { useTranslation } from 'react-i18next';

export const InternalServerError: React.FC<any> = (props) => {
	const loginUser: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const { t } = useTranslation();
	return (
		<Fragment>
			<div className='not-found-area'>
				<div className='inner-area-wrapper'>
					<div className='inner'>
						<Typography variant='h1'>
							{loginUser.firstName}, {t('forbiddenPrimaryMsg')}
						</Typography>

						<Typography>{t('forbiddenSecondaryMsg')}</Typography>
					</div>
				</div>
			</div>
		</Fragment>
	);
};
