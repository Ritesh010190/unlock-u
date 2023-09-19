import { Checkbox, FormControlLabel, Grid, Switch, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent, DialogActions, Button, Box } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../../../config/utils';
import CloneImg from '../../../../../images/clone-img-okr.svg';
import '../../../../../styles/pages/admin/cloneDialog.scss';
import { AddStatusIcon, BorderCheckboxIcon, CheckedIcon } from '../../../../../config/svg/formElementIcons';

interface CloneRoleComponentProps {
	handleCloseModal: (event: any) => void;
	handleCloneSubmit: (event: any, cloneObj: any, modalOpen: any) => void;
	modalOpen: any;
}

const CloneDefaultOkrDialog: React.FC<CloneRoleComponentProps> = (props) => {
	const { modalOpen, handleCloseModal, handleCloneSubmit } = props;
	const { t } = useTranslation();
	// const [cloneObj, setCloneObj] = React.useState<any>({
	// 	isRoleName: true,
	// 	isRoleDescription: true,
	// 	isPermission: true,
	// 	isActive: true,
	// });

	// const handleCloneForm = (e: any) => {
	// 	const { checked, name } = e.target;
	// 	setCloneObj({
	// 		...cloneObj,
	// 		[name]: checked,
	// 	});
	// };

	return (
		<Dialog
			className='clone-role-dialog clone-okr-dialog'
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
									name='iskrWeightage'
									//checked={cloneObj.isRoleName}
									//onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									id={'is-kr-weightage'}
								/>
							}
							label={t('krDesignation')}
						/>
						<FormControlLabel
							control={
								<Checkbox
									name='iskrWeightage'
									//checked={cloneObj.isRoleName}
									//onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									id={'is-kr-weightage'}
								/>
							}
							label={t('krWeightage')}
						/>

						<FormControlLabel
							control={
								<Checkbox
									name='iskrTarget'
									//checked={cloneObj.isRoleDescription}
									//onChange={handleCloneForm}
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									id={'is-kr-target'}
								/>
							}
							label={t('krTarget')}
						/>
					</Box>
					<Box className='clone-image'>
						<img src={CloneImg} alt={t('clone')} />
					</Box>
				</Box>
			</DialogContent>

			<DialogActions>
				<Box className='action-btn'>
					<Button className='btn-link' onClick={handleCloseModal} id='cancel-btn'>
						{t('cancelBtn')}
					</Button>
					<Button id='clone-btn' className='btn-primary'>
						{t('clone')}
					</Button>
				</Box>
			</DialogActions>
		</Dialog>
	);
};

export default CloneDefaultOkrDialog;
