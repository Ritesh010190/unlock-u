import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Button,
	MenuList,
	MenuItem,
	ListItemIcon,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	ListItemText,
} from '@material-ui/core';
import {
	GiveFeedbackIcon,
	AskFeedbackIcon,
	RequestOneOnOneIcon,
	OkrIcon,
} from '../../../config/svg/PersonalFeedbackSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';

export const PersonalFeedbackAction: React.FC<any> = (props) => {
	const { loggedInUser } = props;
	const { t } = useTranslation();
	const currentUser = getLocalStorageItem('currentUser')
		? JSON.parse(getLocalStorageItem('currentUser') || '{}')
		: null;
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handlePopoverOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
	};
	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	return (
		<Fragment>
			<Fragment>
				<Button onClick={handlePopoverOpen} className='people-feedback-btn'>
					{t('more')}
					<DownFilledArrow />
				</Button>

				<Popper
					className='popper-menu-list people-feedback-menu'
					open={open}
					anchorEl={anchorEl}
					transition
					placement='bottom-end'
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handlePopoverClose}>
									<MenuList>
										<MenuItem>
											<ListItemIcon>
												<AskFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary={t('askFeedbackPF')} />
										</MenuItem>
										<MenuItem>
											<ListItemIcon>
												<GiveFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary={t('giveFeedbackPF')} />
										</MenuItem>
										<MenuItem>
											<ListItemIcon>
												<RequestOneOnOneIcon />
											</ListItemIcon>
											<ListItemText primary={t('1to1FeedbackPF')} />
										</MenuItem>
										<MenuItem>
											<ListItemIcon>
												<OkrIcon />
											</ListItemIcon>
											<ListItemText primary={t('goals')} />
										</MenuItem>
									</MenuList>
								</ClickAwayListener>
							</Paper>
						</Grow>
					)}
				</Popper>
			</Fragment>
		</Fragment>
	);
};
