import { Checkbox, FormControlLabel, Grid, Switch, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent, DialogActions, Button, Box } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../config/utils';
import CloneImg from '../../Admin/images/clone-img.svg';
import '../styles/cloneDialog.scss';
import { AddStatusIcon, BorderCheckboxIcon, CheckedIcon } from '../svg/formElementIcons';

interface CloneRoleComponentProps {}

const CloneRoleComponent: React.FC<any> = (props: any) => {
	const { modalOpen, handleCloseModal, handleCloneSubmit } = props;
	const { t } = useTranslation();
	const [cloneObj, setCloneObj] = React.useState<any>({
		roleName: true,
		roleDescription: true,
		permission: true,
		isActive: true,
	});

	const handleCloneForm = (e: any) => {
		const { checked, name } = e.target;
		setCloneObj({
			...cloneObj,
			[name]: checked,
		});
	};

	return (
		<Dialog
			className='clone-role-dialog'
			open={modalOpen.open}
			transitionDuration={DrawerTransitionSetting}
			onClose={handleCloseModal}
		>
			<DialogContent>
				<Typography variant='h2'>{t('whatShouldBeCloned')}</Typography>
				<Box className='clone-dialog-inner'>
					<Box className='clone-checkbox'>
						<FormControlLabel
							control={
								<Checkbox
									name='roleName'
									checked={cloneObj.roleName}
									onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
								/>
							}
							label={t('roleNameLabel')}
						/>

						<FormControlLabel
							control={
								<Checkbox
									name='roleDescription'
									checked={cloneObj.roleDescription}
									onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
								/>
							}
							label={t('roleDescriptionLabel')}
						/>
						<FormControlLabel
							control={
								<Checkbox
									name='permission'
									checked={cloneObj.permission}
									onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
								/>
							}
							label={t('PermissionsText')}
						/>
					</Box>
					<Box className='clone-image'>
						<img src={CloneImg} alt={t('clone')} />
					</Box>
				</Box>
			</DialogContent>

			<DialogActions>
				<Box className='role-status-field'>
					<Grid component='label' container alignItems='center' spacing={1}>
						<Grid item>
							<AddStatusIcon />
							{t('statusLabel')}
						</Grid>
						<Grid item>
							<Box>
								<Switch
									id='roleStatus'
									name='isActive'
									checked={cloneObj.isActive}
									onChange={handleCloneForm}
									inputProps={{ 'aria-label': 'controlled' }}
								/>
							</Box>
						</Grid>
					</Grid>
				</Box>
				<Box className='action-btn'>
					<Button className='btn-link' onClick={handleCloseModal}>
						{t('cancelBtn')}
					</Button>
					<Button className='btn-primary' onClick={(e) => handleCloneSubmit(e, cloneObj, modalOpen)}>
						{t('clone')}
					</Button>
				</Box>
			</DialogActions>
		</Dialog>
	);
};

export default CloneRoleComponent;
