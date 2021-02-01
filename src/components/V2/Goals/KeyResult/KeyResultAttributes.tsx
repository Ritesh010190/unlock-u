import React from 'react';
import { Box, Button, Drawer, FormControlLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import './style.scss';

export const KrAttributes: React.FC<any> = (props) => {
	const { open } = props;
	const { t } = useTranslation();
	return (
		<Drawer className='okr-drawer' anchor='right' open={open} transitionDuration={{ enter: 500, exit: 1000 }}>
			<Button className='drawer-close-btn'>
				<RightArrowIcon />
			</Button>
			<Box className='okr-drawer-area'>
				<Box className='drawer-head'>
					<Typography variant='h3'>Objective Attributes</Typography>
				</Box>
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
							<Box className='date-settings'></Box>
						</form>
					</Box>
				</Box>
			</Box>
			<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
				<Button className='button-blue-filled'>Save</Button>
				<Button className='button-blue-text'>Cancel</Button>
			</Box>
		</Drawer>
	);
};
