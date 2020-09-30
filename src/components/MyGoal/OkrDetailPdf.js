import React, { Fragment } from "react";
import {
    Page,
    Text,
    View,
    Image,
    Document,
    StyleSheet
} from "@react-pdf/renderer";
//import moment from "moment";
import OKR_LOGO from '../../images/Unlock-OKR-Logo.png';
import USER_IMAGE from '../../images/pdf-user.png';
import { getQuarterStartEnd, createUUID } from '../../config/utils';

const styles = StyleSheet.create({
    page: {
        backgroundColor: "#F4F4F4",
        paddingTop: 30,
        paddingBottom: 60,
        paddingHorizontal: 0,
    },
    text1: {
        fontSize: 12
    },
    text2: {
        fontWeight: "semibold",
        fontSize: 14
    },
    text3: {
        fontWeight: "semiBold",
        fontSize: 13
    },
    flex_content: {
        display: 'flex',
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "center"
    },
    header: {
        backgroundColor: '#F4F4F4',
        paddingTop: 0,
        paddingBottom: 10,
        paddingLeft: 16,
        paddingRight: 16
    },
    header_top: {
        display: 'flex',
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "center",
        paddingBottom: 16
    },
    okr_logo: {
        width: 122,
        height: 32
    },
    okr_period: {
        display: "flex",
        justifyContent: "flex-end",
        fontSize: 14,
        fontWeight: "bold"
    },
    header_bottom: {
        paddingBottom: 20,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    profile_details: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    user_image: {
        width: 80,
        height: 80,
        borderRadius: 80,
        marginRight: 10
    },
    user_name: {
        fontWeight: "bold",
        fontSize: 18,
        color: "#292929",
        paddingBottom: 5
    },
    okr_avg_score: {
        width: 90,
        height: 90,
        backgroundColor: "#ffffff",
        borderRadius: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    avg_score: {
        fontWeight: "bold",
        fontSize: 28,
        color: "#6A00FF"
    },
    sub_header: {
        padding: 16,
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    pdf_content: {
        padding: 16,
    },
    okr_details: {
        paddingBottom: 10
    },
    okr_details_head: {
        paddingBottom: 10,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    okr_details_list: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "#DADADA",
        borderRadius: 5,
        marginBottom: 10
    },
    list_top: {
        padding: 10,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: 1,
        borderStyle: "solid",
        borderColor: "#DADADA",
        backgroundColor: '#e2e2f5'
    },
    button: {
        backgroundColor: "#6a00ff",
        color: "#ffffff",
        paddingLeft: 12,
        paddingRight: 12,
        paddingBottom: 5,
        paddingTop: 5,
        borderRadius: 5,
        fontSize: 12
    },
    list_bottom: {
        padding: 12
    },
    list_content: {
        paddingTop: 5,
        paddingBottom: 5,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    obj_title: {
        maxWidth: "80%",
        fontWeight: "semiBold",
        fontSize: 13
    },
    key_title: {
        maxWidth: "80%",
        fontSize: 12
    },
    obj_score: {
        width: 60,
        fontSize: 12,
        fontWeight: "semibold",
        display: "flex",
        justifyContent: "flex-end",
        textAlign: "right"
    },
    key_score: {
        width: 60,
        fontSize: 12,
        display: "flex",
        justifyContent: "flex-end",
        textAlign: "right"
    }
});

export function OkrDetailPdf(props) {
    const userData = props.data;
    const userDetail = props.userDetail;
    let { quarter, currentYear } = getQuarterStartEnd();

    return (
        <Fragment>
            {userData &&
                <Document>
                    <Page size="A4" style={styles.page} wrap>
                        <View style={styles.header}>
                            <View style={styles.header_top}>
                                <Image
                                    style={styles.okr_logo}
                                    source={OKR_LOGO}
                                />
                                <Text style={styles.okr_period}>OKR {userData.okrPeriod ? userData.okrPeriod : 'Q' + quarter + ' ' + currentYear}</Text>
                            </View>
                            <View style={styles.header_bottom}>
                                <View style={styles.profile_details}>
                                    {/* {userDetail.imagePath && userDetail.imagePath !== null && userDetail.imagePath.trim() !== '' ?
                                        <Image
                                            style={styles.user_image}
                                            source={`data:image/png;base64, ${userDetail.imagePath.trim()}`}
                                        />
                                        :
                                        <Image
                                            style={styles.user_image}
                                            source={USER_IMAGE}
                                        />
                                    } */}
                                    <Image
                                            style={styles.user_image}
                                            source={USER_IMAGE}
                                        />
                                    <View style={styles.profile_info}>
                                        <Text style={styles.user_name}>{userDetail.firstName} {userDetail.lastName}</Text>
                                        <Text style={styles.text1}>{userData.competencyName}</Text>
                                        <Text style={styles.text1}>Empl ID: {userDetail.employeeId} | {userData.grade}</Text>
                                        <Text style={styles.text1}>{userDetail.organizationName}</Text>
                                        <Text style={styles.text1}>{userDetail.emailId}</Text>
                                    </View>
                                </View>
                                <View style={styles.okr_avg_score}>
                                    <Text style={styles.avg_score}>25%</Text>
                                    {/* {userData.averageScore} */}
                                </View>
                            </View>
                        </View>
                        <View style={styles.sub_header}>
                            <Text style={styles.text2}>Objectives & Key Results</Text>
                        </View>

                        <View style={styles.pdf_content}>
                            <View style={styles.okr_details}>
                                <View style={styles.okr_details_head}>
                                    <Text style={styles.text2}>Aspirational OKRs {userData.okrPeriod ? userData.okrPeriod : 'Q' + quarter + ' ' + currentYear}</Text>
                                    <Text style={styles.button}>Score 25%</Text>
                                    {/* {userData.averageAspScore} */}
                                </View>

                                <OkrObjective data={userData.aspScoreCard} />
                            </View>
                            <View style={styles.okr_details}>
                                <View style={styles.okr_details_head}>
                                    <Text style={styles.text2}>Operational OKRs {userData.okrPeriod ? userData.okrPeriod : 'Q' + quarter + ' ' + currentYear}</Text>
                                    <Text style={styles.button}>Score 25%</Text>
                                    {/* {userData.averageOppScore} */}
                                </View>

                                <OkrObjective data={userData.oprScoreCard} />
                            </View>
                        </View>
                    </Page>
                </Document>

            }
        </Fragment>
    );
}

export function OkrObjective(props) {
    return (
        <View>
            {
                props.data && props.data.map((a, idx) => {
                    return (
                        <View style={styles.okr_details_list} key={createUUID()}>
                            <View style={styles.list_top}>
                                <Text style={styles.obj_title}>{a.okrObjective}</Text>
                                <Text style={styles.obj_score}>{a.objAvgScore}%</Text>
                            </View>
                            <OkrKeyResult data={a.scoreCardKeys} />
                        </View>
                    );
                })
            }
        </View>
    );
}
export function OkrKeyResult(props) {
    return (
        <View style={styles.list_bottom}>
            {
                props.data && props.data.map((a, idx) => {
                    return (
                        <View style={styles.list_content} key={createUUID()}>
                            <Text style={styles.key_title}>{a.keyDesc}</Text>
                            <Text style={styles.key_score}>{a.score}%</Text>
                        </View>
                    );
                })
            }
        </View>
    );
}