import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Drawer, IconButton, MenuItem, Select, Typography } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import LinearLoader from '../Common/Loader';
import ViewPersonalFeedback from './ViewPersonalFeedback';
import AskPersonalFeedback from './AskPersonalFeedback';
import GivePersonalFeedback from './GivePersonalFeedback';
import RequestOneOnOne from './RequestOneOnOne';
import AlertDialog from '../Common/Dialog';

const PersonalFeedbackDrawer = (props) => {
	const { type, openDrawer } = props;
	const { t } = useTranslation();
	const [modalWaringOpen, setWarningModalOpen] = useState(false);
	const [formDataUpdated, setFormDataUpdated] = useState(false);
	const [loader, setLoader] = useState(false);

	/** Change form on dropdown change */
	const handleLinkChange = (event) => {
		setFormDataUpdated(false);
		openDrawer(event, event.target.value);
	};
	/** open popup for warning */
	const handleDrawerConfirmation = (event) => {
		if (formDataUpdated) {
			setWarningModalOpen(true);
		} else {
			handleWaringCloseModal(event, 1);
		}
	};
	/** open warning popup */
	const handleWaringCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handlePersonalFeedbackClose(e);
		}
		setWarningModalOpen(false);
	};
	/** Close Personal Feedback Drawer  */
	const handlePersonalFeedbackClose = (e) => {
		openDrawer(e, 'none');
	};

	return (
		<Fragment>
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={props.open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={() => props.setDrawer(false)}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						{type === 'viewPersonalFeedback' && <Typography variant='h4'>View Personal Feedback</Typography>}
						{type === 'givePersonalFeedback' && <Typography variant='h4'>Give Feedback</Typography>}
						{type === 'askPersonalFeedback' && <Typography variant='h4'>Ask Feedback</Typography>}
						{type === 'requestOneOnOne' && <Typography variant='h4'>Request 1:1</Typography>}

						<Select value={type} onChange={handleLinkChange} className='drawer-okr-links' id='okr-link-name'>
							<MenuItem value={'viewPersonalFeedback'}>View Feedback</MenuItem>
							<MenuItem value={'givePersonalFeedback'}>Give Feedback</MenuItem>
							<MenuItem value={'askPersonalFeedback'}>Ask Feedback</MenuItem>
							<MenuItem value={'requestOneOnOne'}>Request 1:1</MenuItem>
						</Select>
					</div>
					{loader && <LinearLoader data={props.addGoalStatus === 'success'} />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								{type === 'viewPersonalFeedback' && <ViewPersonalFeedback {...props} setLoader={setLoader} />}
								{type === 'askPersonalFeedback' && <AskPersonalFeedback {...props} setLoader={setLoader} />}
								{type === 'givePersonalFeedback' && <GivePersonalFeedback {...props} setLoader={setLoader} />}
								{type === 'requestOneOnOne' && (
									<RequestOneOnOne
										{...props}
										setLoader={setLoader}
										handleDrawerConfirmation={handleDrawerConfirmation}
										setFormDataUpdated={setFormDataUpdated}
										handlePersonalFeedbackClose={handlePersonalFeedbackClose}
									/>
								)}
							</div>
						</div>
					</div>
				</div>
			</Drawer>
			{modalWaringOpen && (
				<AlertDialog
					module='mygoal'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleWaringCloseModal}
					modalOpen={modalWaringOpen}
				/>
			)}
		</Fragment>
	);
};

export default PersonalFeedbackDrawer;
