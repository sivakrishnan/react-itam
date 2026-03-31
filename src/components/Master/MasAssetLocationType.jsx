import React from 'react';
import { useEffect, useState } from 'react';
import {
    Button, Dialog, DialogTitle, DialogContent, DialogActions
    , Switch, MenuItem, Select, Paper, Typography, Box
} from '@mui/material';
import TextField from '@mui/material/TextField';
import axiosClient from '../Common/AxiosClient';
import { Formik, Form } from 'formik';
import { EndPoints } from "../Common/EndPoints";
import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import downloadAsExcel from '../Common/DownloadAsExcel';
import getCurrentTimestamp from '../Common/GetCurrentTimestamp';
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function MasAssetLocationType() {

    const columnHelper = createColumnHelper();
    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);

    const [ddlLocationData, setddlLocationData] = useState([]);
    const [selectedLocationId, setSelectedLocationId] = useState(0);

    const [ddlCategoryData, setddlCategoryData] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(0);

    const InitialData = {
        id: 0,
        ddllocationid: 0,
        ddlcategoryid: 0,
        txtassetlocationtype: '',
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

        ddllocationid: Yup.number()
            .typeError('Must be a number')
            .required('Required')
            .notOneOf([0], 'Please Select Location'),

        ddlcategoryid: Yup.number()
            .typeError('Must be a number')
            .required('Required')
            .notOneOf([0], 'Please Select Asset Location Category'),

        txtassetlocationtype: Yup.string()
            .required('Required')
            .test(
                'check-exist',
                'Data already exists',
                async function (value) {
                    if (!value) return true;
                    const { ddllocationid, ddlcategoryid } = this.parent;
                    try {
                        const res = await axiosClient.post(
                            EndPoints.ASSETLOCATIONTYPE.CHECKEXIST + "?isInsert=" + (selectedRow ? false : true) + "&id=" + (selectedRow ? selectedRow.id : 0),
                            JSON.stringify({
                                LocationId: ddllocationid,
                                AssetLocationCategoryId: ddlcategoryid,
                                AssetLocationType: value
                            }),
                            { headers: { "Content-Type": "application/json" } }
                        );
                        return res.data.isValid;
                    } catch (error) {
                        console.error('Validation API error:', error);
                        return false;
                    }
                }
            )
    });

    useEffect(() => {
        fetchddlLocation();
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchddlLocation = () => {
        axiosClient.post(EndPoints.LOCATION.GETACTIVE)
            .then((res) => {
                setddlLocationData(res.data.data);
            })
            .catch((err) => console.error(err));
    };

    const fetchddlCategoryByLocId = (locId) => {
        axiosClient.post(EndPoints.ASSETLOCATIONCATEGORY.GETCATEGORYBYLOCID + "?locId=" + locId)
            .then((res) => {
                setddlCategoryData(res.data.data);
            })
            .catch((err) => console.error(err));
    };

    const fetchData = () => {
        axiosClient.post(EndPoints.ASSETLOCATIONTYPE.GETALL)
            .then((res) => {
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
                        ...res.data.schemaDetails.filter(col => col.accessorKey !== 'status').map(col => {
                            if (col.formatter) {
                                return {
                                    ...col,
                                    cell: ({ getValue }) =>
                                        ColumnFormatterMap[col.formatter]?.(getValue()) ?? getValue()
                                };
                            }
                            return col;
                        }),
                        columnHelper.display({
                            id: 'action',
                            header: 'Action',
                            accessorKey: 'Action',
                            enableSorting: false,
                            enableColumnFilter: false,

                            cell: ({ row }) => (
                                <Button
                                    variant="contained"
                                    size="small"
                                    color="primary"
                                    sx={{
                                        fontSize: "0.7rem", textAlign: "center", minWidth: "auto", padding: "2px  8px",
                                        minHeight: "24px", textTransform: "none",
                                    }}
                                    onClick={() => handleEdit(row.original)}
                                >
                                    Edit
                                </Button>
                            ),
                        }),
                        columnHelper.accessor('status', {
                            id: 'status',
                            header: 'Status',
                            accessorKey: 'Status',
                            enableColumnFilter: false,
                            enableSorting: true,

                            cell: ({ row, getValue }) => (
                                <Switch
                                    size="small"
                                    checked={Boolean(getValue())}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            row.original.area_id,
                                            e.target.checked,
                                            row
                                        )
                                    }
                                    color="primary"
                                />
                            ),
                        }),
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const handleStatusChange = (Id, checked, row) => {

        const obj = {
            ...row.original, status: checked ? 1 : 0
            , last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date()
        };

        const apiEndPoint = EndPoints.ASSETLOCATIONTYPE.UPDATE;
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
        console.log('rowData:', rowData);
        setSelectedRow(rowData);
        fetchddlCategoryByLocId(rowData.location_id);
        setInitialValues({
            id: rowData.id,

            ddllocationid: rowData.location_id,
            ddlcategoryid: rowData.asset_location_category,
            txtassetlocationtype: rowData.asset_location_type,
            status: rowData.status,

            created_by: rowData.created_by,
            created_id: rowData.created_id,
            created_on: rowData.created_on,
            last_update_by: login_id,
            last_update_id: user_id?.toString() ?? null,
            last_update_on: new Date(),
        });
        setOpen(true);
    };

    const onSubmit = (values, { resetForm }) => {
        const apiEndPoint = selectedRow ? EndPoints.ASSETLOCATIONTYPE.UPDATE : EndPoints.ASSETLOCATIONTYPE.INSERT;
        setSelectedRow(null);
        const payload = {
            id: values.id,
            location_id: values.ddllocationid,
            asset_location_category: values.ddlcategoryid,
            asset_location_type: values.txtassetlocationtype,
            status: values.status,

            created_by: selectedRow ? values.created_by : login_id,
            created_id: selectedRow ? values.created_id : user_id?.toString() ?? null,
            created_on: selectedRow ? values.created_on : new Date(),
            last_update_by: values.last_update_by,
            last_update_id: values.last_update_id,
            last_update_on: selectedRow ? values.last_update_on : null,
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

    const handleChangeddlLocation = (e) => {
        setSelectedLocationId(e.target.value);
        setInitialValues({ ...initialValues, ddllocationid: e.target.value, ddlcategoryid: 0 });
        fetchddlCategoryByLocId(e.target.value);
        setSelectedCategoryId(0);
    };

    const handleChangeddlCategory = (e) => {
        setSelectedCategoryId(e.target.value);
        setInitialValues({ ...initialValues, ddlcategoryid: e.target.value });
    };

    const handleDownloadExcel = () => {
        const filaName = `${'IT Asset Management'}-${getCurrentTimestamp()}${'.xlsx'}`;
        downloadAsExcel(masGridData, filaName, "ValidationError");
    };

    return (
        <div>
            <Box sx={{ p: 1, justifyContent: "space-between", alignItems: "center" }}>
                <Paper elevation={5}>
                    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                        {/* LEFT SIDE */}
                        <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                            Manage Asset Location Type
                        </Typography>

                        {/* RIGHT SIDE */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                            <Button
                                sx={{ textTransform: 'none' }}
                                variant='contained'
                                color='primary'
                                size='small'
                                onClick={handleClickOpen}
                            >
                                Add
                            </Button>
                            <Button
                                sx={{ textTransform: 'none' }}
                                variant='contained'
                                color='primary'
                                size='small'
                                onClick={handleDownloadExcel}
                            >
                                Excel
                            </Button>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 'Black' }}>
                                Manage Setting/Manage Asset Location Type
                            </Typography>
                        </Box>
                    </Box>
                </Paper>
            </Box>
            <Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={onSubmit}>
                {
                    (formik) => {
                        return (
                            <Dialog open={open} onClose={handleClose}>

                                <DialogTitle>{(selectedRow ? 'Edit' : 'Add') + ' Asset Location Type'}</DialogTitle>
                                <Form>
                                    <DialogContent>

                                        <Select
                                            id="ddllocationid"
                                            name="ddllocationid"
                                            value={formik.values.ddllocationid}
                                            onChange={handleChangeddlLocation}
                                            onBlur={formik.handleBlur}
                                            label="Select Location"
                                            size='small'
                                        >
                                            <MenuItem key='0' value='0'>
                                                <em>Select Location</em>
                                            </MenuItem>
                                            {ddlLocationData.map((option) => (
                                                <MenuItem key={option.loc_id} value={option.loc_id}>
                                                    {option.location}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <br />
                                        <br />

                                        <Select
                                            id="ddlcategoryid"
                                            name="ddlcategoryid"
                                            value={formik.values.ddlcategoryid}
                                            onChange={handleChangeddlCategory}
                                            onBlur={formik.handleBlur}
                                            label="Select Asset Location Category"
                                            size='small'
                                        >
                                            <MenuItem key='0' value='0'>
                                                <em>Select Asset Location Category</em>
                                            </MenuItem>
                                            {ddlCategoryData.map((option) => (
                                                <MenuItem key={option.id} value={option.id}>
                                                    {option.asset_location_category}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <br />
                                        <br />

                                        <TextField id="txtassetlocationtype" name='txtassetlocationtype' label='Asset Location Type' size='small'
                                            onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.txtassetlocationtype}
                                            error={formik.touched.txtassetlocationtype && Boolean(formik.errors.txtassetlocationtype)}
                                            helperText={formik.touched.txtassetlocationtype && formik.errors.txtassetlocationtype}
                                        >
                                        </TextField>

                                    </DialogContent>
                                    <DialogActions>
                                        <Button variant='contained' color='error' size='small' onClick={handleClose} sx={{ textTransform: 'none' }}>Cancel</Button>

                                        <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} disabled={!formik.isValid}>
                                            {selectedRow ? "Update" : "Submit"}
                                        </Button>
                                    </DialogActions>
                                </Form>
                            </Dialog>
                        );
                    }
                }
            </Formik>
            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div >
    );
}

export default MasAssetLocationType;