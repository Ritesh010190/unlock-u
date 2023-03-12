import {
	Avatar,
	Box,
	FormControlLabel,
	FormLabel,
	List,
	ListItem,
	RadioGroup,
	Radio,
	Tooltip,
	Typography,
	ButtonGroup,
} from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { SearchUserPopover } from '../../Common/SearchUserPopover';
import { NameIcon, ReportingToIcon } from '../../../config/svg/formElementIcons';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { CheckInVisibilitySettings } from './CheckInVisibilitySettings';
import { getUserDetails } from '../../../config/utils';
import { useSnackbar } from 'notistack';

export const CheckInVisibilitySettingsDrawer: React.FC<any> = (props) => {
	const { openSettingDrawer, setOpenSettingDrawer } = props;
	const { t } = useTranslation();
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = React.useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [checkinSettingList, setCheckinSettingList] = React.useState<any>([]);
	const userDetail: any = getUserDetails();
	const { enqueueSnackbar } = useSnackbar();

	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	useEffect(() => {
		checkinSettingData();
	}, []);

	const checkinSettingData = async () => {
		const response: any = await props.getCheckInSettingList(userDetail.employeeId);
		if (Boolean(response) && response.data.status === 200) {
			setCheckinSettingList(response.data.entityList);
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const saveCheckin = async () => {
		let postData: any = {
			//employeeId: [],
			employeeId: 0,
		};
		let list: any[] = checkinSettingList.forEach((data: any) => {
			if (data.isNew) {
				postData.employeeId = data.employeeId;
				//postData.employeeId.push(data.employeeId);
			}
		});
		if (1 || postData.employeeId.length > 0) {
			const response: any = await props.saveCheckInSettingList(postData);
			if (Boolean(response) && response.data.status === 200) {
				checkinSettingData();
				setOpenSettingDrawer(false);
			} else {
				enqueueSnackbar(t('someErrorOccurred'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		}
	};

	const handleSettingDrawerAction = (event: any, type: string) => {
		if (type === 'save') {
			saveCheckin();
		} else {
			setOpenSettingDrawer(false);
		}
	};
	return (
		<OKRDrawer
			open={openSettingDrawer}
			//loader={loader}
			transitionDuration={{ enter: 500, exit: 1000 }}
			drawerClassName={'main-drawer-panel main-drawer-titlepanel '}
			headerTitle={<>{t('checkInsVisibilitySettings')}</>}
			children={
				<Box className='drawer-inner-content'>
					<Box className='drawer-content-panel'>
						<CheckInVisibilitySettings
							{...props}
							checkinSettingList={checkinSettingList}
							setCheckinSettingList={setCheckinSettingList}
						/>
					</Box>
				</Box>
			}
			moreButton={false}
			handleDrawerClose={(event: any) => handleSettingDrawerAction(event, 'cancel')}
			handleSaveClick={(event: any) => handleSettingDrawerAction(event, 'save')}
			handleCancelClick={(event: any) => handleSettingDrawerAction(event, 'cancel')}
		/>
	);
};
