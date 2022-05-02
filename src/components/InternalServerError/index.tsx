import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import '../../styles/pages/error-pages/errors.scss';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { useHistory } from 'react-router-dom';
import { HOME, ORGANIZATIONS } from '../../config/app-url';

export const InternalServerError: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const history = useHistory();
	const reloadPage = () => {
		removeLocalStorageItem('currentUser');
		if (getLocalStorageItem('LoginAs') === 'user') {
			history.push(HOME);
		} else {
			history.push(ORGANIZATIONS);
		}
	};
	return (
		<Fragment>
			<Box className='internal-server-error-area'>
				<Box className='inner-area-wrapper'>
					<Box className='inner'>
						<Typography variant='h1'>{t('InternalServerErrorMsg')}</Typography>
						<OKRButton className='btn-primary' text={t('ReloadBtn')} handleClick={reloadPage} />
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
