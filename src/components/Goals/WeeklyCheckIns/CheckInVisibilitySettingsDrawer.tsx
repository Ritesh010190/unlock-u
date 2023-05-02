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
	const userDetail: any = getUserDetails();
	const [checkinSettingList, setCheckinSettingList] = React.useState<any>([]);
	const { enqueueSnackbar } = useSnackbar();
	const [selectedTab, setSelectedTab] = React.useState<Number>(2);

	const [pagingInfo, setPagingInfo] = useState<any>({
		pageIndex: 1,
		pageSize: 10,
		totalPages: 1,
		totalRecords: 0,
	});
	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	useEffect(() => {
		checkinSettingData();
	}, []);

	const checkinSettingData = async (pageIndex = 1, pageSize = 10) => {
		const response: any = await props.getCheckInSettingList(
			`employeeId=${userDetail.employeeId}&pageIndex=${pageIndex}&pageSize=${pageSize}`
		);
		if (Boolean(response) && response.data.status === 200) {
			setPagingInfo(response.data.pagingInfo);
			if (response.data.pagingInfo?.pageIndex === 1) {
				setSelectedTab(response.data.entity.checkInVisibilty || 2);
				setCheckinSettingList(response.data.entity.employeeCheckInVisibles);
			} else {
				if (response.data.entity.employeeCheckInVisibles && response.data.pagingInfo?.pageIndex > 1) {
					setCheckinSettingList([...checkinSettingList, ...response.data.entity.employeeCheckInVisibles]);
				} else if (
					response.data.entity.employeeCheckInVisibles === null ||
					response.data.entity.employeeCheckInVisibles.length === 0
				) {
					setCheckinSettingList([]);
				}
			}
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
			employeeIds: [],
			checkInVisibilty: selectedTab,
		};
		let list: any[] = checkinSettingList.forEach((data: any) => {
			if (data.isNew) {
				postData.employeeIds.push({ employeeId: data.employeeId });
			}
		});
		const response: any = await props.saveCheckInSettingList(postData);
		if (Boolean(response) && response.data.status === 200) {
			checkinSettingData();
			setOpenSettingDrawer(false);
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(messages, {
				variant: 'success',
				autoHideDuration: 5000,
			});
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const handleSettingDrawerAction = (event: any, type: string) => {
		if (type === 'save') {
			saveCheckin();
		} else {
			setOpenSettingDrawer(false);
		}
	};

	const deleteCheckin = async (data: any) => {
		if (data.isNew) {
			let selectedIds = [...checkinSettingList];
			const index = selectedIds.findIndex((item) => item.employeeId === data.employeeId);
			if (index > -1) {
				selectedIds.splice(index, 1);
			}
			setCheckinSettingList(selectedIds);
			return;
		}
		const response: any = await props.deleteCheckInSettingList(`employeeId=${data.employeeId}`);
		if (Boolean(response) && response.data.status === 200) {
			checkinSettingData();
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(messages, {
				variant: 'success',
				autoHideDuration: 5000,
			});
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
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
							pagingInfo={pagingInfo}
							checkinSettingData={checkinSettingData}
							deleteCheckin={deleteCheckin}
							selectedTab={selectedTab}
							setSelectedTab={setSelectedTab}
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
