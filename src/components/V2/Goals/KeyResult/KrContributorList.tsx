import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { getMonthDate } from '../../../../config/utils';
import { NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';

export const KrContributorList: React.FC<any> = (props) => {
	const { t, keyData, keyAttribute, contributorDetails, objectiveEndDate, getCurrencyIcon } = props;
	const getMetricCurrencyIcon = (item: any) => {
		let component: React.ReactNode = <></>;
		if (item.currencyName) {
			component = (
				<>
					{getCurrencyIcon(item.currencyName)}
					{`${item.currentValue}/`}
					{getCurrencyIcon(item.currencyName)}
					{`${item.targetValue}`}
				</>
			);
		} else if (item.metricName) {
			if (item.metricName === 'Percentage') {
				component = (
					<>
						{item.currentValue}
						<PercentageIcon />
						{`/${item.targetValue}`}
						<PercentageIcon />
					</>
				);
			} else if (item.metricName === 'Numbers') {
				component = (
					<>
						<NumbersIcon />
						{` ${item.currentValue}/${item.targetValue}`}
					</>
				);
			}
		}

		return component;
	};

	return (
		<Box>
			{contributorDetails && contributorDetails.length ? (
				<Box className='comments-zoom-out' style={{ cursor: 'pointer' }} onClick={() => {}}>
					<Box display='flex' justifyContent='space-between' alignItems='center' style={{ padding: '.6em' }}>
						<Typography variant='body2'>{t('nameLabel')}</Typography>
						<Typography variant='body2'>{t('currentTarget')}</Typography>
						<Typography variant='body2'>{t('commonDueDate')}</Typography>
						<Typography variant='body2'>{t('acceptance')}</Typography>
						<Typography variant='body2'>{''}</Typography>
					</Box>
					{contributorDetails.length ? (
						contributorDetails.map((item: any) => (
							<Box
								key={item.employeeId}
								display='flex'
								justifyContent='space-between'
								alignItems='center'
								style={{ padding: '.6em' }}
							>
								<Box display='flex'>
									<UserAvatarGroup
										contributorDetails={[{ ...item }]}
										avatarClassName=''
										isButtonVisible={false}
										isButtonDisable={true}
									/>
									<Box>
										<Typography variant='body2'>{`${item?.firstName} ${item?.lastName}`}</Typography>
										<Typography variant='body2'>{item.designation}</Typography>
									</Box>
								</Box>
								<Typography variant='body2'>{getMetricCurrencyIcon(item)}</Typography>
								<Typography variant='body2'>{getMonthDate(item?.dueDate || objectiveEndDate)}</Typography>
								<Typography variant='body2'>{item?.krStatusName}</Typography>
								<OKRButton disabled={true} icon={<DeleteIcon />} />
							</Box>
						))
					) : (
						<></>
					)}
				</Box>
			) : (
				<></>
			)}
		</Box>
	);
};
