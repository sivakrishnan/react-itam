import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { Button } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';



function SetupFieldReport() {
    const columnHelper = createColumnHelper();
    const navigate = useNavigate();
    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);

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
        console.log('data:', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchData = async () => {
        axiosClient.post(EndPoints.DEVICETYPE.GET_DEVICETYPE_FOR_REPORT)
            .then((res) => {
                setColumnOrder(res.data.schemaDetails.map(x => x.accessorKey));
                setmasGridData(res.data.data);
                setColumnDetail(
                    [
                        columnHelper.display({
                            id: 'sno',
                            header: 'S.No',
                            accessorKey: 'S.No',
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
                            id: 'actions',
                            header: 'Action',
                            accessorKey: 'Actions',
                            enableSorting: false,
                            enableColumnFilter: false,

                            cell: ({ row }) => (
                                <Button
                                    variant="contained"
                                    size="small"
                                    sx={{ textTransform: 'none' }}
                                    color="primary"
                                    onClick={() => handleEdit(row.original)}
                                >
                                    Edit
                                </Button>
                            ),
                        }),
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const handleEdit = (rowData) => {
        navigate(`/setupfieldreportselect/${rowData.dev_id}/${rowData.device_type}`, {
            state: { fromSetupFieldReport: true }
        });
    };
    return (
        <div>
            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default SetupFieldReport;