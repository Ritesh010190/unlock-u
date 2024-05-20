import React, { useEffect, useRef, useState } from 'react';
import { Box, Link, List, ListItem, Tab, Tabs, Typography, Avatar } from '@material-ui/core';
import UploadIcon from '../../../images/upload-img-new.svg';
import { OKRButton } from '../../Common/OKRButton';
import { DeleteIcon, DownloadIcon } from '../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';
import { UploadDocuments } from '../../PerformanceDevelopment/Common/UploadDocuments';
import { getPerformanceGoalDocument, getPerformanceGoalResponseLog } from '../../../action/adminSettings';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../../config/enums';
import { getTime, getUserName } from '../../../config/utils';

export const GoalResponseLog: React.FC<any> = (props) => {
	const { performanceGoalsList } = props;
	const inputFileRef = useRef<HTMLInputElement>(null);
	const preventDefault = (event: any) => event.preventDefault();
	const dispatch = useDispatch();
	const [performanceGoalsResponse, setPerformanceGoalsResponse] = useState<any[]>([]);

	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
	useEffect(() => {
		responseLog();
	}, []);
	const responseLog = async () => {
		try {
			let requestParam: any = `performanceGoalLinkedFormDetailId=${props.kr.goalList.performanceGoalLinkedFormDetailId}&performanceGoalSetId=${performanceGoalsList?.performanceGoalSetId}`;
			const response: any = await dispatch(getPerformanceGoalResponseLog(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setPerformanceGoalsResponse(response?.data.entityList);
				//setLoader(false);
			} else {
				//setLoader(false);
			}
		} catch (error) {}
	};

	return (
		<Box className=''>
			{performanceGoalsResponse && performanceGoalsResponse?.length ? (
				performanceGoalsResponse?.map((item: any) => {
					return (
						<ListItem>
							<Box className='user-info v-center'>
								<Box className='user-img'>
									{item?.imagePath ? (
										<Avatar
											className='avatar-default'
											alt={`${item?.firstName} ${item?.lastName}`}
											src={item?.imagePath}
										/>
									) : (
										<Avatar className='avatar-default'>
											{getUserName({
												firstName: item?.firstName,
												lastName: item?.lastName,
												fullName: item?.fullname,
											})}
										</Avatar>
									)}
								</Box>
								<Box className='user-info-details'>
									<Typography variant='h4'>
										{item.firstName} {item.lastName}
									</Typography>
								</Box>
								<Box>
									<Typography variant='body2'>{getTime(item.createdOn)}</Typography>
								</Box>
							</Box>
							<Box
								dangerouslySetInnerHTML={{
									__html: item.description || '',
								}}
							></Box>
						</ListItem>
					);
				})
			) : (
				<></>
			)}
		</Box>
	);
};
