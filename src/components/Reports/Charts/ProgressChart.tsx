import { Box, List, ListItem, Typography } from '@material-ui/core';
import * as React from 'react';
import Chart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';
import { IndividualIcon, KrsIcon, ObjIcon } from '../svg/CommonSvgIcon';

const ProgressChart: React.FC<any> = (props: any) => {
	const option = {
		chart: {
			height: 138,
			type: 'radialBar',
		},
		plotOptions: {
			radialBar: {
				hollow: {
					size: '70%',
				},
			},
		},

		labels: ['Cricket'],
	};
	const series = [70];
	const { t } = useTranslation();
	return (
		<Box className='org-radial-report'>
			<Typography variant='h4'>{'Infopro Learning'}</Typography>
			<Chart options={option} series={series} type='radialBar' width={138} height={138} />
			<Box className='org-okr-count'>
				<List className='' disablePadding>
					<ListItem className='okr-count'>
						<Typography variant='body2'>
							<ObjIcon /> 5 {t('objectives')}
						</Typography>
					</ListItem>
					<ListItem className='kr-count'>
						<Typography variant='body2'>
							<KrsIcon /> 18 {t('keyResults')}
						</Typography>
					</ListItem>
					<ListItem className='member-count'>
						<Typography variant='body2'>
							<IndividualIcon /> 6
						</Typography>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};

export default ProgressChart;
