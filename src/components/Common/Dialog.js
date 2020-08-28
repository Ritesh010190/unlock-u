import React, { Fragment } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';
import { ActionPromptIcon, OneToOneIcon } from '../../config/svg/DialogSvg';
import { DeleteIcon } from '../../config/svg/NotificationSvg';
import { AddIconWhite } from '../../config/svg/MyGoalSvg';

export default function AlertDialog(props) {
	const { message, handleCloseModal, modalOpen, module, isCancel } = props;

	return (
		<Dialog
			className='default-dialog'
			open={modalOpen}
			keepMounted
			onClose={(e) => handleCloseModal(e, 2)}
			aria-labelledby='alert-dialog-slide-title'
			aria-describedby='alert-dialog-slide-description'
		>
			<DialogContent>
				{module === 'oneToOne' ? <OneToOneIcon /> 
				: 
					(module === 'delete' ? <DeleteIcon /> 
					: 
						(module === 'saveAndAdd' ? <AddIconWhite /> 
						: 
							<ActionPromptIcon />
						)
					)
				}
				<DialogContentText id='alert-dialog-slide-description'>{message}</DialogContentText>
			</DialogContent>
			<DialogActions>
				{!isCancel ? (
					<Fragment>
						<Button className='submitBtn btn1' onClick={(e) => handleCloseModal(e, 1)} color='primary'>
							Yes
						</Button>
						<Button className='cancel-btn btn2' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
							No
						</Button>
					</Fragment>
				) : (
					<Button className='submitBtn btn1' onClick={(e) => handleCloseModal(e, 2)} color='primary'>
						Ok
					</Button>
				)}
			</DialogActions>
		</Dialog>
	);
}
