import { NativeTooltip as Tooltip } from '../utils/NativeMui';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

import NotesImg from '../../../images/no-direct-reportees.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { Enums } from '../../../config/enums';

export const MembersList: React.FC<any> = (props) => {
	const { directReportees, directReporteesLoaded, getUserName, handleUserClick } = props;
	const { t } = useTranslation();

	return (
		<div className='reportees-members'>
			<div className='reportees-members-inner'>
				{directReportees.directReports && directReportees.directReports.length > 0 && directReporteesLoaded && (
					<>
						<h5>{t('myTeamLabel')}</h5>

						<ul className='reportees-members-list'>
							{directReportees.directReports.map((item: any) => (
								<li
									className={item?.isSelected ? 'selected' : ''}
									key={item.employeeId}
									id={`member-list-${item.employeeId}`}
									onClick={() => handleUserClick(item, true)}
								>
									<div className='user-info user-info-ellipsis v-center'>
										<div className='user-img'>
											{item.imagePath && item.imagePath.trim() !== '' ? (
												<img className='user-avatar rounded-full' key={`user-avtar`} src={item.imagePath} alt='' />
											) : item.firstName ? (
												<span className='user-avatar rounded-full' key={`user-avtar`}>
													{getUserName(item)}
												</span>
											) : (
												<span className='user-avatar rounded-full' key={`user-avtar`}></span>
											)}
										</div>
										<div className='user-info-details'>
											<Tooltip
												arrow
												title={
													(item?.firstName + item?.lastName).length > 22 ? item?.firstName + ' ' + item?.lastName : ''
												}
											>
												<h4>{`${item.firstName} ${item.lastName}`} </h4>
											</Tooltip>
											{/* <Tooltip arrow title={item?.designation.length > 30 ? item.designation : ''}>
												<span>{item.designation}</span>
											</Tooltip> */}
										</div>
									</div>
									<div className='member-status'>
										{item.checkInStatus.map((item: any, index: number) => (
											<Tooltip
												key={index}
												arrow
												title={`${item.checkInStatus}`}
												//classes={{ popper: 'tooltip-layout-margin' }}
											>
												<span
													className={`week-status ${
														item.checkInStatusId === Enums.CHECKED_IN_MISSED
															? 'checked-in-missed'
															: item.checkInStatusId === Enums.NOT_YET_CHECKED_IN
															? 'not-yet-checked'
															: item.checkInStatusId === Enums.STATUS_CHECKED_ID
															? 'checked-in'
															: item.checkInStatusId === Enums.CHECKED_IN_NO_DATA
															? 'checked-no-data'
															: ''
													}`}
												></span>
											</Tooltip>
										))}
									</div>
								</li>
							))}
						</ul>
					</>
				)}
				{directReportees?.otherReports && directReportees?.otherReports?.length > 0 && directReporteesLoaded && (
					<>
						<div className='other-member-section'>
							<h5 className='other-member-head'>
								<span>{t('Other Member(s)')}</span>
							</h5>
						</div>

						<ul className='reportees-members-list'>
							{directReportees?.otherReports?.map((item: any) => (
								<li
									className={item?.isSelected ? 'selected' : ''}
									key={item.employeeId}
									id={`member-list-${item.employeeId}`}
									onClick={() => handleUserClick(item, true)}
								>
									<div className='user-info user-info-ellipsis v-center'>
										<div className='user-img'>
											{item.imagePath && item.imagePath.trim() !== '' ? (
												<img className='user-avatar rounded-full' key={`user-avtar`} src={item.imagePath} alt='' />
											) : item.firstName ? (
												<span className='user-avatar rounded-full' key={`user-avtar`}>
													{getUserName(item)}
												</span>
											) : (
												<span className='user-avatar rounded-full' key={`user-avtar`}></span>
											)}
										</div>
										<div className='user-info-details'>
											<Tooltip
												arrow
												title={
													(item?.firstName + item?.lastName).length > 22 ? item?.firstName + ' ' + item?.lastName : ''
												}
											>
												<h4>{`${item.firstName} ${item.lastName}`} </h4>
											</Tooltip>
											{/* <Tooltip arrow title={item?.designation.length > 30 ? item.designation : ''}>
												<span>{item.designation}</span>
											</Tooltip> */}
										</div>
									</div>
									<div className='member-status'>
										{item.checkInStatus.map((item: any, index: number) => (
											<Tooltip
												key={index}
												arrow
												title={`${item.checkInStatus}`}
												//classes={{ popper: 'tooltip-layout-margin' }}
											>
												<span
													className={`week-status ${
														item.checkInStatusId === Enums.CHECKED_IN_MISSED
															? 'checked-in-missed'
															: item.checkInStatusId === Enums.NOT_YET_CHECKED_IN
															? 'not-yet-checked'
															: item.checkInStatusId === Enums.STATUS_CHECKED_ID
															? 'checked-in'
															: item.checkInStatusId === Enums.CHECKED_IN_NO_DATA
															? 'checked-no-data'
															: ''
													}`}
												></span>
											</Tooltip>
										))}
									</div>
								</li>
							))}
						</ul>
					</>
				)}

				{directReporteesLoaded && !directReportees.directReports.length && !directReportees.otherReports.length && (
					<div className='no-record'>
						<h2>{t('checkinNoDirectReports')}</h2>
						<span>{t('checkinNoDirectReportsDes')}</span>
						<AnimatedIcon
							className='no-record-img'
							width={'300'}
							type='image/svg+xml'
							alt={'No Conversation Available'}
							imagePath={NotesImg}
						/>
					</div>
				)}
			</div>
		</div>
	);
};
