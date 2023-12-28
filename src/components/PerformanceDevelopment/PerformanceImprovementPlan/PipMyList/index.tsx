import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pipList.scss';
import { PipBlock } from './PipBlock';

export const PipMyList = (props: any) => {
	const { performanceData, setPerformanceData, handlePIPItemClick, headingLabel, showLoadMore, loadMore } = props;
	const { t } = useTranslation();
	return (
		<Box className='pip-main-content-section'>
			<Box className='pip-others-header'>
				{performanceData && performanceData.length ? (
					<Typography variant='h2'>
						{headingLabel}({performanceData.length})
					</Typography>
				) : (
					<></>
				)}
			</Box>
			<PipBlock
				performanceData={performanceData}
				setPerformanceData={setPerformanceData}
				handlePIPItemClick={handlePIPItemClick}
				showLoadMore={showLoadMore}
				loadMore={loadMore}
			/>
		</Box>
	);
};
