import { Avatar, Box } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { getUserName } from '../../../config/utils';
import { ReportsGaugeChart } from '../../Reports/HighchartReports/ReportsGaugeChart';
import { Enums } from '../../../config/enums';

export const UserSnapshot = (props: any) => {
	const { user, isTeamAssessment } = props;

	useEffect(() => {
		// Call snapshot API
	}, []);

	return (
		<>
			{isTeamAssessment && (
				<Box>
					{user?.imagePath ? (
						<Box>
							<Avatar src={user.imagePath} />
							{`${user.firstName} ${user.lastName}`}
						</Box>
					) : (
						<Box>
							<Avatar>
								{getUserName({
									fullName: '',
									firstName: user?.firstName,
									lastName: user?.lastName,
								})}
							</Avatar>
							{`${user.firstName} ${user.lastName}`}
						</Box>
					)}
				</Box>
			)}

			<Box>
				<Box>Q4, 2022</Box>
				<Box display={'flex'} className='chartContainer'>
					<Box>
						<ReportsGaugeChart
							isOrgReport={true}
							// progress={orgData?.entity?.teamProgress}
							// memberCount={orgData?.entity?.memberCount}
							// okrCount={orgData?.entity?.okrCount}
							// krCount={orgData?.entity?.krCount}
							opacity={0.5}
							radialCount={Enums.ONE}
							colors={['#E3E0AF']}
							labels={['Performance']}
							chartHight={'140'}
							paneBackgroundColor={'rgba(244, 241, 248, 0.5)'}
						/>
					</Box>
				</Box>
			</Box>
		</>
	);
};
