import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, List, ListItem, Tab, Tabs, Typography } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';
import { AlertInfoIcon } from '../../../../../config/svg/CommonSvg';

export const GoalSettingsPermissions: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	const [loader, setLoader] = useState<any>(false);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='additional-permissions-area'>
				<Box className='page-info-box'>
					<AlertInfoIcon />
					<List>
						<ListItem>
							<Typography variant='body2' className='font-weight-normal'>
								Reporting Managers, have default permission to modify responses, send back for reconsideration & approve
								the set goals of their Direct Reportee's.
							</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		</>
	);
};
