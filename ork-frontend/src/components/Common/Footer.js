import React, { useEffect } from 'react';
import ProductFruits from 'react-product-fruits';
import { isTrialVersion } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';

export default function FooterComponent(props) {
	const [userInfo, setUserDetail] = React.useState({});
	const [isPFOpened, setIsPFOpened] = React.useState(false);
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');

	useEffect(() => {
		if (props.listOkrStatusSuccess === 'success') {
			const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
			setIsPFOpened(true);
			setUserDetail({ username: userDetail?.emailId });
		}
	}, [props.listOkrStatusSuccess]);

	return (
		<>
			{isTrialVersion() && isPFOpened && userInfo?.username && (
				<ProductFruits projectCode='0FTIwkDiujh1BC9I' language='en' {...userInfo} />
			)}
		</>
	);
}
