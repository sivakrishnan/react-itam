import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { Autocomplete, Button, Grid, TextField } from '@mui/material';
import { useParams } from "react-router-dom";
import { Formik, Form } from 'formik';
import { useLocation, useNavigate } from "react-router-dom";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

function SetupFieldReportSelect() {
    const { devId: routeDevId, deviceType: routerDeviceType } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const InitialData = {
        availablefields: [],
        selectedfields: [],
    };

    const [devId, setDevId] = useState(0);
    const [deviceType, setDeviceType] = useState(0);
    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdownAvailable, setDropdownAvailable] = useState([]);
    const [dropdownSelected, setDropdownSelected] = useState([]);
    const [choosedAvailable, setChoosedAvailable] = useState([]);
    const [choosedSelected, setChoosedSelected] = useState([]);
    const [currentAction, setCurrentAction] = useState({
        direction: 'right',
        item: []
    });


    useEffect(() => {
        if (routeDevId) setDevId(routeDevId);
        if (routerDeviceType) setDeviceType(routerDeviceType);
    }, [routeDevId, routerDeviceType]);

    useEffect(() => {
        if (!location.state?.fromSetupFieldReport) {
            navigate("/setupfieldreport");
        }
    }, [location.state, navigate]);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        if (devId > 0)
            fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [devId]);

    const fetchData = async () => {
        const endPoints = `${EndPoints.DEVICETYPE.GET_FIELD_BY_DEVID_AND_TYPE}?id=${devId}&type=report`;
        console.log(endPoints);
        axiosClient.post(endPoints)
            .then((res) => {
                console.log('Data', res.data.data);
                setDropdownAvailable(res.data.data.availableField);
                setDropdownSelected(res.data.data.selectedField);
            })
            .catch((err) => console.error(err));
    };
    const handleEdit = (rowData) => {

    };

    const onSubmit = (values, { resetForm }) => {
        const apiEndPoint = `${EndPoints.DEVICETYPE.UPDATE_SETUPFIELD}?fieldType=report`;
        let field = dropdownSelected.map(x => x.id).join(',');
        let payload = {
            devTypeId: devId,
            fields: field,
        };
        console.log('data:', payload);
        axiosClient
            .post(apiEndPoint, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    fetchData();
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
                    });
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

    const handleUndo = () => {
        const { direction, item } = currentAction;
        if (direction === 'right') {
            setDropdownAvailable((prev) => [...prev, ...item]);
            setDropdownSelected(dropdownSelected.filter(x => !item.includes(x)));
        }
        if (direction === 'left') {
            setDropdownSelected((prev) => [...prev, ...item]);
            setDropdownAvailable(dropdownAvailable.filter(x => !item.includes(x)));
        }
        setCurrentAction({ direction: '', item: [] });
    };

    const handleMoveAllRight = (formik) => {
        setCurrentAction({ direction: 'right', item: dropdownAvailable });
        setDropdownSelected((prev) => [...prev, ...dropdownAvailable]);
        setDropdownAvailable([]);
        formik.setFieldValue("availablefields", []);
    };
    const handleMoveAllLeft = (formik) => {
        setCurrentAction({ direction: 'left', item: dropdownSelected });
        setDropdownAvailable((prev) => [...prev, ...dropdownSelected]);
        setDropdownSelected([]);
        formik.setFieldValue("selectedfields", []);
    };
    const handleMoveRight = (formik) => {
        setCurrentAction({ direction: 'right', item: choosedAvailable });
        setDropdownSelected((prev) => [...prev, ...choosedAvailable]);
        setDropdownAvailable(dropdownAvailable.filter(x => !choosedAvailable.includes(x)));
        formik.setFieldValue("availablefields", []);
    };
    const handleMoveLeft = (formik) => {
        setCurrentAction({ direction: 'left', item: choosedSelected });
        setDropdownAvailable((prev) => [...prev, ...choosedSelected]);
        setDropdownSelected(dropdownSelected.filter(x => !choosedSelected.includes(x)));
        formik.setFieldValue("selectedfields", []);
    };
    const handleUp = (formik) => {
        let index = dropdownSelected.findIndex(
            (item) => item.id === choosedSelected.filter(x => x.selectedOrder !== 0)[0].id
        );

        let arr = dropdownSelected.filter(x => !choosedSelected.includes(x));
        arr.splice(index - 1, 0, ...choosedSelected);
        setDropdownSelected(arr);
        formik.setFieldValue("selectedfields", []);
    };
    const handleDown = (formik) => {
        let index = dropdownSelected.findIndex(
            (item) => item.id === choosedSelected.filter(x => x.selectedOrder !== 0)[0].id
        );

        let arr = dropdownSelected.filter(x => !choosedSelected.includes(x));
        arr.splice(index + 1, 0, ...choosedSelected);
        setDropdownSelected(arr);
        formik.setFieldValue("selectedfields", []);

    };
    const handleRedo = () => {

    };

    const handleBack = () => {
        navigate(`/setupfieldreport`);
    };

    const handleChangeAvailable = async (newValue) => {
        if (!newValue) return;

        try {
            const sortedValue = [...newValue].sort(
                (a, b) => a.selectedOrder - b.selectedOrder
            );
            setChoosedAvailable(sortedValue);
        } catch (error) {
            console.error("Error loading handleChangeAvailable:", error);
        }
    };

    const handleChangeSelected = async (newValue) => {
        if (!newValue) return;

        try {
            const sortedValue = [...newValue].sort(
                (a, b) => a.selectedOrder - b.selectedOrder
            );
            setChoosedSelected(sortedValue);

        } catch (error) {
            console.error("Error loading handleChangeSelected:", error);
        }
    };

    return (
        <div>
            <label>Daily Report Fields Setup- ( {deviceType})</label>
            <Formik initialValues={initialValues} enableReinitialize onSubmit={onSubmit}>
                {formik => (
                    <Form>
                        <br />
                        <Grid container spacing={2} sx={{ flexWrap: 'wrap', width: '100%' }}>
                            <Grid item xs={5} >
                                <Autocomplete
                                    id='availablefields' name='availablefields' value={formik.values.availablefields || []}
                                    multiple
                                    disablePortal
                                    open={true}
                                    onOpen={() => { }}
                                    onClose={(e) => e.stopPropagation()}
                                    disableCloseOnSelect
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("availablefields", [...newValue].sort(
                                            (a, b) => a.selectedOrder - b.selectedOrder
                                        ));
                                        handleChangeAvailable(newValue);
                                    }}
                                    options={dropdownAvailable || []}
                                    getOptionLabel={(option) => {
                                        if (typeof option === 'string') return option;
                                        if (option && typeof option === 'object') return option.header ?? '';
                                        return '';
                                    }}
                                    isOptionEqualToValue={(option, value) => option.header === value?.header}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.id}>
                                            {option.header}
                                        </li>
                                    )}
                                    sx={{ width: 300 }}
                                    renderInput={(params) => <TextField  {...params} label="Search..."
                                        error={formik.touched.availablefields && Boolean(formik.errors.availablefields)}
                                        helperText={formik.touched.availablefields && formik.errors.availablefields} />}
                                />
                            </Grid>
                            <Grid item xs={2} >
                                <Button variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} onClick={handleUndo} disabled={currentAction.direction === ''}>
                                    Undo
                                </Button>
                                <br />
                                <br />
                                <Button variant='contained' color='primary' size='small' onClick={() => handleMoveAllRight(formik)} disabled={dropdownAvailable.length === 0}>
                                    <strong>{'>>'}</strong>
                                </Button>
                                <br />
                                <br />
                                <Button variant='contained' color='primary' size='small' onClick={() => handleMoveRight(formik)} disabled={choosedAvailable.length === 0}>
                                    <strong>{'>'}</strong>
                                </Button>
                                <br />
                                <br />
                                <Button variant='contained' color='primary' size='small' onClick={() => handleMoveLeft(formik)} disabled={choosedSelected.length === 0}>
                                    <strong>{'<'}</strong>
                                </Button>
                                <br />
                                <br />
                                <Button variant='contained' sx={{visibility:'hidden'}} color='primary' size='small' onClick={() => handleUp(formik)} disabled={choosedSelected.length === 0} endIcon={<KeyboardArrowUpIcon />} ></Button>
                                <br />
                                <br />
                                <Button variant='contained' sx={{visibility:'hidden'}} color='primary' size='small' onClick={() => handleDown(formik)} disabled={choosedSelected.length === 0} endIcon={<KeyboardArrowDownIcon />}></Button>
                                <br />
                                <br />
                                <Button variant='contained' color='primary' size='small' onClick={() => handleMoveAllLeft(formik)} disabled={dropdownSelected.length === 0}>
                                    <strong> {'<<'}</strong>
                                </Button>
                                <br />
                                <br />
                                <Button variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} onClick={handleRedo}>
                                    Redo
                                </Button>
                            </Grid>
                            <Grid key={0} item xs={5} >
                                <Autocomplete
                                    id='selectedfields' name='selectedfields' value={formik.values.selectedfields || null}
                                    multiple
                                    disablePortal
                                    open={true}
                                    onOpen={() => { }}
                                    onClose={(e) => e.stopPropagation()}
                                    disableCloseOnSelect
                                    onChange={(event, newValue) => {
                                        formik.setFieldValue("selectedfields", [...newValue].sort(
                                            (a, b) => a.selectedOrder - b.selectedOrder
                                        ));
                                        handleChangeSelected(newValue);
                                    }}
                                    options={dropdownSelected || []}
                                    getOptionLabel={(option) => {
                                        if (typeof option === 'string') return option;
                                        if (option && typeof option === 'object') return option.header ?? '';
                                        return '';
                                    }}
                                    isOptionEqualToValue={(option, value) => option.header === value?.header}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option.id}>
                                            {option.header}
                                        </li>
                                    )}
                                    sx={{ width: 300 }}
                                    renderInput={(params) => <TextField  {...params} label="Search..."
                                        error={formik.touched.selectedfields && Boolean(formik.errors.selectedfields)}
                                        helperText={formik.touched.selectedfields && formik.errors.selectedfields} />}
                                />
                            </Grid>
                        </Grid>

                        <br />
                        <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} >
                            Submit
                        </Button>
                        <Button variant='contained' color='error' size='small' sx={{ textTransform: 'none' }} onClick={handleBack}  >
                            Back
                        </Button>
                    </Form>
                )}
            </Formik>

            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default SetupFieldReportSelect;