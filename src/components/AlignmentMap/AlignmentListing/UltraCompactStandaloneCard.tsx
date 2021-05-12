import { Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import { Enums } from '../../../config/enums';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { getOkrProgressDetails } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';

export interface UltraCompactStandaloneCardProps {}

const UltraCompactStandaloneCard: React.FC<any> = (props: any) => {
	const { t, handleDeleteOkr, data, currentUser, setOpenDrawer, setModalProps } = props;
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
	const { color } = getOkrProgressDetails({
		value: okr.score || okr.krScore,
		dueDate: okr.dueDate || okr.krDueDate,
	});
	return (
		<React.Fragment>
			<Box
				className={
					okr?.krStatusId === Enums.KR_STATUS_PENDING
						? 'alignment-card ultra-compact-view ultra-view-orphan orphan-btn-active'
						: 'alignment-card ultra-compact-view ultra-view-orphan'
				}
			>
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
								<img src={krFlag} alt='Kr Flag' />
							</Box>
							<Box className='okr-after-edit'>
								{okr?.name.length > 20 ? (
									<Tooltip arrow title={okr?.name}>
										<Typography variant='h4' className='cardTitle'>
											{okr?.name.substring(0, 20)}...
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
							{okr?.krStatusId === Enums.KR_STATUS_PENDING && (
								<Box className='card-toggle'>
									<Box className='action-message-wrap'>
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
										<Box className='action-message'>
											<InfoIcon />
										</Box>
									</Box>
								</Box>
							)}
							{okr?.krStatusId === Enums.KR_STATUS_ACCEPTED && (
								<Box className='progressText'>
									<Typography variant='body1' style={{ color: color }}>
										{okr?.score}%
									</Typography>
								</Box>
							)}
							<OkrPopperMenu
								{...props}
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={3}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								KRType={'Standalone'}
								handleAcceptDeclineClick={handleAcceptDeclineClick}
								alignmentMap={true}
								currentUser={currentUser}
								poperPlacement={'bottom-start'}
								poperContainer={false}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default UltraCompactStandaloneCard;
