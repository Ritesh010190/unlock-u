import React, { useEffect, useState } from 'react';
import { Box, ListItem, ListItemText, List } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import { OKRButton } from '../../../../Common/OKRButton';
import { BottomArrowIcon } from '../../../../../config/svg/CommonSvgIcon';

export const ReviewWorkflowGroup: React.FC<any> = (props: any) => {
	const { handleChange, statusValue, type, reversalStatus, errorMessage } = props;
	const { t } = useTranslation();
	const [open, setOpen] = useState<Boolean>(false);
	const [selectedValue, setSelectedValue] = useState<any>({});
	//const [reviewWorkflowGroupList, setReviewWorkflowGroupList] = useState<any>([]);
	const reviewWorkflowGroupList = [
		{ status: 0, statusName: 'Review Workflow 1' },
		{ status: 1, statusName: 'Review Workflow 2' },
		{ status: 2, statusName: 'Review Workflow 3' },
	];

	useEffect(() => {
		if (statusValue && statusValue?.status) {
			setSelectedValue(statusValue);
		} else {
			setSelectedValue({});
		}
	}, [statusValue]);
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	const handleSelection = (selectedValue: any) => {
		handleClickAway();
		setSelectedValue(selectedValue);
		handleChange(selectedValue);
	};
	return (
		<Box className={`okr-team-dropdown review-workflow-dropdown helperText-bottom ${open ? 'active' : ''}`}>
			<OKRButton
				className={'dropdown-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				disabled={false}
				text={selectedValue && selectedValue?.statusName ? selectedValue?.statusName : t('Select Status')}
			/>

			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<Box className='dropdown-multi-list-sub-panel'>
								{reviewWorkflowGroupList.length > 0 ? (
									<List component='div' disablePadding>
										{reviewWorkflowGroupList?.map((item: any) => (
											<ListItem
												component='div'
												className={selectedValue?.status === item?.status ? 'active' : ''}
												onClick={() => {
													handleSelection(item);
												}}
											>
												<ListItemText>{item.statusName}</ListItemText>
											</ListItem>
										))}
									</List>
								) : (
									<></>
								)}
							</Box>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
