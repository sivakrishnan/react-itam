import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Switch } from '@mui/material';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import downloadAsExcel from "../Common/DownloadAsExcel";
import getCurrentTimestamp from "../Common/GetCurrentTimestamp";
import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import * as XLSX from "xlsx";
import { useAuthProvider } from '../Auth';

function OperAddAssetBulk() {

    // const { user } = useAuthProvider();
    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);
    const [excelData, setExcelData] = useState([]);
    const [templateHeader, setTemplateHeader] = useState([]);
    const [excelError, setExcelError] = useState('');

    const InitialData = {
        id: 0,
        txtVendorName: '',
        status: 1,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),
    };

    const [initialValues, setInitialValues] = useState(InitialData);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const validationSchema = Yup.object({
        txtVendorName: Yup.string().required('Required')
            .test(
                'check-exist',
                'Data already exists',
                async (value) => {
                    if (!value) return true;
                    const res = await axiosClient.post(
                        EndPoints.VENDORNAME.CHECKEXIST + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.vend_id : 0),
                        JSON.stringify(value),
                        { headers: { "Content-Type": "application/json" } }
                    );
                    return res.data.isValid;
                }
            )
    });

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const fetchData = async () => {
        const apiEndPoint = EndPoints.ADD_ASSET.GET_ASSET_BULKUPLOAD_TEMPLATE;
        axiosClient.post(apiEndPoint)
            .then((res) => {
                if (res.data.isSuccess) {
                    setTemplateHeader(res.data.data.map(x => x.columnname));
                }
            })
            .catch((err) => console.error(err));
    };

    const handleStatusChange = (Id, checked, row) => {

        const obj = { ...row.original, status: checked ? 1 : 0, last_update_on: new Date() };

        const apiEndPoint = EndPoints.VENDORNAME.UPDATE;
        axiosClient
            .post(apiEndPoint, obj)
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
                console.error("Status update failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });
    };

    const handleClickOpen = () => {
        setSelectedRow(null);
        setInitialValues(InitialData);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleEdit = (rowData) => {
        setSelectedRow(rowData);
        setInitialValues({
            id: rowData.vend_id,
            txtVendorName: rowData.vendor_name,
            status: rowData.status,

            created_by: rowData.created_by,
            created_id: rowData.created_id,
            created_on: rowData.created_on,
            last_update_by: rowData.last_update_by,
            last_update_id: rowData.last_update_id,
            last_update_on: rowData.last_update_on,
        });
        setOpen(true);
    };

    const onSubmit = (values, { resetForm }) => {
        const apiEndPoint = selectedRow ? EndPoints.VENDORNAME.UPDATE : EndPoints.VENDORNAME.INSERT;
        setSelectedRow(null);

        const payload = {
            vend_id: values.id,
            vendor_name: values.txtVendorName,
            status: values.status,

            created_by: values.created_by,
            created_id: values.created_id,
            created_on: selectedRow ? values.created_on : new Date(),
            last_update_by: values.last_update_by,
            last_update_id: values.last_update_id,
            last_update_on: new Date(),
        };

        axiosClient
            .post(apiEndPoint, payload)
            .then((res) => {
                if (res.data.isSuccess) {
                    resetForm();
                    handleClose();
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

    const handleAssetBulkuploadDownloadTemplate = (event) => {
        const apiEndPoint = EndPoints.ADD_ASSET.GET_ASSET_BULKUPLOAD_TEMPLATE;
        axiosClient
            .post(apiEndPoint)
            .then((res) => {
                if (res.data.isSuccess) {
                    if (res.data.isValid) {
                        let templateData = [];
                        const template =
                            res.data.data.reduce((obj, item) => {
                                obj[item.columnname] = "";
                                return obj;
                            }, {});
                        templateData.push(template);
                        const filaName = `${'Asset_Details'}-${getCurrentTimestamp()}${'.xlsx'}`;
                        downloadAsExcel(templateData, filaName, "Asset_Details");
                    }
                    else {
                        console.log(res.data.data);
                        setSnackbar({
                            open: true,
                            message: res.data.resMsg,
                            severity: "error",
                        });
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

    const handleAssetBulkupload = (event) => {
        if (excelData.length > 0) {
            const apiEndPoint = `${EndPoints.ADD_ASSET.BULKINSERT_ASSET}?CreatedBy=${user_id}`;
            axiosClient
                .post(apiEndPoint, excelData)
                .then((res) => {
                    if (res.data.isSuccess) {
                        if (res.data.isValid) {
                            fetchData();
                            setSnackbar({
                                open: true,
                                message: res.data.resMsg,
                                severity: "success",
                            });
                        }
                        else {
                            console.log(res.data.data);
                            setSnackbar({
                                open: true,
                                message: res.data.resMsg,
                                severity: "error",
                            });
                            const filaName = `${'ValidationError'}-${getCurrentTimestamp()}${'.xlsx'}`;
                            downloadAsExcel(res.data.data, filaName, "ValidationError");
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
        }
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });

            const firstSheetName = workbook.SheetNames[0];

            const firstSheet = workbook.Sheets[firstSheetName];

            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
            console.log('templateHeader:', templateHeader);
            const expectedHeaders = templateHeader;
            const actualHeaders = Object.keys(jsonData[0] || {});
            const isValid =
                expectedHeaders.length === actualHeaders.length &&
                expectedHeaders.every((h, i) => h === actualHeaders[i]);

            if (!isValid) {
                setExcelData([]);
                console.error('excel not in correct format');
                setExcelError(`Invalid headers! Expected: ${expectedHeaders.join(', ')}`);
                return;
            }
            setExcelError('');
            setExcelData(jsonData);
            console.log(" Excel Data:", jsonData);
            // alert(`Read ${jsonData.length} rows from ${firstSheetName}`);
        };

        reader.readAsArrayBuffer(file);
    };

    return (
        <div>
            <Button variant='contained' color='primary' size='small'
                onClick={handleClickOpen}>
                Add
            </Button>
            <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleFileUpload}
            />
            {excelError && <p style={{ color: 'red' }}>{excelError}</p>}
            {/* {excelData.length > 0 && (
                <pre>{JSON.stringify(excelData, null, 2)}</pre>
            )} */}
            <Button variant='contained' color='primary' size='small'
                onClick={handleAssetBulkuploadDownloadTemplate}>
                Download Template
            </Button>
            <Button variant='contained' color='primary' size='small'
                onClick={handleAssetBulkupload}>
                Upload
            </Button>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default OperAddAssetBulk;