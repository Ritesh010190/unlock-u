import { Checkbox, FormControlLabel, Switch, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
	Dialog,
	TextField,
	Slide,
	DialogContent,
	DialogActions,
	DialogContentText,
	Button,
	Box,
} from '@material-ui/core';
import { DrawerTransitionSetting } from '../../../config/utils';

interface CloneRoleComponentProps {
	handleCloseModal: (event: any) => void;
	handleCloneSubmit: (event: any, cloneObj: any, modalOpen: any) => void;
	modalOpen: any;
}

const CloneRoleComponent: React.FC<CloneRoleComponentProps> = (props) => {
	const { modalOpen, handleCloseModal, handleCloneSubmit } = props;
	const { t } = useTranslation();
	const [cloneObj, setCloneObj] = React.useState<any>({
		isRoleName: true,
		isRoleDescription: true,
		isPermission: true,
		isActive: true,
	});

	const handleCloneForm = (e: any) => {
		const { checked, name } = e.target;
		setCloneObj({
			...cloneObj,
			[name]: checked,
		});
	};

	/**
	 * Reset form
	 */
	React.useEffect(() => {
		if (modalOpen.open) {
			setCloneObj({
				isRoleName: true,
				isRoleDescription: true,
				isPermission: true,
				isActive: true,
			});
		}
	}, [modalOpen]);

	return (
		<Dialog
			className='clone-role-dialog'
			open={modalOpen.open}
			transitionDuration={DrawerTransitionSetting}
			onClose={handleCloseModal}
		>
			<DialogContent>
				<Typography>{t('whatShouldBeCloned')}</Typography>
				<FormControlLabel
					control={<Checkbox name='isRoleName' checked={cloneObj.isRoleName} onChange={handleCloneForm} />}
					label='Role Name'
				/>
				<FormControlLabel
					control={
						<Checkbox name='isRoleDescription' checked={cloneObj.isRoleDescription} onChange={handleCloneForm} />
					}
					label='Role Discription'
				/>
				<FormControlLabel
					control={<Checkbox name='isPermission' checked={cloneObj.isPermission} onChange={handleCloneForm} />}
					label='Permissions'
				/>
			</DialogContent>

			<DialogActions>
				<Switch
					id='roleStatus'
					name='isActive'
					checked={cloneObj.isActive}
					onChange={handleCloneForm}
					inputProps={{ 'aria-label': 'controlled' }}
				/>

				<Button className='button-blue-filled' color='primary' onClick={handleCloseModal}>
					{t('cancelBtn')}
				</Button>

				<Button
					className='button-blue-filled'
					color='primary'
					onClick={(e) => handleCloneSubmit(e, cloneObj, modalOpen)}
				>
					{t('clone')}
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default CloneRoleComponent;
