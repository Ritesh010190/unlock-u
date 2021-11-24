import { Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, InfoIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import { Enums } from '../../../config/enums';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { getOkrProgressDetails } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { ListTooltip } from '../../OkrAction/ListTooltip';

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
						: 'alignment-card ultra-compact-view ultra-view-orphan '
				}
			>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						{/*{okr?.isContributorExist === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						<IconButton className='connect-icon connect-icon-link'>
							<LinkIcon />
						</IconButton>*/}
						<Box className='cardHeader-col1'>
							<Box className='okr-nature-type-tag'>
								<Typography className='operational'>{t('operationalLevel')}</Typography>
								<Typography className='aspirational'>{t('aspirationalLevel')}</Typography>
							</Box>
							<Box display='flex'>
								<Box className='cardFlag'>
									<img src={krFlag} alt='Kr Flag' />
								</Box>
								<Box className='okr-after-edit'>
									<ListTooltip
										objName={okr?.name || ''}
										description={okr?.keyNotes || ''}
										alignmentMapDescription={true}
										characterCount={18}
										titleClassName={'cardTitle'}
										diagramInstance={props.diagramInstance}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							{!currentUser && okr?.krStatusId === Enums.KR_STATUS_PENDING && (
								<Box className='card-toggle'>
									<Box className='action-message-wrap'>
										<Box className='orphen-action-btn'>
											<OKRButton
												className='button-accept'
												text={t('acceptLabel')}
												handleClick={() => handleAcceptDeclineClick(true, okr, {}, 'accept', 'Standalone')}
											/>
											<OKRButton
												className='button-decline'
												text={t('decline')}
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
								//poperPlacement={'bottom-start'}
								poperContainer={false}
								diagramInstance={props.diagramInstance}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default UltraCompactStandaloneCard;
