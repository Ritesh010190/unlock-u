import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Organizations from '../Admin/Organizations';
import TestChart from './d3OrgChart/TestChart';
import dummyJson from './DummyData.json';
import flatJson from './FlatChart.json';

export const Poc1Chart = (props) => {
	const { t } = useTranslation();
	const [type, setType] = useState(1);
	const [chartData, setChartData] = useState([]);

	useEffect(() => {
		setChartData(flatJson);
	}, []);
	return (
		<>
			{chartData.length > 0 && (
				<TestChart
					{...props}
					type={type}
					setType={setType}
					openAll={true}
					tabSelected={6}
					completeChartData={chartData}
					organizationList={chartData}
					t={t}
				/>
			)}
		</>
	);
};
