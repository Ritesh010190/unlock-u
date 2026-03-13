import * as React from 'react';
import { Fragment, useState } from 'react';
import { NativePopper, NativeTooltip } from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import { ProgressUpArrow } from '../../../config/svg/ArrowSvg';
import { RecentRedIcon } from '../../../config/svg/CommonSvg';
import { getUserName, getRandomColor, getRandomBackgroundColor } from '../../../config/utils';

const DeltaKrPopper: React.FC<any> = (props: any) => {
	const { recentContribution } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleClose = (event: any) => {
		event.preventDefault();
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const showDelta = (event: any) => {
		if (recentContribution?.contributorsRecentProgress.length !== 0) {
			setAnchorEl(event.currentTarget);
			setOpenFilter(true);
		}
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(() => {
		setAnchorEl(null);
		setOpenFilter(false);
	});

	return (
		<Fragment>
			<div className='delta-settings' onMouseLeave={handleClose} onMouseOver={showDelta}>
				{recentContribution?.recentContribution >= 0 ? <ProgressUpArrow /> : <RecentRedIcon />}
				<span className='MuiTypography-root MuiTypography-body2'>
					{recentContribution.recentContribution >= 0 ? (
						<span> {recentContribution.recentContribution}% </span>
					) : (
						<span className='red-text'> {recentContribution.recentContribution}% </span>
					)}
				</span>
			</div>
			<NativePopper
				className='okr-filter alignmentmap-filter-list deltaKr recent-contribution'
				open={openFilter}
				anchorEl={anchorEl}
				placement='bottom-end'
			>
				<div ref={clickAwayRef}>
					<div className='MuiPaper-root MuiPaper-elevation1'>
						<p className='MuiTypography-root MuiTypography-body1 recentContrib'>
							Recent Contributions by your Colleagues
						</p>
						<ul className='MuiList-root MuiList-padding'>
							{recentContribution?.contributorsRecentProgress.map((item: any, index: number) => (
								<li className='MuiListItem-root' key={index}>
									<div style={{ display: 'flex', alignItems: 'center' }} className='usersList'>
										<div className='userDetails'>
											{item.imagePath ? (
												<div className='MuiAvatar-root MuiAvatar-circular avatar-default'>
													<img
														alt={`${item.firstName} ${item.lastName}`}
														src={item.imagePath}
														className='MuiAvatar-img'
													/>
												</div>
											) : (
												<div
													className='MuiAvatar-root MuiAvatar-circular'
													style={{
														backgroundColor: getRandomBackgroundColor(item.backGroundColorCode),
														color: getRandomColor(item.colorCode),
													}}
												>
													{getUserName({ firstName: item.firstName, lastName: item.lastName, fullName: '' })}
												</div>
											)}
											<div className='employeeDetail'>
												<NativeTooltip title={`${item.firstName} ${item.lastName}`} arrow>
													<p className='MuiTypography-root MuiTypography-body1 detail name'>
														<span>{`${item.firstName} ${item.lastName}`}</span>
													</p>
												</NativeTooltip>
												<NativeTooltip title={`${item.designation}`} arrow>
													<p className='MuiTypography-root MuiTypography-body1 detail designaton'>
														<span>{`${item.designation}`}</span>
													</p>
												</NativeTooltip>
											</div>
										</div>
										<div className='scoreCount'>
											{item.contributorsContribution >= 0 ? <ProgressUpArrow /> : <RecentRedIcon />}
											{item.contributorsContribution >= 0 ? (
												<span> {item.contributorsContribution}% </span>
											) : (
												<span className='red-text'> {item.contributorsContribution}% </span>
											)}
										</div>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</NativePopper>
		</Fragment>
	);
};

export default DeltaKrPopper;
