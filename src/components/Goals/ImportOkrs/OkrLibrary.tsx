import React, { useEffect } from 'react';
import { Typography } from '@material-ui/core';

export const OkrLibrary: React.FC<any> = (props) => {
	const { t } = props;

	useEffect(() => {
		props.getOkrImport();
	}, []);

	return <Typography>
		<ul>
			{props.okrImportData?.importLibraryCategoryResponse?.map((libraryData: any) =>
				<li>
					<Typography>{libraryData.name}</Typography>
					<ul>
						{libraryData.importLibrarySubcategoryResponse.map((librarySubData: any) =>
							<li>
								<Typography>{librarySubData.name}</Typography>
								<ul>
									{librarySubData.importLibraryOkrResponse.map((libraryOkrData: any) =>
										<li>
											<Typography>{libraryOkrData.okrName}</Typography>
											<ul>
												{libraryOkrData.importLibrarykrResponse.map((libraryKrData: any) =>
													<li>
														<Typography>{libraryKrData.krName}</Typography>
													</li>
												)}
											</ul>
										</li>
									)}
								</ul>
							</li>
						)}
					</ul>
				</li>
			)}
		</ul>
	</Typography>;
};
