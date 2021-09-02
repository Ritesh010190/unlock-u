import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import '../../styles/errors.scss';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';

export const InternalServerError: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const refreshPage = () => {
		window.location.reload(false);
	};
	return (
		<Fragment>
			<Box className='internal-server-error-area'>
				<Box className='inner-area-wrapper'>
					<Box className='inner'>
						<Typography variant='h1'>{t('InternalServerErrorMsg')}</Typography>
						<OKRButton className='button-blue-filled' text={t('ReloadBtn')} handleClick={refreshPage} />
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
