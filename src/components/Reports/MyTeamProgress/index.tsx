import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import { RadialChart } from '../Charts/RadialChart';
import { Line } from '../Charts/splineChart';
import { ReportsFilterIcon, ReportsTooltipIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import ReportFilter from '../Filters';

const MyTeamsProgress: React.FC<any> = (props: any) => {
    const { teamData } = props;
    const { t } = useTranslation();

    React.useEffect(() => {
        //Call Team data
    }, []);

    return (
        <>
            <Box className='reports-head'>
                <Box className='reports-head-left'>
                    <Typography variant='h2'>{t('myOkrProgressReportLabel')}</Typography>
                    <Tooltip title={'Test'} arrow>
                        <OKRButton icon={<ReportsTooltipIcon />} />
                    </Tooltip>
                </Box>
                <Box className='reports-head-right'>
                    <OKRButton icon={<ReportsFilterIcon />} text='Filters' />
                    <ReportFilter />
                </Box>
            </Box>
            <Box className='reports-card'>
                <Box>
                    <RadialChart />
                </Box>
                <Box>
                    <Line />
                </Box>
            </Box>
        </>
    );
}

export default MyTeamsProgress;