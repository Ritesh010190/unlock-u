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
		<Box className='response-log-area'>
			<List disablePadding>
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
										<Typography variant='h4' className='font-weight-normal'>
											{item.firstName} {item.lastName}
										</Typography>
									</Box>
								</Box>
								<Box className='response-details'>
									<Box className='response-created-on'>
										<Typography variant='subtitle1' className='font-weight-normal'>
											{getTime(item.createdOn)}
										</Typography>
									</Box>
									<Box className='response-type-box'>
										<Typography variant='subtitle1' className='font-weight-normal'>
											Details:
										</Typography>
										<Box
											className='response-type-content'
											dangerouslySetInnerHTML={{
												__html: item.description || '',
											}}
										>
											Lorem ipsum dolor sit amet
										</Box>
									</Box>
								</Box>
							</ListItem>
						);
					})
				) : (
					<></>
				)}
			</List>
			<List disablePadding>
				<ListItem>
					<Box className='user-info v-center'>
						<Box className='user-img'>
							<Avatar className='avatar-default'>RS</Avatar>
						</Box>
						<Box className='user-info-details'>
							<Typography variant='h4' className='font-weight-normal'>
								Ritesh Shrivastava
							</Typography>
						</Box>
					</Box>
					<Box className='response-details'>
						<Box className='response-created-on'>
							<Typography variant='subtitle1' className='font-weight-normal'>
								Updated few seconds ago
							</Typography>
						</Box>
						<Box className='response-type-box'>
							<Typography variant='subtitle1' className='font-weight-normal'>
								Target:
							</Typography>
							<Box className='response-type-content'>50</Box>
						</Box>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='user-info v-center'>
						<Box className='user-img'>
							<Avatar className='avatar-default'>RS</Avatar>
						</Box>
						<Box className='user-info-details'>
							<Typography variant='h4' className='font-weight-normal'>
								Ritesh Shrivastava
							</Typography>
						</Box>
					</Box>
					<Box className='response-details'>
						<Box className='response-created-on'>
							<Typography variant='subtitle1' className='font-weight-normal'>
								Updated few seconds ago
							</Typography>
						</Box>
						<Box className='response-type-box'>
							<Typography variant='subtitle1' className='font-weight-normal'>
								Date:
							</Typography>
							<Box className='response-type-content'>May 1, 2025</Box>
						</Box>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='user-info v-center'>
						<Box className='user-img'>
							<Avatar className='avatar-default'>RS</Avatar>
						</Box>
						<Box className='user-info-details'>
							<Typography variant='h4' className='font-weight-normal'>
								Ritesh Shrivastava
							</Typography>
						</Box>
					</Box>
					<Box className='response-details'>
						<Box className='response-created-on'>
							<Typography variant='subtitle1' className='font-weight-normal'>
								Updated few seconds ago
							</Typography>
						</Box>
						<Box className='response-type-box'>
							<Box className='response-type-box-col'>
								<Typography variant='subtitle1' className='font-weight-normal'>
									Target:
								</Typography>
								<Box className='response-type-content'>50</Box>
							</Box>
							<Box className='response-type-box-col'>
								<Typography variant='subtitle1' className='font-weight-normal'>
									Date:
								</Typography>
								<Box className='response-type-content'>May 1, 2025</Box>
							</Box>
						</Box>
					</Box>
				</ListItem>
			</List>
		</Box>
	);
};
