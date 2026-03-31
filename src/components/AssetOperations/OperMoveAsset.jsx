import React from 'react';
import { useEffect, useState } from 'react';
import { Autocomplete, Button, Checkbox, Grid, MenuItem, Select, TextField } from '@mui/material';
import axiosClient from '../Common/AxiosClient';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { Formik, Form } from 'formik';
import { EndPoints } from "../Common/EndPoints";
import ControlMapper from '../FormControls/ControlMapper';
import * as Yup from 'yup';
import { getValidationSchema } from './OperAddAssetValidationSchema';
import { useLocation, useNavigate, useParams } from "react-router-dom";

function OperMoveAsset() {

    const { assetId = "0" } = useParams();
    const navigate = useNavigate();
    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));

    const InitialData = {
        id: 0,

        ddlLocationSource: null,
        ddlLocationDesti: null,
        ddlWorkStationSource: null,
        ddlWorkStationDesti: null,

        chkSourceMonitor1: false,
        txtSourceMonitor1: null,
        chkSwap: null,
        chkDestiMonitor1: false,
        txtDestiMonitor1: null,

        chkSourceMonitor2: false,
        txtSourceMonitor2: null,
        chkMove: null,
        chkDestiMonitor2: false,
        txtDestiMonitor2: null,


        chkSourceCPU: false,
        txtSourceCPU: null,
        chkMoveTemp: null,
        chkDestiCPU: false,
        txtDestiCPU: null,


        chkSourceHardDisk: false,
        txtSourceHardDisk: null,
        ddlTempMove: null,
        chkDestiHardDisk: false,
        txtDestiHardDisk: null,

        chkSourceVoip: false,
        txtSourceVoip: null,
        chkDestiVoip: false,
        txtDestiVoip: null,

        chkSourceOthers: false,
        txtSourceOthers: null,
        chkDestiOthers: false,
        txtDestiOthers: null,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),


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
    const [dropdownAssetSpecificLocation, setDropdownAssetSpecificLocation] = useState([]);
    const [initialControls, setInitialControls] = useState([]);

    const [selectedLocationId, setSelectedLocationId] = useState(0);
    const [selectedCategoryId, setSelectedCategoryId] = useState(0);
    const [selectedEmpWorkId, setSelectedEmpWorkId] = useState(0);

    const [availableControls, setAvailableControls] = useState('');
    const [isRequiredControls, setIsRequiredControls] = useState('');
    const [assetStatusId, setAssetStatusId] = useState(0);
    const [userComment, setUserComment] = useState("");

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
                    setInitialControls(res.data.data);
                    setAvailableControls(res.data.asset.availableControls);
                    setIsRequiredControls(res.data.asset.isRequiredControls);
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

    const handleChangeDeviceType = async (newValue) => {
        if (!newValue) return;

        try {

            axiosClient.post(EndPoints.ADD_ASSET.GET_CONTROL + '?id=' + newValue.id)
                .then((res) => {
                    setInitialControls(res.data.data);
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
            setSelectedLocationId(newValue.assetLocSpecificId);
            fetchddlAssetSpecificLocationByLocName(newValue.asset_specific_location);
        } catch (error) {
            console.error("Error loading fetchddlCategoryByLocName:", error);
        }
    };

    const fetchddlAssetSpecificLocationByLocName = (locName) => {
        axiosClient.post(EndPoints.ASSETSPECIFICLOCATION.GET_SPECIFIC_LOCATION_BY_LOCNAME, locName)
            .then((res) => {
                setDropdownAssetSpecificLocation(res.data.data);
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

    const validationSchema = getValidationSchema(availableControls, isRequiredControls);

    return (
        <div>

            <Formik initialValues={initialValues} validationSchema={validationSchema} enableReinitialize onSubmit={onSubmit}>
                {formik => (
                    <Form>
                        <br />
                        <Grid container spacing={2} sx={{ margin: 1 }}>
                            <Grid key={1} item size={4}>
                                <Autocomplete
                                    id='ddlLocationSource' name='ddlLocationSource' value={formik.values.ddlLocationSource || null}
                                    disablePortal
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("ddlLocationSource", newValue.value);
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
                                    sx={{ width: '100%' }}
                                    fullWidth
                                    renderInput={(params) => <TextField {...params} label="Location"
                                        error={formik.touched.ddlLocationSource && Boolean(formik.errors.ddlLocationSource)}
                                        helperText={formik.touched.ddlLocationSource && formik.errors.ddlLocationSource} />}
                                />
                            </Grid>
                            <Grid key={1.5} item size={4}>

                            </Grid>
                            <Grid key={2} item size={4}>
                                <Autocomplete
                                    id='ddlLocationDesti' name='ddlLocationDesti' value={formik.values.ddlLocationDesti || null}
                                    disablePortal
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("ddlLocationDesti", newValue.value);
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
                                    sx={{ width: '100%' }}
                                    fullWidth
                                    renderInput={(params) => <TextField {...params} label="Location"
                                        error={formik.touched.ddlLocationDesti && Boolean(formik.errors.ddlLocationDesti)}
                                        helperText={formik.touched.ddlLocationDesti && formik.errors.ddlLocationDesti} />}
                                />
                            </Grid>

                            <Grid key={3} item size={4}>
                                <Autocomplete
                                    id='ddlWorkStationSource' name='ddlWorkStationSource' value={formik.values.ddlWorkStationSource || null}
                                    disablePortal
                                    disabled={assetId > 0}
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("ddlWorkStationSource", newValue.asset_specific_location);
                                        handleChangeDeviceType(newValue);
                                    }}
                                    options={dropdownAssetSpecificLocation || []}
                                    getOptionLabel={(option) => {
                                        if (typeof option === 'string') return option;
                                        if (option && typeof option === 'object') return option.asset_specific_location ?? '';
                                        return '';
                                    }}
                                    isOptionEqualToValue={(option, value) => option.assetLocSpecificId === value?.assetLocSpecificId}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.assetLocSpecificId}>
                                            {option.asset_specific_location}
                                        </li>
                                    )}
                                    sx={{ width: '100%' }}
                                    fullWidth
                                    renderInput={(params) => <TextField  {...params} label="Work Station"
                                        error={formik.touched.ddlWorkStationSource && Boolean(formik.errors.ddlWorkStationSource)}
                                        helperText={formik.touched.ddlWorkStationSource && formik.errors.ddlWorkStationSource} />}
                                />

                            </Grid>
                            <Grid key={3.5} item size={4}>


                            </Grid>
                            <Grid key={4} item size={4}>

                                <Autocomplete
                                    id='ddlWorkStationDesti' name='ddlWorkStationDesti' value={formik.values.ddlWorkStationDesti || null}
                                    disablePortal
                                    disabled={assetId > 0}
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("ddlWorkStationDesti", newValue.asset_specific_location);
                                        handleChangeDeviceType(newValue);
                                    }}
                                    options={dropdownAssetSpecificLocation || []}
                                    getOptionLabel={(option) => {
                                        if (typeof option === 'string') return option;
                                        if (option && typeof option === 'object') return option.asset_specific_location ?? '';
                                        return '';
                                    }}
                                    isOptionEqualToValue={(option, value) => option.assetLocSpecificId === value?.assetLocSpecificId}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.assetLocSpecificId}>
                                            {option.asset_specific_location}
                                        </li>
                                    )}
                                    sx={{ width: '100%' }}
                                    fullWidth
                                    renderInput={(params) => <TextField  {...params} label="Work Station"
                                        error={formik.touched.ddlWorkStationDesti && Boolean(formik.errors.ddlWorkStationDesti)}
                                        helperText={formik.touched.ddlWorkStationDesti && formik.errors.ddlWorkStationDesti} />}
                                />
                            </Grid>
                        </Grid>

                        {/* row 1 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={1.0} item size={2}>
                                Monitor 1
                                <Checkbox id="chkSourceMonitor1" name='chkSourceMonitor1' value={formik.values.chkSourceMonitor1}
                                    checked={formik.values.chkSourceMonitor1 === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceMonitor1", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={1.1} item size={2}>
                                <TextField id="txtSourceMonitor1" name='txtSourceMonitor1' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceMonitor1}
                                    error={formik.touched.txtSourceMonitor1 && Boolean(formik.errors.txtSourceMonitor1)}
                                    helperText={formik.touched.txtSourceMonitor1 && formik.errors.txtSourceMonitor1}
                                >
                                </TextField>
                            </Grid>

                            <Grid key={1.2} item size={2}>

                                <Checkbox id="chkSwap" name='chkSwap' value={formik.values.chkSwap}
                                    checked={formik.values.chkSwap === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSwap", e.target.checked ? 1 : 0);
                                    }} />Swap
                            </Grid>

                            <Grid key={1.3} item size={2}>
                                Monitor 1
                                <Checkbox id="chkDestiMonitor1" name='chkDestiMonitor1' value={formik.values.chkSourceMonitor1}
                                    checked={formik.values.chkDestiMonitor1 === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiMonitor1", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={1.4} item size={2}>
                                <TextField id="txtDestiMonitor1" name='txtDestiMonitor1' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiMonitor1}
                                    error={formik.touched.txtDestiMonitor1 && Boolean(formik.errors.txtDestiMonitor1)}
                                    helperText={formik.touched.txtDestiMonitor1 && formik.errors.txtDestiMonitor1}
                                >
                                </TextField>
                            </Grid>


                        </Grid>

                        {/* row 2 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={2.0} item size={2}>
                                Monitor 2
                                <Checkbox id="chkSourceMonitor2" name='chkSourceMonitor2' value={formik.values.chkSourceMonitor2}
                                    checked={formik.values.chkSourceMonitor2 === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceMonitor2", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={2.1} item size={2}>
                                <TextField id="txtSourceMonitor2" name='txtSourceMonitor2' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceMonitor2}
                                    error={formik.touched.txtSourceMonitor2 && Boolean(formik.errors.txtSourceMonitor2)}
                                    helperText={formik.touched.txtSourceMonitor2 && formik.errors.txtSourceMonitor2}
                                >
                                </TextField>
                            </Grid>

                            <Grid key={2.2} item size={2}>

                                <Checkbox id="chkMove" name='chkMove' value={formik.values.chkMove}
                                    checked={formik.values.chkMove === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkMove", e.target.checked ? 1 : 0);
                                    }} />Move
                            </Grid>

                            <Grid key={2.3} item size={2}>
                                Monitor 2
                                <Checkbox id="chkDestiMonitor2" name='chkDestiMonitor2' value={formik.values.chkDestiMonitor2}
                                    checked={formik.values.chkDestiMonitor2 === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiMonitor2", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={2.4} item size={2}>
                                <TextField id="txtDestiMonitor2" name='txtDestiMonitor2' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiMonitor2}
                                    error={formik.touched.txtDestiMonitor2 && Boolean(formik.errors.txtDestiMonitor2)}
                                    helperText={formik.touched.txtDestiMonitor2 && formik.errors.txtDestiMonitor2}
                                >
                                </TextField>
                            </Grid>


                        </Grid>

                        {/* row 3 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={3.0} item size={2}>
                                CPU
                                <Checkbox id="chkSourceCPU" name='chkSourceCPU' value={formik.values.chkSourceCPU}
                                    checked={formik.values.chkSourceCPU === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceCPU", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={3.1} item size={2}>
                                <TextField id="txtSourceCPU" name='txtSourceCPU' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceCPU}
                                    error={formik.touched.txtSourceCPU && Boolean(formik.errors.txtSourceCPU)}
                                    helperText={formik.touched.txtSourceCPU && formik.errors.txtSourceCPU}
                                >
                                </TextField>
                            </Grid>

                            <Grid key={3.2} item size={2}>

                                <Checkbox id="chkMoveTemp" name='chkMoveTemp' value={formik.values.chkMoveTemp}
                                    checked={formik.values.chkMoveTemp === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkMoveTemp", e.target.checked ? 1 : 0);
                                    }} />Move to Temporary
                            </Grid>

                            <Grid key={3.3} item size={2}>
                                CPU
                                <Checkbox id="chkDestiCPU" name='chkDestiCPU' value={formik.values.chkDestiCPU}
                                    checked={formik.values.chkDestiCPU === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiCPU", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={3.4} item size={2}>
                                <TextField id="txtDestiCPU" name='txtDestiCPU' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiCPU}
                                    error={formik.touched.txtDestiMonitor2 && Boolean(formik.errors.txtDestiCPU)}
                                    helperText={formik.touched.txtDestiCPU && formik.errors.txtDestiCPU}
                                >
                                </TextField>
                            </Grid>
                        </Grid>

                        {/* row 4 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={4.0} item size={2}>
                                Hard Disk
                                <Checkbox id="chkSourceHardDisk" name='chkSourceHardDisk' value={formik.values.chkSourceHardDisk}
                                    checked={formik.values.chkSourceHardDisk === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceHardDisk", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={4.1} item size={2}>
                                <TextField id="txtSourceHardDisk" name='txtSourceHardDisk' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceHardDisk}
                                    error={formik.touched.txtSourceHardDisk && Boolean(formik.errors.txtSourceHardDisk)}
                                    helperText={formik.touched.txtSourceHardDisk && formik.errors.txtSourceHardDisk}
                                >
                                </TextField>
                            </Grid>

                            <Grid key={4.2} item size={2}>

                                <Select
                                    // labelId="lblassetlocationcategory"
                                    id="ddlTempMove"
                                    name="ddlTempMove"
                                    value={formik.values.ddlTempMove}
                                    // onChange={handleChangeddlLocation}
                                    onBlur={formik.handleBlur}
                                    label="Select Store"
                                    size='small'
                                >
                                    <MenuItem key='0' value='0'>
                                        <em>Select Store</em>
                                    </MenuItem>
                                    {/* {ddlLocationData.map((option) => (
                                                <MenuItem key={option.loc_id} value={option.loc_id}>
                                                    {option.location}
                                                </MenuItem>
                                            ))} */}
                                </Select>
                            </Grid>

                            <Grid key={4.3} item size={2}>
                                Hard Disk
                                <Checkbox id="chkDestiHardDisk" name='chkDestiHardDisk' value={formik.values.chkDestiHardDisk}
                                    checked={formik.values.chkDestiHardDisk === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiHardDisk", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={4.4} item size={2}>
                                <TextField id="txtDestiHardDisk" name='txtDestiHardDisk' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiHardDisk}
                                    error={formik.touched.txtDestiHardDisk && Boolean(formik.errors.txtDestiHardDisk)}
                                    helperText={formik.touched.txtDestiHardDisk && formik.errors.txtDestiHardDisk}
                                >
                                </TextField>
                            </Grid>


                        </Grid>

                        {/* row 5 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={5.0} item size={2}>
                                VoIP
                                <Checkbox id="chkSourceVoip" name='chkSourceVoip' value={formik.values.chkSourceVoip}
                                    checked={formik.values.chkSourceVoip === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceVoip", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={5.1} item size={2}>
                                <TextField id="txtSourceVoip" name='txtSourceVoip' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceVoip}
                                    error={formik.touched.txtSourceVoip && Boolean(formik.errors.txtSourceVoip)}
                                    helperText={formik.touched.txtSourceVoip && formik.errors.txtSourceVoip}
                                >
                                </TextField>
                            </Grid>
                            <Grid key={5.2} item size={2}>

                            </Grid>

                            <Grid key={5.3} item size={2}>
                                VoIP
                                <Checkbox id="chkDestiVoip" name='chkDestiVoip' value={formik.values.chkDestiVoip}
                                    checked={formik.values.chkDestiVoip === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiVoip", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={5.4} item size={2}>
                                <TextField id="txtDestiVoip" name='txtDestiVoip' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiVoip}
                                    error={formik.touched.txtDestiVoip && Boolean(formik.errors.txtDestiVoip)}
                                    helperText={formik.touched.txtDestiVoip && formik.errors.txtDestiVoip}
                                >
                                </TextField>
                            </Grid>


                        </Grid>

                        {/* row 6 */}
                        <Grid container spacing={2} sx={{ margin: 1 }}>

                            <Grid key={6.0} item size={2}>
                                Others
                                <Checkbox id="chkSourceOthers" name='chkSourceOthers' value={formik.values.chkSourceOthers}
                                    checked={formik.values.chkSourceOthers === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkSourceOthers", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>

                            <Grid key={6.1} item size={2}>
                                <TextField id="txtSourceOthers" name='txtSourceOthers' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtSourceOthers}
                                    error={formik.touched.txtSourceOthers && Boolean(formik.errors.txtSourceOthers)}
                                    helperText={formik.touched.txtSourceOthers && formik.errors.txtSourceOthers}
                                >
                                </TextField>
                            </Grid>
                            <Grid key={6.2} item size={2}>

                            </Grid>
                            <Grid key={6.3} item size={2}>
                                Others
                                <Checkbox id="chkDestiOthers" name='chkDestiOthers' value={formik.values.chkDestiOthers}
                                    checked={formik.values.chkDestiOthers === 1}
                                    onChange={(e) => {
                                        formik.setFieldValue("chkDestiOthers", e.target.checked ? 1 : 0);
                                    }} />
                            </Grid>
                            <Grid key={6.4} item size={2}>
                                <TextField id="txtDestiOthers" name='txtDestiOthers' size='small'
                                    onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtDestiOthers}
                                    error={formik.touched.txtDestiOthers && Boolean(formik.errors.txtDestiOthers)}
                                    helperText={formik.touched.txtDestiOthers && formik.errors.txtDestiOthers}
                                >
                                </TextField>
                            </Grid>


                        </Grid>

                        <br />
                        {
                            (assetId === 0 || assetId === '0' || assetId === null) && (
                                <>
                                    <Button type="submit" variant='contained' color='primary' size='small'>
                                        Submit
                                    </Button>
                                    <Button variant='contained' color='error' size='small'>
                                        Cancel
                                    </Button>
                                </>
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
                                    <Button type='submit' variant='contained' color='primary' size='small' >
                                        Send For Approval
                                    </Button>
                                    <Button variant='contained' color='error' size='small' onClick={() => { navigate('/assetqueue/approval') }}>
                                        Back
                                    </Button>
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
                                    <Button type='submit' variant='contained' color='primary' size='small' >
                                        Modify
                                    </Button>
                                    <Button variant='contained' color='error' size='small' onClick={() => { navigate(`/assethome/${assetId}/approved`) }}>
                                        Back
                                    </Button>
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
                                    <Button type="submit" variant='contained' color='primary' size='small'>
                                        Submit
                                    </Button>
                                    <Button variant='contained' color='primary' size='small' onClick={handleTrash}>
                                        Trash
                                    </Button>
                                    <Button variant='contained' color='error' size='small' onClick={() => { navigate(`/assethome/${assetId}/approved`) }}>
                                        Back
                                    </Button>
                                </>
                            )

                        }
                    </Form>
                )}
            </Formik>

            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />

        </div >
    );
}

export default OperMoveAsset;