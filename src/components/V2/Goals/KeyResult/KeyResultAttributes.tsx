import React from 'react';
import { Box, Button, FormControlLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';

export const KrAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose } = props;
	const { t } = useTranslation();
	return (
		<OKRDrawer
			headerTitle={'Objective Attributes'}
			open={open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			moreButton={<></>}
			handleDrawerClose={handleDrawerClose}
			handleSaveClick={() => {}}
			handleCancelClick={() => {}}
			hideDefaultButton={false}
		>
			<Box className='okr-drawer-content'>
				<Box className='okr-drawer-content-inner'>
					<form className='okr-attributes-form' noValidate autoComplete='off'>
						<TextField
							className='obj-desc'
							label={t('objectiveDescLabel')}
							placeholder={t('objectiveDescPlaceholder')}
							fullWidth
							InputLabelProps={{
								shrink: true,
							}}
						/>
					</form>
				</Box>
			</Box>
		</OKRDrawer>
	);
};
