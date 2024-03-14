import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, FormLabel, Tooltip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, TeamUserIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { UserCirclePlaceholderIcon } from '../../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../../Common/OKRButton';

export const GoalCycleAssignUsers: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='default-assign'>
				<FormLabel id='set-a-duration' component='legend' className='custom-form-label'>
					<TeamUserIcon />
					{t('assigneUser')}
				</FormLabel>
				<Box className='default-assign-role'>
					<Box className='no-assign-role'>
						<UserCirclePlaceholderIcon />
						<Box className='helperText-bottom'>
							<OKRButton id='add-member' className={`add-btn2`} icon={<AddIconSvg />} />
						</Box>
					</Box>
					<Box className='list-assign-role all-emp'>
						<Box className='list-item'>
							<Chip label={<span>{'All Employee'}</span>} className={`default-chip-avatar default-chip`} />
						</Box>
						<OKRButton id='add-member' className='add-btn2' icon={<AddIconSvg />} />
					</Box>

					<Box className='list-assign-role'>
						<Box className='list-item'>
							<Tooltip arrow title={'Puja Kumari'}>
								<Chip
									avatar={
										<Avatar className='avatar-default' src=''>
											PK
										</Avatar>
									}
									label={
										<>
											<span>Puja Kumari</span>
										</>
									}
									className={`default-chip-avatar default-chip`}
								/>
							</Tooltip>
						</Box>

						<Box className='list-item'>
							<OKRButton className='btn-count' text={`+20`} />
						</Box>

						<OKRButton id='add-member' className='add-btn2' icon={<AddIconSvg />} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
