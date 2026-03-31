import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { Autocomplete, Box, Button, Grid, Paper, TextField, Typography } from '@mui/material';
import { Formik, Form } from 'formik';
import { useLocation, useNavigate, useParams } from "react-router-dom";

function OperAssetForm() {
    // const { assetId: routerAssetId, pageType: routerPageType } = useParams();
    const { assetId, pageType } = useParams();
    const navigate = useNavigate();
    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));
    const location = useLocation();

    const InitialData = [];

    // const [assetId, setAssetId] = useState(0);
    // const [pageType, setPageType] = useState("");

    const [initialValues, setInitialValues] = useState(InitialData);
    const [userComment, setUserComment] = useState("");
    const [assetStatusId, setAssetStatusId] = useState(0);
    const [currentAssetAdminId, setCurrentAssetAdminId] = useState(0);
    const [isShowApproval, setIsShowApproval] = useState(false);
    const [isShowApproved, setIsShowApproved] = useState(false);

    const [assetDeviceType, setAssetDeviceType] = useState('');
    const [assetLocation, setAssetLocation] = useState('');
    const [assetEmployeeWork, setAssetEmployeeWork] = useState('');
    const [assetLocationCategory, setAssetLocationCategory] = useState('');
    const [employeeWork, setEmployeeWork] = useState('');

    useEffect(() => {
        if (pageType) {
            if (pageType.toLowerCase().trimStart().trimEnd() === "approval") {
                setIsShowApproval(true);
            }
            if (pageType.toLowerCase().trimStart().trimEnd() === "approved") {
                setIsShowApproved(true);
            }
        }
    }, [pageType]);


    // useEffect(() => {
    //     if (!location.state?.fromSetupFieldReport) {
    //         navigate("/setupfieldreport");
    //     }
    // }, [location.state, navigate]);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        console.log('assetId', assetId);
        //if (assetId > 0)
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [assetId]);

    useEffect(() => {
        console.log("Current Admin Id updated:", currentAssetAdminId);

    }, [currentAssetAdminId, assetStatusId]);

    useEffect(() => {
        console.log(`assetStatusId: ${assetStatusId} and designation: ${designation}`);
        // 1- waiting for approval     4 - declined to approval      2 - WIP
        if ((assetStatusId === 1 || assetStatusId === 4) && designation.toLowerCase() === 'admin' && assetStatusId !== 2) {
            updateStatus(2, '-', '');
        }

        if (assetStatusId === 2 && designation.toLowerCase() === 'admin') {
            getCurrentAssetAdminId();
        }
    }, [assetStatusId, designation]);

    const fetchData = async () => {
        const endPoints = `${EndPoints.ADD_ASSET.GET_ASSET_FORM_BYID}`;
        axiosClient.post(endPoints, assetId)
            .then((res) => {
                // console.log('Data', res.data.data);
                // console.log('Data', res.data.asset);
                // console.log('Data', res.data.ew);

                const statusId = res.data.data?.asset_status;
                setAssetStatusId(statusId);

                let finalData = res.data.asset.map(item => ({
                    ...item,
                    value: item ? res.data.data[item.control_id] : ''
                }));
                finalData = finalData.sort((a, b) => a.row_numbers - b.row_numbers || a.column_numbers - b.column_numbers);
                // console.log('Final data:', finalData);
                setInitialValues(finalData);

                setAssetDeviceType(res.data.data.device_type);
                setAssetLocation(res.data.data.location);
                let EWId = res.data.data.employee_work;
                let ew = res.data.ew.find(x => x.id == EWId);
                let ewName = ew.type;
                // setAssetEmployeeWork(res.data.data.employee_work);
                setAssetEmployeeWork(ewName);
                setAssetLocationCategory(res.data.data.asset_location_category);
            })
            .catch((err) => console.error(err));

    };

    const handleBack = () => {
        navigate(`/setupfieldreport`);
    };

    const handleApprove = () => {
        if (userComment === '') {
            setSnackbar({
                open: true,
                message: 'Please Enter Comments',
                severity: "error",
            });
            return;
        }
        const userComments = `Admin Comment: ${userComment}`;
        updateStatus(6, userComments, '/assetqueue/approved');
    };

    const handleDeclined = () => {
        if (userComment === '') {
            setSnackbar({
                open: true,
                message: 'Please Enter Comments',
                severity: "error",
            });
            return;
        }
        const userComments = `Admin Comment: ${userComment}`;
        updateStatus(3, userComments, '/assetqueue/approval');
    };

    const handleModify = () => {
        navigate(`/assethome/${assetId}/editapproval`);
    };

    const getCurrentAssetAdminId = () => {
        const endPoints = `${EndPoints.ADD_ASSET.GET_ASSET_HISTORY_BYID}`;
        axiosClient.post(endPoints, assetId)
            .then((res) => {
                console.log('history data', res.data.data);
                // 2 - WIP
                const item = res.data.data
                    .filter(x => x.statusId === 2)
                    .sort((a, b) => b.his_id - a.his_id)[0] || null;
                let adminId = parseInt(item?.last_update_id);
                setCurrentAssetAdminId(adminId);
            })
            .catch((err) => console.error(err));
    };

    const updateStatus = (statusId, userComments, redirectUrl) => {
        const endPoints = `${EndPoints.ADD_ASSET.UPDATE_STATUS_ASSET}`;
        setAssetStatusId(statusId);
        const payload = {
            assetId: assetId,
            assetStatusId: statusId,
            userComment: userComments,
            updatedUserId: user_id,
            updatedLoginId: login_id,
            updatedOn: new Date()
        }
        console.log('update status', payload);
        axiosClient.post(endPoints, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    if (redirectUrl !== '')
                        navigate(redirectUrl);
                }
            })
            .catch((err) => console.error(err));
    };

    return (
        <div>
            <Box sx={{ p: 2 }}>
                <Formik initialValues={initialValues} enableReinitialize >
                    {/* onSubmit={onSubmit} */}
                    {formik => (
                        <Form >
                            <br />
                            <Grid container spacing={2} sx={{ fontSize: "0.75rem" }}>
                                <Grid size={4} sx={{ borderRight: '1px solid #F0F0F0', fontSize: 'inherit' }}>
                                    {/* <label>Device Type</label>: <label><strong>{assetDeviceType}</strong></label> */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', fontSize: 'inherit', p: '0.15' }}>

                                        <Typography sx={{ width: 175, textAlign: 'left', fontSize: 'inherit' }}>
                                            Device Type
                                        </Typography>

                                        <Typography sx={{ mx: 1, textAlign: 'center', fontSize: 'inherit' }}>
                                            :
                                        </Typography>

                                        <Typography fontWeight="bold" sx={{ textAlign: 'right', fontWeight: 'bold', fontSize: 'inherit' }}>
                                            {assetDeviceType}
                                        </Typography>

                                    </Box>
                                </Grid>
                                <Grid size={4} sx={{ borderRight: '1px solid #F0F0F0' }}>
                                    {/* <label>Location</label>: <label><strong>{assetLocation}</strong></label> */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', p: '0.15' }}>

                                        <Typography sx={{ width: 175, textAlign: 'left', fontSize: 'inherit' }}>
                                            Location
                                        </Typography>

                                        <Typography sx={{ mx: 1, textAlign: 'center', fontSize: 'inherit' }}>
                                            :
                                        </Typography>

                                        <Typography fontWeight="bold" sx={{ textAlign: 'right', fontSize: 'inherit' }}>
                                            {assetLocation}
                                        </Typography>

                                    </Box>
                                </Grid>
                                <Grid size={4} sx={{ borderRight: '1px solid #F0F0F0' }}>
                                    {/* <label>Employee Work</label>: <label><strong>{assetEmployeeWork}</strong></label> */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', p: '0.15' }}>

                                        <Typography sx={{ width: 175, textAlign: 'left', fontSize: 'inherit' }}>
                                            Employee work
                                        </Typography>

                                        <Typography sx={{ mx: 1, textAlign: 'center', fontSize: 'inherit' }}>
                                            :
                                        </Typography>

                                        <Typography fontWeight="bold" sx={{ textAlign: 'right', fontSize: 'inherit' }}>
                                            {assetEmployeeWork}
                                        </Typography>

                                    </Box>
                                </Grid>
                                <Grid size={4} sx={{ borderRight: '1px solid #F0F0F0' }}>
                                    {/* <label>Location Category </label>: <label><strong>{assetLocationCategory}</strong></label> */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', p: '0.15' }}>

                                        <Typography sx={{ width: 175, textAlign: 'left', fontSize: 'inherit' }}>
                                            Employee work
                                        </Typography>

                                        <Typography sx={{ mx: 1, textAlign: 'center', fontSize: 'inherit' }}>
                                            :
                                        </Typography>

                                        <Typography fontWeight="bold" sx={{ textAlign: 'right', fontSize: 'inherit' }}>
                                            {assetEmployeeWork}
                                        </Typography>

                                    </Box>
                                </Grid>
                                {initialValues && initialValues.map((asset, index) => {
                                    return (
                                        <Grid key={index} size={4} sx={{ borderRight: '1px solid #F0F0F0' }}>
                                            {/* <label>{asset.control_label}</label>: <label><strong>{asset.value}</strong></label> */}
                                            <Box sx={{ display: 'flex', alignItems: 'center', p: '0.15' }}>

                                                <Typography sx={{ width: 175, textAlign: 'left', fontSize: 'inherit' }}>
                                                    {asset.control_label}
                                                </Typography>

                                                <Typography sx={{ mx: 1, textAlign: 'center', fontSize: 'inherit' }}>
                                                    :
                                                </Typography>

                                                <Typography fontWeight="bold" sx={{ textAlign: 'right', fontSize: 'inherit' }}>
                                                    {asset.value ?? 'NA'}
                                                </Typography>

                                            </Box>
                                        </Grid>
                                    );
                                })}
                            </Grid>
                            {
                                // 3 - delined
                                (designation.toLowerCase() === 'admin') && isShowApproval && assetStatusId !== 3 &&
                                (currentAssetAdminId === user_id) &&
                                (
                                    <>
                                        <textarea
                                            rows={4}
                                            cols={40}
                                            value={userComment}
                                            onChange={(e) => setUserComment(e.target.value)}
                                        />
                                        <br></br>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <Button variant='contained' color='success' size='small' sx={{ textTransform: 'none' }} onClick={handleApprove} >
                                                Approve
                                            </Button>
                                            <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }} onClick={handleDeclined}  >
                                                Decline
                                            </Button>
                                        </Box>
                                    </>
                                )
                            }

                            {
                                (designation.toLowerCase() === 'admin' || designation.toLowerCase() === 'manager')
                                && isShowApproved && assetStatusId !== 3 &&
                                // currentAssetAdminId === user_id &&
                                (
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <Button variant='contained' color='success' size='small' sx={{ textTransform: 'none' }} onClick={handleModify}  >
                                            Modify
                                        </Button>
                                    </Box>
                                )
                            }
                        </Form>
                    )}
                </Formik>
            </Box>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div >
    );
}

export default OperAssetForm;