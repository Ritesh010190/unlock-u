import React, { useEffect } from 'react';
import { Box, Drawer, IconButton } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import CreateGivePersonalFeedback from './CreateGivePersonalFeedback';

export const FeedbackDrawer: React.FC<any> = (props) => {
	const { open, handleDrawerConfirmation, loader, type } = props;

	return (
		<>
			<Drawer
				className='main-drawer-panel drawer-no-footer'
				anchor='right'
				open={open}
				onClose={handleDrawerConfirmation}
				// onEscapeKeyDown={handleDrawerConfirmation}
				// onBackdropClick={handleDrawerConfirmation}
				transitionDuration={DrawerTransitionSetting}
			>
				<IconButton className='drawer-close-btn' id='drawer-close-btn' onClick={(e) => handleDrawerConfirmation(e)}>
					<RightArrowIcon />
				</IconButton>
				<Box className='drawer-area'>
					<Box className='drawer-head drawer-head-tabs'></Box>
					{loader && (
						<Box className='loader-wrap'>
							<LinearLoader data={true} />
						</Box>
					)}
					<Box className='drawer-content'>
						<Box className='drawer-inner-content '>
							<Box className='okr-drawer-form-area drawer-content-panel'>
								{type === 3 ? <CreateGivePersonalFeedback {...props} /> : <></>}
								{/* {type === 2 && (
									<RequestPersonalFeedback
										{...props}
										tabValue={tabValue}
										changeTabValue={changeTabValue}
										setLoader={setLoader}
										loader={loader}
										handleDrawerConfirmation={handleDrawerConfirmation}
										setFormDataUpdated={setFormDataUpdated}
										handlePersonalFeedbackClose={handlePersonalFeedbackClose}
										loggedInUser={loggedInUser}
										currentUser={currentUser}
									/>
								)}
								{type === 3 && (
									<GivePersonalFeedback
										{...props}
										tabValue={tabValue}
										changeTabValue={changeTabValue}
										setLoader={setLoader}
										loader={loader}
										handleDrawerConfirmation={handleDrawerConfirmation}
										setFormDataUpdated={setFormDataUpdated}
										handlePersonalFeedbackClose={handlePersonalFeedbackClose}
										loggedInUser={loggedInUser}
										currentUser={currentUser}
										feedbackData={props.feedbackData}
									/>
								)} */}
							</Box>
						</Box>
					</Box>
				</Box>
			</Drawer>
		</>
	);
};
