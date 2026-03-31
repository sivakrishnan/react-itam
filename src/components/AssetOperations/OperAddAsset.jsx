import React, { useRef } from 'react';
import { useEffect, useState } from 'react';
import { Paper, Typography, Box } from '@mui/material';
import { Autocomplete, Button, Grid, TextField } from '@mui/material';
import axiosClient from '../Common/AxiosClient';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { Formik, Form } from 'formik';
import { EndPoints } from "../Common/EndPoints";
import ControlMapper from '../FormControls/ControlMapper';
import * as Yup from 'yup';
import { getValidationSchema } from './OperAddAssetValidationSchema';
import { useLocation, useNavigate, useParams } from "react-router-dom";

function OperAddAsset() {

    const { assetId = "0" } = useParams();
    const navigate = useNavigate();
    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));

    const wfhHideControl = ['asset_specific_location', 'asset_location_type', 'asset_location_category'];
    const nonWFHHideControl = ['employee_email'];

    const InitialData = {
        id: 0,

        employee_work: null,
        device_type: null,
        location: null,

        asset_location_category: null,
        asset_location_type: null,
        asset_specific_location: null,
        area: null,
        make_type: null,
        model_type: null,
        network_equiment: null,
        status: null,
        team: null,
        vendor_name: null,
        warranty_status: null,
        hard_disc_count_1: null,
        hard_disc_count_2: null,
        hard_disc_count_3: null,
        hard_disc_count_4: null,
        hard_disc_count_5: null,
        hard_disc_count_6: null,
        hard_disc_count_7: null,
        hard_disc_count_8: null,
        hard_disc_count_9: null,
        hard_disc_count_10: null,
        ram_slot_1: null,
        ram_slot_2: null,
        ram_slot_3: null,
        ram_slot_4: null,
        ram_slot_5: null,
        ram_slot_6: null,
        ram_slot_7: null,
        ram_slot_8: null,
        ram_slot_9: null,
        ram_slot_10: null,
        mac_id: null,
        user: null,
        department: null,
        cpu: null,
        ownership: null,
        image_version: null,
        ip_address: null,
        imei_number: null,
        invoice_date: null,
        serial_number: null,
        host_name: null,
        host_description: null,
        data_port: null,
        free_hdd_slot_1: null,
        free_hdd_slot_2: null,
        free_hdd_slot_3: null,
        free_hdd_slot_4: null,
        free_hdd_slot_5: null,
        free_hdd_slot_6: null,
        free_hdd_slot_7: null,
        free_hdd_slot_8: null,
        free_hdd_slot_9: null,
        free_hdd_slot_10: null,
        raid_info: null,
        available_space_details: null,
        usable_space_details: null,
        os_details: null,
        po_number: null,
        invoice_number: null,
        far_number: null,
        warranty_remaining_days: null,
        warranty_start_date: null,
        warranty_end_date: null,
        amc: null,
        amc_start_date: null,
        amc_end_date: null,
        amc_given_to: null,
        extension: null,
        display_name: null,
        rack_number: null,
        fiber_module: null,
        graphic_card: null,
        remarks: null,
        configuration_description: null,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),

        asset_id: null,
        asset_status: null,
        asset_modify: null,
        asset: null,
        asset_status_sub: null,
        network_equipment: null,
        hard_disk_size: null,
        hard_disc_count: null,
        work_station_number: null,
        monitor_1: null,
        admin_by: null,
        comment: null,
        employee_id: '',
        employee_email: null,

        component_name:null,

    };

    const InitialControl = [{
        control_asset_id: 0,
        row_numbers: 0,
        column_numbers: 0,
        control_id: '',
        control_name: '',
        is_enabled: true,
        control_label: '',
        initial_value: '',

        status: 1,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),
    }];

    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdowndEW, setDropdownEW] = useState([]);
    const [dropdownDT, setDropdownDT] = useState([]);
    const [dropdownLoc, setDropdownLoc] = useState([]);
    const [dropdownCategory, setDropdownCategory] = useState([]);
    const [initialControls, setInitialControls] = useState([]);

    const [selectedLocationId, setSelectedLocationId] = useState(0);
    const [selectedCategoryId, setSelectedCategoryId] = useState(0);
    const [selectedEmpWorkId, setSelectedEmpWorkId] = useState(0);
    const [selectedDeviceTypeId, setSelectedDeviceTypeId] = useState(0);

    const [availableControls, setAvailableControls] = useState('');
    const [isRequiredControls, setIsRequiredControls] = useState('');
    const [assetStatusId, setAssetStatusId] = useState(0);
    const [userComment, setUserComment] = useState("");

    const [isWFH, setIsWFH] = useState(false);



    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        fetchData();
        //console.log('data:', initialControls);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [assetId]);

    const fetchData = () => {
        axiosClient.post(EndPoints.ADD_ASSET.GET_ADD_ASSET_INITIAL_DROPDOWN)
            .then((res) => {
                setDropdownEW(res.data.data.lstEW);
                setDropdownDT(res.data.data.lstDT);
                setDropdownLoc(res.data.data.lstLoc);
            })
            .catch((err) => console.error(err));

        if (assetId > 0) {
            axiosClient.post(EndPoints.ADD_ASSET.GET_CONTROL_ONLOAD, assetId)
                .then((res) => {
                    let EWId = res.data.asset.assetData.employee_work;
                    let ew = res.data.ew.find(x => x.id == EWId);
                    console.log('ew', ew);
                    let ewName = ew.type;
                    // setAssetEmployeeWork(res.data.data.employee_work);
                    setInitialValues({ ...res.data.asset.assetData, employee_work: ewName });
                    setSelectedEmpWorkId(EWId)
                    const statusId = res.data.asset.assetData.asset_status;
                    setAssetStatusId(statusId);
                    //setInitialControls(res.data.data);
                    setAvailableControls(res.data.asset.availableControls);
                    setIsRequiredControls(res.data.asset.isRequiredControls);

                    let deviceType = res.data.asset.assetData.device_type;
                    let dt = res.data.dt.find(x => x.device_type == deviceType);
                    console.log('dt', dt);
                    setSelectedDeviceTypeId(dt.dev_id)

                    if (res.data.asset.assetData.employee_work === 4) {
                        setIsWFH(true);
                        setInitialControls(res.data.data.filter(
                            item => !wfhHideControl.includes(item.control_id)
                        )
                        );
                    } else {
                        setIsWFH(false);
                        setInitialControls(res.data.data.filter(
                            item => !nonWFHHideControl.includes(item.control_id)
                        ));
                    }
                })
                .catch((err) => console.error(err));
        }
    };

    const onSubmit = (values, { resetForm }) => {
        let apiEndPoint = '';
        if (assetId == 0) {
            apiEndPoint = EndPoints.ADD_ASSET.INSERT;
        }
        else {
            apiEndPoint = EndPoints.ADD_ASSET.UPDATE;
        }

        let assert_statusId = null;
        let comment = null;

        if (values.serial_number === null || values.serial_number === undefined || values.serial_number === '') {
            setSnackbar({
                open: true,
                message: 'Serial Number Can not be Empty. If Not Appear Please Map Againts Selected Device Type',
                severity: "error",
            });
            return;
        }


        if (designation.toLowerCase() === 'admin') {

            if (assetId > 0) {
                if (userComment === '') {
                    setSnackbar({
                        open: true,
                        message: 'Please Enter Comments',
                        severity: "error",
                    });
                    return;
                }
                comment = `Admin Comment: ${userComment}`;
            }

            if (assetId == 0) {
                comment = "Admin:Created Asset";
            }
            assert_statusId = 6;

        }
        if (designation.toLowerCase() === 'manager') {

            // from new to waiting for approval 1
            if (assetId == 0) {
                assert_statusId = 1;
                comment = "Manager:Created Asset";
            }

            if (assetId > 0) {
                if (userComment === '') {
                    setSnackbar({
                        open: true,
                        message: 'Please Enter Comments',
                        severity: "error",
                    });
                    return;
                }
                //from declined to Declined to approval
                if (initialValues.asset_status == 3) {
                    assert_statusId = 4;
                    comment = `Manager Comment: ${userComment}`;
                }
                //from approved to waiting for approval 1
                if (initialValues.asset_status == 6) {
                    assert_statusId = 1;
                    comment = `Manager Comment: ${userComment}`;
                }
            }

            let isAllow = confirm('Asset ID will be sent for approval. Do you wish to continue?');
            if (isAllow == false) {
                return;
            }
        }
        const payload = {
            ...values
            , employee_work: selectedEmpWorkId
            , asset_status: assert_statusId

            , created_id: assetId > 0 ? values.created_id : user_id
            , created_by: assetId > 0 ? values.created_by : login_id
            , created_on: assetId > 0 ? values.created_on : new Date()

            , last_update_id: user_id
            , last_update_by: login_id
            , last_update_on: new Date()

            , comment: comment
        };
        console.log('data:', payload);
        console.log('apiEndPoint:', apiEndPoint);
        axiosClient
            .post(apiEndPoint, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    resetForm();
                    //fetchData();
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
                    });

                    if (designation.toLowerCase() === 'admin') {

                        if (assetId > 0) {
                            if (designation.toLowerCase() === 'admin' && assetStatusId === 6) {
                                updateStatus(6, comment, '/assetqueue/approved');
                            }
                        }
                        navigate(`/assetqueue/approved`);
                    }

                    if (designation.toLowerCase() === 'manager') {
                        if (assetId > 0) {
                            if (designation.toLowerCase() === 'manager' && assetStatusId === 3) {
                                updateStatus(4, comment, '/assetqueue/approval');
                            }
                            if (designation.toLowerCase() === 'manager' && assetStatusId === 6) {
                                updateStatus(1, comment, '/assetqueue/approval');
                            }
                        }
                        navigate(`/assetqueue/approval`);
                    }
                }
            })
            .catch((err) => {
                console.error("Insert failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    // const onUpdate = () => {
    //     console.log('initialValues--->', initialValues);
    //     let apiEndPoint = '';

    //     apiEndPoint = EndPoints.ADD_ASSET.UPDATE;
    //     let assert_statusId = null;
    //     let comment = null;

    //     if (initialValues.serial_number === null || initialValues.serial_number === undefined || initialValues.serial_number === '') {
    //         setSnackbar({
    //             open: true,
    //             message: 'Serial Number Can not be Empty. If Not Appear Please Map Againts Selected Device Type',
    //             severity: "error",
    //         });
    //         return;
    //     }

    //     if (designation.toLowerCase() === 'admin') {

    //         if (assetId > 0) {
    //             comment = "Admin:Modified Asset";
    //         }

    //         if (assetId === 0) {
    //             comment = "Admin:Created Asset";
    //         }
    //         assert_statusId = 6;

    //     }
    //     if (designation.toLowerCase() === 'manager') {

    //         // from new to waiting for approval 1
    //         if (initialValues.asset_status == null && assetId === 0) {
    //             assert_statusId = 1;
    //             comment = "Manager:Created Asset";
    //         }

    //         if (assetId > 0) {
    //             //from declined to Declined to approval
    //             if (initialValues.asset_status == 3) {
    //                 assert_statusId = 4;
    //                 comment = `Manager Comment: ${userComment}`;
    //             }
    //             //from approved to waiting for approval 1
    //             if (initialValues.asset_status == 6) {
    //                 assert_statusId = 1;
    //                 comment = `Manager Comment: ${userComment}`;
    //             }
    //         }

    //         let isAllow = confirm('Asset ID will be sent for approval. Do you wish to continue?');
    //         if (isAllow == false) {
    //             return;
    //         }
    //     }
    //     const payload = {
    //         ...initialValues
    //         , employee_work: selectedEmpWorkId
    //         , asset_status: assert_statusId

    //         , created_id: assetId > 0 ? initialValues.created_id : user_id
    //         , created_by: assetId > 0 ? initialValues.created_by : login_id
    //         , created_on: assetId > 0 ? initialValues.created_on : new Date()

    //         , last_update_id: user_id
    //         , last_update_by: login_id
    //         , last_update_on: new Date()

    //         , comment: comment
    //     };
    //     console.log('data:', payload);
    //     axiosClient
    //         .post(apiEndPoint, payload)
    //         .then((res) => {
    //             if (res.data.isSuccess) {
    //                 resetForm();
    //                 //fetchData();
    //                 setSnackbar({
    //                     open: true,
    //                     message: res.data.resMsg,
    //                     severity: "success",
    //                 });

    //                 if (designation.toLowerCase() === 'admin')
    //                     navigate(`/assetqueue/approved`);
    //                 if (designation.toLowerCase() === 'manager')
    //                     navigate(`/assetqueue/approval`);
    //             }
    //         })
    //         .catch((err) => {
    //             console.error("Insert failed", err);
    //             setSnackbar({
    //                 open: true,
    //                 message: 'Error Occurred',
    //                 severity: "error",
    //             });
    //         });
    // }

    const handleChangeDeviceType = async (newValue) => {
        if (!newValue) return;

        try {
            setSelectedDeviceTypeId(newValue.id);
            axiosClient.post(EndPoints.ADD_ASSET.GET_CONTROL + '?id=' + newValue.id)
                .then((res) => {
                    //alert(isWFH);
                    // console.log('Controls:', res.data.data);
                    if (isWFH) {
                        setInitialControls(res.data.data.filter(
                            item => !wfhHideControl.includes(item.control_id)
                        )
                        );
                    }
                    else {
                        setInitialControls(res.data.data.filter(
                            item => !nonWFHHideControl.includes(item.control_id)
                        ));
                    }

                    setAvailableControls(res.data.asset?.availableControls);
                    setIsRequiredControls(res.data.asset?.isRequiredControls);
                })
                .catch((err) => console.error(err));
        } catch (error) {
            console.error("Error loading employees:", error);
        }
    };

    const handleChangeLocation = async (newValue) => {
        if (!newValue) return;

        try {
            setSelectedLocationId(newValue.id);
            fetchddlCategoryByLocId(newValue.id);
        } catch (error) {
            console.error("Error loading fetchddlCategoryByLocId:", error);
        }
    };

    const handleChangeEmployeeWork = async (newValue) => {
        if (!newValue) return;

        try {
            // alert(newValue.value);

            if (newValue.value.toLowerCase() === "wfh") {
                setIsWFH(true);
            }
            else {
                setIsWFH(false);
                setInitialValues({ ...initialValues, employee_id: null, employee_email: null });
            }
            setSelectedEmpWorkId(newValue.id);

            if (selectedDeviceTypeId > 0 && assetId > 0) {
                axiosClient.post(EndPoints.ADD_ASSET.GET_CONTROL + '?id=' + selectedDeviceTypeId)
                    .then((res) => {
                        //alert(isWFH);
                        // console.log('Controls:', res.data.data);
                        if (isWFH) {
                            setInitialControls(res.data.data.filter(
                                item => !wfhHideControl.includes(item.control_id)
                            )
                            );
                        }
                        else {
                            setInitialControls(res.data.data.filter(
                                item => !nonWFHHideControl.includes(item.control_id)
                            ));
                        }

                        setAvailableControls(res.data.asset?.availableControls);
                        setIsRequiredControls(res.data.asset?.isRequiredControls);
                    })
                    .catch((err) => console.error(err));
            }

        } catch (error) {
            console.error("Error setSelectedLocationId:", error);
        }
    };

    const fetchddlCategoryByLocId = (locId) => {
        axiosClient.post(EndPoints.ASSETLOCATIONCATEGORY.GETCATEGORYBYLOCID + "?locId=" + locId)
            .then((res) => {
                setDropdownCategory(res.data.data);
            })
            .catch((err) => console.error(err));
    };

    const handleChangeLocationCategory = async (newValue) => {
        if (!newValue) return;

        try {
            setSelectedCategoryId(newValue.id);

        } catch (error) {
            console.error("Error loading handleChangeLocationCategory:", error);
        }
    };



    //update status to 5 trash
    const handleTrash = () => {
        if (userComment === '') {
            setSnackbar({
                open: true,
                message: 'Please Enter Comments',
                severity: "error",
            });
            return;
        }
        const userComments = `Admin Comment: ${userComment}`;
        updateStatus(5, userComments, '/assetqueue/trash');
    };

    const updateStatus = (statusId, userComments, redirectionUrl) => {
        const endPoints = `${EndPoints.ADD_ASSET.UPDATE_STATUS_ASSET}`;
        setAssetStatusId(statusId);
        const payload = {
            assetId: assetId,
            assetStatusId: statusId,
            userComment: userComments,
            updatedUserId: user_id,
            updatedLoginId: login_id,
            updatedOn: new Date().toISOString()
        }
        console.log('update status', payload);
        axiosClient.post(endPoints, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    if (redirectionUrl !== '')
                        navigate(redirectionUrl);
                }
            })
            .catch((err) => console.error(err));
    };

    const validationSchema = getValidationSchema(availableControls, isRequiredControls, isWFH);

    const formikRef = useRef();
    const [searchEmpCode, setSearchEmpCode] = useState("");


    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchEmpCode) {
                SearchEmpCode(searchEmpCode);
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(timer); // cleanup
    }, [searchEmpCode]);

    const SearchEmpCode = async (empCode) => {

        const endPoints = `${EndPoints.ADD_ASSET.GET_MPAT}`;
        axiosClient.post(endPoints, empCode)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log('emp data: ', res.data);
                    if (res.data.data == null) {
                        formikRef.current.setFieldValue("employee_email", null);
                        formikRef.current.setFieldTouched("employee_id", true);
                        formikRef.current.setFieldError("employee_id", "Invalid Employee ID");
                    }
                    else {
                        formikRef.current.setFieldError("employee_id", "");
                        formikRef.current.setFieldValue("employee_email", res.data.data?.company_Email_Id);
                    }

                }
            })
            .catch((err) => console.error(err));
    };

    return (
        <div>
            {
                (assetId === 0 || assetId === '0' || assetId === null) && (<Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                    <Paper elevation={5}>
                        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                            {/* LEFT SIDE */}
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Add Asset
                            </Typography>

                            {/* RIGHT SIDE */}
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                                <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                    Asset / Add Asset
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Box>)
            }

            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Formik innerRef={formikRef} initialValues={initialValues} validationSchema={validationSchema} enableReinitialize onSubmit={onSubmit}>
                        {
                            formik => (
                                <Form >
                                    <br />
                                    <Grid container spacing={2} sx={{ p: 2 }}>
                                        <Grid key={0} item size={4}>
                                            <Autocomplete id='employee_work' name='employee_work' value={formik.values.employee_work || null}
                                                sx={{
                                                    width: '100%',
                                                    "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                    "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                    "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                                }}
                                                disablePortal
                                                onChange={(event, newValue) => {
                                                    formik.setFieldValue("employee_work", newValue.value);
                                                    if (assetId === 0)
                                                        formik.setFieldValue("device_type", null);
                                                    handleChangeEmployeeWork(newValue);
                                                }}
                                                options={dropdowndEW || []}
                                                getOptionLabel={(option) => {
                                                    if (typeof option === 'string') return option;
                                                    if (option && typeof option === 'object') return option.value ?? '';
                                                    return '';
                                                }}
                                                isOptionEqualToValue={(option, value) => option.id === value?.id}
                                                renderOption={(props, option) => (
                                                    <li {...props} key={option.id} >
                                                        {option.value}
                                                    </li>
                                                )}
                                                fullWidth
                                                renderInput={(params) => <TextField {...params} label="Employee Work"
                                                    error={formik.touched.employee_work && Boolean(formik.errors.employee_work)}
                                                    helperText={formik.touched.employee_work && formik.errors.employee_work} />}
                                            />
                                        </Grid>
                                        <Grid key={1} item size={4}>

                                            <Autocomplete
                                                id='device_type' name='device_type' value={formik.values.device_type || null}
                                                sx={{
                                                    width: '100%',
                                                    "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                    "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                    "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                                }}
                                                disablePortal
                                                disabled={assetId > 0}
                                                onChange={(event, newValue) => {
                                                    formik.setFieldValue("device_type", newValue.value);
                                                    handleChangeDeviceType(newValue);
                                                }}
                                                options={dropdownDT || []}
                                                getOptionLabel={(option) => {
                                                    if (typeof option === 'string') return option;
                                                    if (option && typeof option === 'object') return option.value ?? '';
                                                    return '';
                                                }}
                                                isOptionEqualToValue={(option, value) => option.id === value?.id}
                                                renderOption={(props, option) => (
                                                    <li {...props} key={option.id}>
                                                        {option.value}
                                                    </li>
                                                )}
                                                fullWidth
                                                renderInput={(params) => <TextField  {...params} label="Device Type"
                                                    error={formik.touched.device_type && Boolean(formik.errors.device_type)}
                                                    helperText={formik.touched.device_type && formik.errors.device_type} />}
                                            />

                                        </Grid>
                                        <Grid key={2} item size={4}>
                                            <Autocomplete
                                                id='location' name='location' value={formik.values.location || null}
                                                sx={{
                                                    width: '100%',
                                                    "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                    "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                    "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                                }}
                                                disablePortal
                                                onChange={(event, newValue) => {
                                                    formik.setFieldValue("location", newValue.value);
                                                    handleChangeLocation(newValue);
                                                }}

                                                options={dropdownLoc || []}
                                                getOptionLabel={(option) => {
                                                    if (typeof option === 'string') return option;
                                                    if (option && typeof option === 'object') return option.value ?? '';
                                                    return '';
                                                }}
                                                isOptionEqualToValue={(option, value) => option.id === value?.id}
                                                renderOption={(props, option) => (
                                                    <li {...props} key={option.id}>
                                                        {option.value}
                                                    </li>
                                                )}
                                                fullWidth
                                                renderInput={(params) => <TextField {...params} label="Location"
                                                    error={formik.touched.location && Boolean(formik.errors.location)}
                                                    helperText={formik.touched.location && formik.errors.location} />}
                                            />
                                        </Grid>
                                        {/* </Grid> */}

                                        {/* <Grid container spacing={2} sx={{ flexWrap: 'wrap' }}> */}
                                        <Grid size={4}>
                                            {!(isWFH && wfhHideControl.includes('asset_location_category')) && (
                                                <Autocomplete
                                                    id='asset_location_category' name='asset_location_category' value={formik.values.asset_location_category || null}
                                                    sx={{
                                                        width: '100%',
                                                        "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                        "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                        "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                                    }}
                                                    disablePortal
                                                    onChange={(event, newValue) => {
                                                        formik.setFieldValue("asset_location_category", newValue.asset_location_category);
                                                        handleChangeLocationCategory(newValue);
                                                    }}
                                                    options={dropdownCategory || []}
                                                    getOptionLabel={(option) => {
                                                        if (typeof option === 'string') return option;
                                                        if (option && typeof option === 'object') return option.asset_location_category ?? '';
                                                        return '';
                                                    }}
                                                    isOptionEqualToValue={(option, value) => option.id === value?.id}
                                                    renderOption={(props, option) => (
                                                        <li {...props} key={option.id}>
                                                            {option.asset_location_category}
                                                        </li>
                                                    )}
                                                    renderInput={(params) => <TextField  {...params} label="Location Category"
                                                        error={formik.touched.asset_location_category && Boolean(formik.errors.asset_location_category)}
                                                        helperText={formik.touched.asset_location_category && formik.errors.asset_location_category} />}
                                                />)
                                            }

                                            {(isWFH) && (
                                                // <TextField id="employee_id" name='employee_id' label='Employee ID' size='small' hidden="true"
                                                //     onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.employee_id}
                                                //     error={formik.touched.employee_id && Boolean(formik.errors.employee_id)}
                                                //     helperText={formik.touched.employee_id && formik.errors.employee_id}>
                                                // </TextField>

                                                <div className='form-control'>
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                        <Typography sx={{ fontSize: "0.75rem" }}>Employee ID</Typography>
                                                    </Box>
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                        <TextField id="employee_id" name="employee_id" value={formik.values.employee_id || ''} size='small' sx={{ width: '100%' }}
                                                            // onChange={handleEmpCodeChange}
                                                            onChange={(e) => {
                                                                formik.handleChange(e);
                                                                setSearchEmpCode(e.target.value);
                                                            }}
                                                            onBlur={formik.handleBlur}
                                                            error={formik.touched.employee_id && Boolean(formik.errors.employee_id)}
                                                            helperText={formik.touched.employee_id && formik.errors.employee_id} ></TextField>
                                                    </Box>
                                                </div >
                                            )}

                                        </Grid>

                                        {initialControls && initialControls.map((control, index) => {
                                            let data = {
                                                id: 0,
                                                value: `Select ${control.control_label}`
                                            };

                                            const options = [data, ...JSON.parse(control.available_option || '[]')];

                                            return (

                                                <Grid item key={index} size={4}>
                                                    <ControlMapper
                                                        key={index}
                                                        formik={formik}
                                                        controlName={control.control_name}
                                                        id={control.control_id}
                                                        name={control.control_id}
                                                        label={control.control_label}
                                                        initvalue={control.initial_value}
                                                        isenabled={control.is_enabled}
                                                        options={options}
                                                    />
                                                </Grid>
                                            );
                                        })}

                                    </Grid>
                                    <br />
                                    {
                                        (assetId === 0 || assetId === '0' || assetId === null) && (
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 1 }}>
                                                <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }}>
                                                    Submit
                                                </Button>
                                                <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }}>
                                                    Cancel
                                                </Button>
                                            </Box>
                                        )
                                    }
                                    {
                                        (designation.toLowerCase() === 'manager' && assetStatusId === 3) && (
                                            <>
                                                <textarea
                                                    rows={4}
                                                    cols={40}
                                                    value={userComment}
                                                    onChange={(e) => setUserComment(e.target.value)}
                                                />
                                                <br></br>
                                                {/* onClick={handleSendForApproval} */}
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 1 }}>
                                                    <Button type='submit' variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }}>
                                                        Send For Approval
                                                    </Button>
                                                    <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }} onClick={() => { navigate('/assetqueue/approval') }}>
                                                        Back
                                                    </Button>
                                                </Box>
                                            </>
                                        )
                                    }

                                    {
                                        (designation.toLowerCase() === 'manager' && assetStatusId === 6) && (
                                            <>
                                                <textarea
                                                    rows={4}
                                                    cols={40}
                                                    value={userComment}
                                                    onChange={(e) => setUserComment(e.target.value)}
                                                />
                                                <br></br>
                                                {/* onClick={handleManagerModify} */}
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 1 }}>
                                                    <Button type='submit' variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} >
                                                        Modify
                                                    </Button>
                                                    <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }} onClick={() => { navigate(`/assethome/${assetId}/approved`) }}>
                                                        Back
                                                    </Button>
                                                </Box>
                                            </>
                                        )
                                    }

                                    {
                                        (designation.toLowerCase() === 'admin' && assetStatusId === 6) && (
                                            <>
                                                <textarea
                                                    rows={4}
                                                    cols={40}
                                                    value={userComment}
                                                    onChange={(e) => setUserComment(e.target.value)}
                                                />
                                                <br></br>
                                                {/* onClick={handleAdminModify} */}
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 1 }}>
                                                    <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }}>
                                                        Submit
                                                    </Button>
                                                    <Button variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} onClick={handleTrash}>
                                                        Trash
                                                    </Button>
                                                    <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }} onClick={() => { navigate(`/assethome/${assetId}/approved`) }}>
                                                        Back
                                                    </Button>
                                                </Box>
                                            </>
                                        )

                                    }
                                </Form>
                            )
                        }
                    </Formik>
                </Paper>
            </Box>

            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />

        </div >
    );
}

export default OperAddAsset;