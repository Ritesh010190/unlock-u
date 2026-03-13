import React from 'react';
import { NativeSkeleton as Skeleton, NativeAvatarGroup as AvatarGroup } from './utils/NativeMui';
import noRecordFound from '../../images/search-placeholder.svg';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { OKRButton } from './common/GoalsButton';
import { NewFilterIcon } from '../../config/svg/CommonSvgIcon';
import { DownArrowIcon } from '../../config/svg/ArrowSvg';

export const NoListFound: React.FC<any> = (props) => {
	const { showSkeleton } = props;
	const { t } = useTranslation();
	return (
		<div className='my-obj-listing pad-container'>
			{showSkeleton ? (
				<div className='my-obj-listing-content no-okr-listing'>
					<div className='okr-listing-head '>
						<div className='okr-listing-head-left'>
							<div className='expand-all'>
								<h2 className='sort-obj-title'>{t('OkrLabel')}</h2>
							</div>
						</div>
						<div className='okr-listing-head-right'>
							<OKRButton
								className={`list-filter-btn`}
								icon={<NewFilterIcon />}
								text={
									<span className='filter-txt'>
										{t('filterLabel')}
										{<DownArrowIcon />}
									</span>
								}
								id='dashboard-filter-btn'
							/>

							<button type='button' className={'add-btn'} id='cokr-bn'>
								<AddIconSvg />
							</button>
						</div>
					</div>
					<div className='my-obj-listing-inner'>
						<div className='okr-head'>
							<ul>
								<li className='okr-col1 okr-drag-wrap'>
									<div className='okr-objective'>
										<Skeleton width='85%' animation={false}>
											<span>.</span>
										</Skeleton>
										<Skeleton width='50%' animation={false}>
											<span>.</span>
										</Skeleton>
										<div className='okr-objective-bottom'>
											<Skeleton width='10%' animation={false}>
												<span>.</span>
											</Skeleton>
											<Skeleton width='5%' animation={false}>
												<span>.</span>
											</Skeleton>
											<Skeleton width='10%' animation={false}>
												<span>.</span>
											</Skeleton>
										</div>
									</div>
								</li>
								<li className='okr-col2'>
									<div className='okr-list-progressbar'>
										<div className='okr-list-progressbar-inner'>
											<div className='okr-list-progress-head'>
												<div className='contributor-avatar-section'>
													<Skeleton variant='circle' animation={false}>
														<div className='rounded-full contributor-owner' />
													</Skeleton>
												</div>
												<div className='progress-bar-section'>
													<div className='progress-slider'>
														<Skeleton width='100%' animation={false}>
															<span>.</span>
														</Skeleton>
													</div>
													<div className='progress-time'>
														<Skeleton variant='circle' animation={false}>
															<div className='rounded-full' />
														</Skeleton>
													</div>
												</div>
											</div>
										</div>
									</div>
									{/* <div className='contributors'>
										<div className='contributors-avatar-group'>
											<Skeleton variant='circle' animation={false}>
												<div className='rounded-full contributor-owner' />
											</Skeleton>
											<AvatarGroup max={3} className='contributor-list'>
												<Skeleton variant='circle' animation={false}>
													<div className='rounded-full' />
												</Skeleton>
												<Skeleton variant='circle' animation={false}>
													<div className='rounded-full' />
												</Skeleton>
												<Skeleton variant='circle' animation={false}>
													<div className='rounded-full' />
												</Skeleton>
											</AvatarGroup>
										</div>
										<Skeleton variant='circle' width={30} height={30} animation={false}>
											<button type='button' className='add-btn2'></button>
										</Skeleton>
									</div> */}
								</li>
							</ul>
						</div>
					</div>
				</div>
			) : (
				<div className='flex justify-center'>
					<div className='no-record-message text-center'>
						<h2>{t('NoRecord')}</h2>
						<span>{t('allDone')}</span>
						{/* <span>{t('noOkr')}</span> */}
						<AnimatedIcon
							className='no-record-img'
							width='500'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={noRecordFound}
						/>
					</div>
				</div>
			)}
		</div>
	);
};
