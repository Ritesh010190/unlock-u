import { Box, Button, IconButton, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import settingIcon from '../../../images/settingIcon.svg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';

export interface CompactStandaloneCardProps {}

const CompactStandaloneCard: React.FC<any> = (props: any) => {
	const {
		t,
		handleDeleteOkr,
		data,
		isLocked,
		currentUser,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
		setOpenDrawer,
		setModalProps,
	} = props;
	const okr = data.data;

	const handleAcceptDeclineClick = async (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		const krDetail = await props.getKrDetail(okr.objectiveId);
		if (krDetail.status === 200) {
			if (krDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
				setOpenDrawer({
					open: true,
					okr: krDetail.data.entity,
					kr: {},
					type: type,
					KRType: 'Standalone',
				});
			} else {
				setModalProps({
					open: true,
					type: 'AcceptKR',
					message: t('actionAlreadyTaken'),
					module: 'user',
					isCancel: true,
				});
			}
		}
	};
	return (
		<React.Fragment>
			<Box className='alignment-card compact-view compact-view-orphan'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						<IconButton className='connect-icon connect-icon-link'>
							<LinkIcon />
						</IconButton>
						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={krFlag} />
							</Box>
							<Box className='okr-after-edit'>
								{okr?.name.length > 80 ? (
									<Tooltip arrow title={okr?.name}>
										<Typography variant='h4' className='cardTitle'>
											{okr?.name.substring(0, 80)}...
										</Typography>
									</Tooltip>
								) : (
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								)}
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<Box className='progressChart'>
								<OkrProgressBar
									parentOkr={[]}
									okr={okr}
									type={'krAlignmentMap'}
									t={t}
									updateProgress={props.updateProgress}
									showEditLoader={() => {}}
									currentUser={currentUser}
									okrMasterData={props.okrMasterData}
								/>
							</Box>
							<OkrPopperMenu
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={3}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								KRType={'Standalone'}
								handleAcceptDeclineClick={handleAcceptDeclineClick}
								{...props}
								currentUser={currentUser}
								poperPlacement={'bottom-start'}
								poperContainer={false}
							/>
						</Box>
					</Box>
					<Box className='card-toggle'>
						{okr?.krStatusId === Enums.KR_STATUS_PENDING && (
							<Box className='action-message-wrap'>
								<Box className='action-message'>
									<InfoIcon />
									<Typography variant='body2'>Action Required</Typography>
								</Box>

								<Box className='orphen-action-btn'>
									<OKRButton
										className='button-accept'
										text={'Accept'}
										handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
									/>
									<OKRButton
										className='button-decline'
										text={'Decline'}
										handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'decline', 'Standalone')}
									/>
								</Box>
							</Box>
						)}
						{okr?.krStatusId === Enums.KR_STATUS_ACCEPTED && (
							<List className='card-key-result'>
								<ListItem>
									<IndividualSmallIcon /> <Typography variant='body2'>{okr.okrViewContributors.length}</Typography>
								</ListItem>
							</List>
						)}
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default CompactStandaloneCard;
