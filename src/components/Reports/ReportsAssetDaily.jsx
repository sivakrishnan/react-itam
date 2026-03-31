import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { ProcessStatus } from './ProcessStatus';
import { Button, Autocomplete, TextField, Grid, Checkbox, Paper, Typography, Box } from '@mui/material';
import { Form, Formik } from 'formik';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from 'dayjs';
import downloadAsExcel from '../Common/DownloadAsExcel';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function ReportsAssetDaily() {

    const columnHelper = createColumnHelper();

    const InitialData = {
        deviceType: [],
        processStatus: [],
        location: [],
        assetSpecificLocation: [],
        reportDate: dayjs(),
        isInitialLoad: true,
    };

    const SELECT_ALL = { id: -1, value: "Select All" };
    const SELECT_ALL_Asset_Specific_Location = { id: -1, asset_specific_location: "Select All" };


    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);

    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdownDT, setDropdownDT] = useState([]);
    const [dropdownLoc, setDropdownLoc] = useState([]);
    const [dropdownProcessStatus, setDropdownProcessStatus] = useState([]);
    const [dropdownSpecificLocation, setDropdownSpecificLocation] = useState([]);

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onSubmit = (values) => {

        let reportData = {
            deviceType: values.deviceType.map(x => x.value),
            processStatus: values.processStatus.map(x => x.id),
            location: values.location.map(x => x.value),
            assetSpecificLocation: values.assetSpecificLocation.map(x => x.asset_specific_location),
            reportDate: values.reportDate ? values.reportDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            isInitialLoad: false
        };
        getReport(reportData);
    };

    const getReport = (reportData) => {
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET_DAILY;
        axiosClient
            .post(apiEndPoint, reportData)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log(res.data.data);
                    setColumnOrder(res.data.schemaDetails.map(x => x.accessorKey));
                    setmasGridData(res.data.data);
                    setColumnDetail(
                        [
                            columnHelper.display({
                                id: 'sno',
                                header: 'S.No',
                                accessorKey: 'S.No',
                                enableSorting: false,
                                cell: ({ row }) => row.index + 1,
                            }),
                            ...res.data.schemaDetails.map(col => {
                                if (col.formatter) {
                                    return {
                                        ...col,
                                        cell: ({ getValue }) =>
                                            ColumnFormatterMap[col.formatter]?.(getValue()) ?? getValue()
                                    };
                                }
                                return col;
                            })
                        ]);
                }
            })
            .catch((err) => {
                console.error("Exception on fetching data", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    }

    const fetchData = async () => {
        axiosClient.post(EndPoints.ADD_ASSET.GET_ADD_ASSET_INITIAL_DROPDOWN)
            .then((res) => {
                setDropdownDT([SELECT_ALL, ...res.data.data.lstDT]);
                setDropdownLoc([SELECT_ALL, ...res.data.data.lstLoc]);
                setDropdownProcessStatus([SELECT_ALL, ...ProcessStatus]);
                getReport(InitialData);
            })
            .catch((err) => console.error(err));
    };


    const handleChangeLocation = async (newValue) => {
        fetchddlSpecificLocationByLocIds(newValue);
    };

    const fetchddlSpecificLocationByLocIds = (newValue) => {
        axiosClient.post(EndPoints.ASSETSPECIFICLOCATION.GET_SPECIFIC_LOCATION_BY_LOCIDS, newValue.map(x => x.id))
            .then((res) => {
                console.log('res.data.data setDropdownSpecificLocation', res.data.data);
                setDropdownSpecificLocation([SELECT_ALL_Asset_Specific_Location, ...res.data.data]);
            })
            .catch((err) => console.error(err));
    };

    const reportDownload = () => {
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET_DAILY;
        let reportData = {
            deviceType: initialValues.deviceType.map(x => x.value),
            processStatus: initialValues.processStatus.map(x => x.id),
            location: initialValues.location.map(x => x.value),
            assetSpecificLocation: initialValues.assetSpecificLocation.map(x => x.asset_specific_location),
            reportDate: initialValues.reportDate ? initialValues.reportDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            isInitialLoad: false
        };
        axiosClient
            .post(apiEndPoint, reportData)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log(res.data.data);
                    const filaName = `${'Daily_Report'}-${getCurrentTimestamp()}${'.xlsx'}`;
                    downloadAsExcel(res.data.data, filaName, "Daily_Report");
                }
            })
            .catch((err) => {
                console.error("Exception on fetching data", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    return (
        <div>


            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Asset Daily Report
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Report / Asset Daily Report
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Formik initialValues={initialValues} enableReinitialize onSubmit={onSubmit} >
                        {formik => (
                            <Form>
                                <br />
                                <Grid container spacing={2} sx={{ p: 1 }}>

                                    <Grid key={1} item size={2}>
                                        <Autocomplete id="deviceType" name="deviceType"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}


                                            options={dropdownDT || []}
                                            value={formik.values.deviceType || []}

                                            onChange={(event, newValue, reason, details) => {

                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.deviceType.length === dropdownDT.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownDT;

                                                    formik.setFieldValue("deviceType", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        deviceType: updatedValue
                                                    }));

                                                    return;
                                                }
                                                formik.setFieldValue("deviceType", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, deviceType: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id} >
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Device Type"
                                                    error={
                                                        formik.touched.deviceType &&
                                                        Boolean(formik.errors.deviceType)
                                                    }
                                                    helperText={
                                                        formik.touched.deviceType &&
                                                        formik.errors.deviceType
                                                    }
                                                />
                                            )}
                                        />
                                    </Grid>

                                    <Grid key={2} item size={2}>

                                        <Autocomplete id="processStatus" name="processStatus"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownProcessStatus || []}
                                            value={formik.values.processStatus || []}

                                            onChange={(event, newValue, reason, details) => {
                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.processStatus.length === dropdownProcessStatus.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownProcessStatus;

                                                    formik.setFieldValue("processStatus", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        processStatus: updatedValue
                                                    }));

                                                    return;
                                                }
                                                formik.setFieldValue("processStatus", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, processStatus: newValue };
                                                    console.log(updated);
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id}>
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Asset Status"
                                                    error={
                                                        formik.touched.processStatus &&
                                                        Boolean(formik.errors.processStatus)
                                                    }
                                                    helperText={
                                                        formik.touched.processStatus &&
                                                        formik.errors.processStatus
                                                    }
                                                />
                                            )}
                                        />

                                    </Grid>

                                    <Grid key={3} item size={2}>

                                        <Autocomplete id="location" name="location"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownLoc || []}
                                            value={formik.values.location || []}

                                            onChange={(event, newValue, reason, details) => {
                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.location.length === dropdownLoc.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownLoc;

                                                    formik.setFieldValue("location", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        location: updatedValue
                                                    }));

                                                    handleChangeLocation(updatedValue);

                                                    return;
                                                }
                                                formik.setFieldValue("location", newValue);
                                                handleChangeLocation(newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, location: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id}>
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.value}</Typography>
                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Location"
                                                    error={
                                                        formik.touched.location &&
                                                        Boolean(formik.errors.location)
                                                    }
                                                    helperText={
                                                        formik.touched.location &&
                                                        formik.errors.location
                                                    }
                                                />
                                            )}
                                        />

                                    </Grid>

                                    <Grid key={4} size={2}>

                                        <Autocomplete id="assetSpecificLocation" name="assetSpecificLocation"
                                            multiple
                                            disableCloseOnSelect
                                            disablePortal

                                            sx={{
                                                width: '100%',
                                                "& .MuiInputBase-input": { fontSize: "0.75rem" },
                                                "& .MuiInputLabel-root": { fontSize: "0.75rem" },
                                                "& .MuiInputBase-root": { fontSize: "0.75rem" },
                                                "& .MuiAutocomplete-option": { fontSize: "0.5rem" }
                                            }}

                                            options={dropdownSpecificLocation || []}
                                            value={formik.values.assetSpecificLocation || []}

                                            onChange={(event, newValue, reason, details) => {

                                                // If Select All clicked
                                                if (details?.option?.id === -1) {

                                                    const isAllSelected =
                                                        formik.values.assetSpecificLocation.length === dropdownSpecificLocation.length;

                                                    const updatedValue = isAllSelected
                                                        ? []
                                                        : dropdownSpecificLocation;

                                                    formik.setFieldValue("assetSpecificLocation", updatedValue);

                                                    setInitialValues(prev => ({
                                                        ...prev,
                                                        assetSpecificLocation: updatedValue
                                                    }));

                                                    return;
                                                }

                                                formik.setFieldValue("assetSpecificLocation", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, assetSpecificLocation: newValue };
                                                    console.log(updated);
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) => String(option?.value ?? "")}

                                            isOptionEqualToValue={(option, value) =>
                                                option.id === value.id
                                            }

                                            renderOption={(props, option, { selected }) => (
                                                <li {...props} key={option.id} >
                                                    <Checkbox sx={{ p: 0.15 }}
                                                        checked={selected}
                                                    />
                                                    <Typography sx={{ fontSize: "0.75rem", paddingLeft: 0.5 }}> {option.asset_specific_location}</Typography>

                                                </li>
                                            )}

                                            renderTags={(selected, getTagProps) =>
                                                selected.length > 0 ? `${selected.length} selected` : ""
                                            }

                                            fullWidth

                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Asset Specific Location"
                                                    error={
                                                        formik.touched.assetSpecificLocation &&
                                                        Boolean(formik.errors.assetSpecificLocation)
                                                    }
                                                    helperText={
                                                        formik.touched.assetSpecificLocation &&
                                                        formik.errors.assetSpecificLocation
                                                    }
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid key={5} size={2}>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <DatePicker
                                                label="Select Date"
                                                value={formik.values.reportDate}
                                                onChange={(newValue) => {
                                                    formik.setFieldValue("reportDate", newValue);
                                                    setInitialValues(prev => {
                                                        const updated = { ...prev, reportDate: newValue };
                                                        console.log(updated);
                                                        return updated;
                                                    });
                                                }}
                                                views={["year", "month", "day"]}
                                                openTo="day"
                                                format="DD-MM-YYYY"
                                                slotProps={{ textField: { fullWidth: true } }}
                                            />
                                        </LocalizationProvider>
                                    </Grid>
                                </Grid>

                                <Button type="submit" variant='contained' color='primary' size='small' sx={{ m: 1, textTransform: 'none' }}>
                                    Submit
                                </Button>

                                <Button variant='contained' color='primary' size='small' onClick={reportDownload} sx={{ m: 1, textTransform: 'none' }}>
                                    To Excel</Button>

                            </Form>
                        )}
                    </Formik>
                </Paper>
            </Box>
            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default ReportsAssetDaily;