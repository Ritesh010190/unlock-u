import React from 'react';

export default function LinearLoader(props: any) {
	const { data } = props;
	const [progress, setProgress] = React.useState(0);

	React.useEffect(() => {
		const timer = setInterval(() => {
			setProgress((oldProgress) => {
				if (oldProgress === 100) return 0;
				const diff = Math.random() * 1;
				return Math.min(oldProgress + diff, data ? 100 : 95);
			});
		}, 500);
		return () => clearInterval(timer);
	}, [data]);

	return (
		<div className='w-full' id='loader-bar'>
			<div className='h-1 w-full bg-gray-200 rounded overflow-hidden'>
				<div
					className='h-full bg-okr-primary transition-all duration-500 ease-linear'
					style={{ width: `${progress}%` }}
				/>
			</div>
		</div>
	);
}
