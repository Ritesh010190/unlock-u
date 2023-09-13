import React from 'react';
import { Box, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkrCard.scss';
import { OKRButton } from '../../../../../Common/OKRButton';

export const CreateDefaultOkrDetails = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='create-default-okr-card'>
			<Box className='create-default-okr-card-inner'>
				<Box className='create-default-obj'>
					<TextField
						className='add-objective'
						id='create-default-obj-field'
						multiline
						autoFocus={true}
						maxRows={2}
						placeholder={t('AddAnobjective')}
						InputProps={{ 'aria-label': 'Add Default Objective', disableUnderline: true }}
					/>
				</Box>
				<Box className='create-default-kr'>
					<Box className='create-default-kr-inner'>
						<TextField
							className='add-kr'
							id='create-default-kr-field'
							multiline
							maxRows={2}
							placeholder={t('addKeyRes')}
							InputProps={{ 'aria-label': 'Add Default Key Result', disableUnderline: true }}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='create-deafult-okr-actions'>
				<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
				<OKRButton className='btn-link' id='save-publish-later' text={t('savePublishLater')} />
				<OKRButton className='btn-primary' id='default-obj-save-btn' text={t('publishLabel')} />
			</Box>
		</Box>
	);
};
