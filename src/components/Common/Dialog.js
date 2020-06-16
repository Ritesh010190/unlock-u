import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';

export default function AlertDialog(props) {
	const { message, handleCloseModal, modalOpen } = props;

	return (
		<Dialog
			className='default-dialog'
			open={modalOpen}
			keepMounted
			onClose={() => handleCloseModal(2)}
			aria-labelledby='alert-dialog-slide-title'
			aria-describedby='alert-dialog-slide-description'
		>
			<DialogContent>
				<DialogContentText id='alert-dialog-slide-description'>{message}</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button className='submitBtn' onClick={() => handleCloseModal(1)} color='primary'>
					Yes
				</Button>
				<Button className='cancel-btn' onClick={() => handleCloseModal(2)} color='primary'>
					No
				</Button>
			</DialogActions>
		</Dialog>
	);
}
