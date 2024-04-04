import React, { Fragment, useState } from 'react';
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	Slide,
	Checkbox,
	FormControlLabel,
} from '@material-ui/core';
import { AlertUnsavedIcon } from '../../config/svg/GlobalSvg';
import { useTranslation } from 'react-i18next';
import { DrawerTransitionSetting } from '../../config/utils';
import { CheckedIcon, BorderCheckboxIcon } from '../../config/svg/formElementIcons';

export default function CheckBoxAlertDialog(props) {
	const { message, handleCloseModal, modalOpen, module, isCancel, checkBoxListData } = props;
	const [checkBoxData, setCheckBoxData] = useState({});
	const { t } = useTranslation();
	const getButtonText = (type) => {
		return type === 1 ? t('cancelBtn') : t('proceedToEdit');
	};

	const Transition = React.forwardRef(function Transition(props, ref) {
		return React.createElement(Slide, Object.assign({ direction: 'down', ref: ref }, props));
	});

	return (
		<Dialog
			className={`left-align-dialog goal-form-edit-dialog`}
			open={modalOpen}
			keepMounted
			transitionDuration={DrawerTransitionSetting}
			TransitionComponent={Transition}
			onClose={(e) => handleCloseModal(e, module === 'goalCycleCreate' ? 1 : 2)}
			aria-labelledby='alert-dialog-slide-title'
			aria-describedby='alert-dialog-slide-description'
		>
			<DialogContent>
				<AlertUnsavedIcon />
				<DialogContentText
					id='alert-dialog-slide-description'
					dangerouslySetInnerHTML={{ __html: message }}
				></DialogContentText>
				{module === 'goalCycleCreate' ? (
					<>
						<FormControlLabel
							control={
								<Checkbox
									checkedIcon={<CheckedIcon />}
									icon={<BorderCheckboxIcon />}
									aria-label='Performance Goal Checkbox'
									name={`checkbox-1`}
								/>
							}
							label={t('goalFormDailogCheckbox1')}
						/>
						<FormControlLabel
							control={
								<Checkbox
									checkedIcon={<CheckedIcon />}
									icon={<BorderCheckboxIcon />}
									aria-label='Performance Goal Checkbox'
									name={`checkbox-2`}
								/>
							}
							label={t('goalFormDailogCheckbox2')}
						/>
						<FormControlLabel
							control={
								<Checkbox
									checkedIcon={<CheckedIcon />}
									icon={<BorderCheckboxIcon />}
									aria-label='Performance Goal Checkbox'
									name={`checkbox-3`}
								/>
							}
							label={t('goalFormDailogCheckbox3')}
						/>
					</>
				) : (
					<></>
				)}
				{/* {checkBoxListData.length > 0 ? (
					checkBoxListData.map((checkboxItem, index) => (
						<Checkbox
							checkedIcon={<CheckedIcon />}
							indeterminateIcon={<UnCheckedIcon />}
							aria-label='Permission Checkbox'
							name={`checkbox-1`}
							checked={checkBoxData[checkboxItem.id] === true}
							onChange={(e) => {
								setCheckBoxData({ ...checkBoxData, [checkboxItem.id]: e.target.checked });
							}}
						/>
					))
				) : (
					<></>
				)} */}
			</DialogContent>
			<DialogActions>
				<Fragment>
					<Button className='btn-link' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
						{getButtonText(1)}
					</Button>

					<Button className='btn-primary' onClick={(e) => handleCloseModal(e, 1, checkBoxData)} color='primary'>
						{getButtonText(2)}
					</Button>
				</Fragment>
			</DialogActions>
		</Dialog>
	);
}
