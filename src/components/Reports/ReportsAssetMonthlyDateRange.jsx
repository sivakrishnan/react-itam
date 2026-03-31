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
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import downloadAsExcel from '../Common/DownloadAsExcel';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function ReportsAssetMonthlyDateRange() {

    const columnHelper = createColumnHelper();

    const InitialData = {
        deviceType: [],
        location: [],
        processStatus: [],
        fromDate: dayjs(),
        toDate: dayjs(),
        isInitialLoad: true,
    };

    const SELECT_ALL = { id: -1, value: "Select All" };

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);


    const [pageType, setPageType] = useState("");
    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdownDT, setDropdownDT] = useState([]);
    const [dropdownLoc, setDropdownLoc] = useState([]);
    const [dropdownProcessStatus, setDropdownProcessStatus] = useState([]);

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

    const onSubmit = (values) => {

        let reportData = {
            deviceType: values.deviceType.map(x => x.value),
            location: values.location.map(x => x.value),
            processStatus: values.processStatus.map(x => x.id),
            fromDate: values.fromDate ? values.fromDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            toDate: values.toDate ? values.toDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            isInitialLoad: false
        };
        getReport(reportData);
    };


    const getReport = (reportData) => {
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET__MONTHLY;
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
                                enableFilters: false,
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
    };
    const reportDownload = () => {
        const apiEndPoint = EndPoints.REPORT_ASSET.REPORT_ASSET__MONTHLY;
        let reportData = {
            deviceType: initialValues.deviceType.map(x => x.value),
            location: initialValues.location.map(x => x.value),
            processStatus: initialValues.processStatus.map(x => x.id),
            fromDate: initialValues.fromDate ? initialValues.fromDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            toDate: initialValues.toDate ? initialValues.toDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            isInitialLoad: false
        };

        console.log('reportData--->', reportData);
        axiosClient
            .post(apiEndPoint, reportData)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log('res.data.data--->', res.data.data);
                    const filaName = `${'Monthly_Report'}-${getCurrentTimestamp()}${'.xlsx'}`;
                    downloadAsExcel(res.data.data, filaName, "Monthly_Report");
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
                            Asset Monthly/Date Range Report
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Report / Asset Monthly/Date Range Report
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>

            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Formik initialValues={initialValues} enableReinitialize onSubmit={onSubmit}>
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

                                                    return;
                                                }
                                                formik.setFieldValue("location", newValue);
                                                setInitialValues(prev => {
                                                    const updated = { ...prev, location: newValue };
                                                    return updated;
                                                });
                                            }}

                                            getOptionLabel={(option) =>
                                                typeof option === "string" ? option : option?.value ?? ""
                                            }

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


                                    <Grid key={5} size={2}>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <DatePicker
                                                label="From Date"
                                                value={formik.values.fromDate}
                                                onChange={(newValue) => {
                                                    formik.setFieldValue("fromDate", newValue);
                                                    setInitialValues(prev => {
                                                        const updated = { ...prev, fromDate: newValue };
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

                                    <Grid key={4} size={2}>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <DatePicker
                                                label="To Date"
                                                value={formik.values.toDate}
                                                onChange={(newValue) => {
                                                    formik.setFieldValue("toDate", newValue);
                                                    setInitialValues(prev => {
                                                        const updated = { ...prev, toDate: newValue };
                                                        return updated;
                                                    });
                                                }}
                                                views={["year", "month", "day"]}
                                                openTo="day"
                                                format="DD-MM-YYYY"
                                                sx={{ fontSize: "0.75rem" }}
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

export default ReportsAssetMonthlyDateRange;