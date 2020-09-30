/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, Fragment, useEffect } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { OkrDetailPdf } from "./OkrDetailPdf";
import { Button } from '@material-ui/core';
import {
	DownloadIcon
} from '../../config/svg/MyGoalSvg';
import LinearLoader from "../Common/Loader";

export default function OkrDownload(props) {
    const textInput = useRef();
    const [okrDetail, setOkrDetail] = useState(props.data);
    const [show, setHide] = useState(false);
    const [loader, setLoader] = useState(false);
    const { userDetail, cycleId, currentYear } = props;

    console.log('okrDetail', okrDetail);

    useEffect(() => {
        return () => {
            clearTimeout()
        }
    }, [])

    const downloadPdf = () => {
        setLoader(true);
        setHide(true);
        setTimeout(() => { textInput.current.click(); setLoader(false) }, 500)
    }

    return (
        <Fragment>
            {loader && <LinearLoader />}
            <Fragment>
                <Button className="import-btn downloadpdf-btn unlock-me-tour-step9" onClick={() => downloadPdf()}>
                    <DownloadIcon />
                </Button>
                {show && <PDFDownloadLink
                    document={okrDetail && <OkrDetailPdf data={okrDetail} userDetail={userDetail} />}
                    fileName={userDetail && `${userDetail.firstName}_${userDetail.lastName}_Q${cycleId}_${currentYear}.pdf`}
                    className="hidden"
                >
                    <Button className="import-btn downloadpdf-btn" ref={textInput}>
                        <DownloadIcon />
                    </Button>
                </PDFDownloadLink>}
            </Fragment>
        </Fragment>
    );
}