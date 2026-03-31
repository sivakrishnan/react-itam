import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from './Common/AxiosClient';
import { API_STATIC_FOLDER_ASSETIMAGE, EndPoints } from "./Common/EndPoints";
import { ColumnFormatterMap } from './Common/ColumnFormatterMap';
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from 'dayjs';
import { Button, Autocomplete, TextField, Grid, Checkbox, Card, CardContent, CardHeader, CardMedia, Typography, Paper } from '@mui/material';
import { Form, Formik } from 'formik';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import ITAMSnackbar from './Common/ITAMSnackbar';
import { ProcessStatus } from './Reports/ProcessStatus';
import CoverageSplit from './Chart/CoverageSplit';
import RenewalDueStatus from './Chart/RenewalDueStatus';

function Dashboard() {

    const InitialData = {
        deviceType: [],
        location: [],
        processStatus: [], // approved
        fromDate: dayjs('2018-01-01'),
        toDate: dayjs(),
    };

    const [initialValues, setInitialValues] = useState(InitialData);
    const [dropdownDT, setDropdownDT] = useState([]);
    const [dropdownLoc, setDropdownLoc] = useState([]);
    const [dropdownProcessStatus, setDropdownProcessStatus] = useState([]);
    const [masGridData, setmasGridData] = useState([]);

    const [dashMain, setDashMain] = useState([]);
    const [dashRenewal, setDashRenewal] = useState([]);
    const [dashCompwise, setDashCompwise] = useState([]);
    const [dashStatuswise, setDashStatuswise] = useState([]);

    const [dashComponent, setDashComponent] = useState([]);
    const [dashColumn, setDashColumn] = useState([]);

    const [dashComponentRenewal, setDashComponentRenewal] = useState([]);
    const [dashColumnRenewal, setDashColumnRenewal] = useState([]);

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
        //axiosClient.post(EndPoints.ADD_ASSET.GET_ADD_ASSET_INITIAL_DROPDOWN)
        axiosClient.post(EndPoints.DASHBOARD.GET_DASHBOARD_MAIN)
            .then((res) => {
                // setDropdownDT(res.data.data.lstDT);
                // setDropdownLoc(res.data.data.lstLoc);
                // setDropdownProcessStatus(ProcessStatus.map(x => x.id == 6));
                //getData(initialValues);
                const pivotedData = pivotData(res.data.data.lstMain);
                console.log('pivotedData----->', pivotedData);
                const components = [...new Set(res.data.data.lstMain.map(x => x.component_name))];
                setDashComponent(components);
                const columns = ["Coverage Type", ...components, "Count"];
                setDashColumn(columns);

                setDashMain(pivotedData);

                const pivotDataRenew = pivotDataRenewal(res.data.data.lstRenewal);
                console.log('pivotDataRenew----->', pivotDataRenew);
                const componentRenewal = [...new Set(res.data.data.lstRenewal.map(x => x.component_name))];
                setDashComponentRenewal(componentRenewal);
                const columnRenewal = ["Renewal Status", ...componentRenewal, "Count"];
                setDashColumnRenewal(columnRenewal);

                setDashRenewal(pivotDataRenew);

                // setDashStatuswise(res.data.data.lstStatuswise);
                // setDashCompwise(res.data.data.lstCompwise);
            })
            .catch((err) => console.error(err));
    };

    const onSubmit = (values) => {
        getData(values);
    };

    const pivotData = (data) => {
        const result = {};

        // Get dynamic columns
        const components = [...new Set(data.map(x => x.component_name))];

        data.forEach(({ assetstatus, component_name, total }) => {
            if (!result[assetstatus]) {
                result[assetstatus] = { "Coverage Type": assetstatus };

                // initialize columns with 0
                components.forEach(c => result[assetstatus][c] = 0);
            }

            result[assetstatus][component_name] = total;
        });

        // Calculate row totals
        return Object.values(result).map(row => {
            const count = components.reduce((sum, c) => sum + (row[c] || 0), 0);
            return { ...row, Count: count };
        });
    };

    const pivotDataRenewal = (data) => {
        const result = {};

        // Get dynamic columns
        const components = [...new Set(data.map(x => x.component_name))];

        data.forEach(({ renewalstatus, component_name, total }) => {
            if (!result[renewalstatus]) {
                result[renewalstatus] = { "Renewal Status": renewalstatus };

                // initialize columns with 0
                components.forEach(c => result[renewalstatus][c] = 0);
            }

            result[renewalstatus][component_name] = total;
        });

        // Calculate row totals
        return Object.values(result).map(row => {
            const count = components.reduce((sum, c) => sum + (row[c] || 0), 0);
            return { ...row, Count: count };
        });
    };


    const getData = (values) => {
        const apiEndPoint = EndPoints.DASHBOARD.GET_DASHBOARD_DATA;
        let reportData = {
            deviceType: values.deviceType.map(x => x.value),
            location: values.location.map(x => x.value),
            processStatus: [6],
            fromDate: values.fromDate ? values.fromDate.format("YYYY-MM-DDTHH:mm:ss") : null,
            toDate: values.toDate ? values.toDate.endOf('day').format("YYYY-MM-DDTHH:mm:ss") : null,
        };
        axiosClient
            .post(apiEndPoint, reportData)
            .then((res) => {
                if (res.data.isSuccess) {
                    console.log(res.data.data);
                    setmasGridData(res.data.data);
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

    const handleError = (e) => {
        e.target.src = `${API_STATIC_FOLDER_ASSETIMAGE}/no-image.png`;
    };

    return (
        <div>
            <Formik initialValues={initialValues} enableReinitialize onSubmit={onSubmit}>
                {formik => (
                    <Form>

                        <br />
                        <Grid container spacing={2} sx={{ p: 2 }}>

                            <Grid key={0} item size={6}>
                                <table border="1">
                                    <thead>
                                        <tr>
                                            {dashColumnRenewal.map(col => (
                                                <th key={col}>{col}</th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {dashRenewal.map((row, i) => (
                                            <tr key={i}>
                                                {dashColumnRenewal.map(col => (
                                                    <td key={col}>{row[col]}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Grid>
                            <Grid key={1} item size={6}>

                                <RenewalDueStatus data={dashRenewal} basicKey="Renewal Status"></RenewalDueStatus>

                            </Grid>
                            <Grid key={2} item size={6}>
                                <table border="1">
                                    <thead>
                                        <tr>
                                            {dashColumn.map(col => (
                                                <th key={col}>{col}</th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {dashMain.map((row, i) => (
                                            <tr key={i}>
                                                {dashColumn.map(col => (
                                                    <td key={col}>{row[col]}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Grid>
                            <Grid key={3} item size={6}>

                                {/* <CoverageSplit></CoverageSplit> */}
                                 <RenewalDueStatus data={dashMain} basicKey="Coverage Type"></RenewalDueStatus>

                            </Grid>


                        </Grid>
                        <br />

                    </Form>
                )}
            </Formik>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default Dashboard;