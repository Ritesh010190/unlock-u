import React, { useState } from 'react';
import { Box, Drawer, IconButton } from '@material-ui/core';
import { DrawerTransitionSetting } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import CreateGivePersonalFeedback from './CreateGivePersonalFeedback';
import CreateRequestPersonalFeedback from './CreateRequestPersonalFeedback';

export const FeedbackDrawer: React.FC<any> = (props) => {
	const { open, handleDrawerConfirmation, type } = props;

	const [loader, setLoader] = useState<any>(false);

	return (
		<>
			<Drawer
				className='main-drawer-panel drawer-no-footer'
				anchor='right'
				open={open}
				onClose={handleDrawerConfirmation}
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
								{type === 2 ? (
									<CreateRequestPersonalFeedback {...props} loader={loader} setLoader={setLoader} />
								) : (
									<></>
								)}
								{type === 3 ? <CreateGivePersonalFeedback {...props} loader={loader} setLoader={setLoader} /> : <></>}
								{type === 4 ? (
									<CreateGivePersonalFeedback {...props} loader={loader} setLoader={setLoader} isEdit={true} />
								) : (
									<></>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			</Drawer>
		</>
	);
};
