import React from 'react';
import { useEffect, useState } from 'react';
import axiosClient from '../Common/AxiosClient';
import { EndPoints } from "../Common/EndPoints";
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { useParams } from "react-router-dom";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { createColumnHelper } from '@tanstack/react-table';
import CommonTanStackReactTable from '../CommonReactTableStructure/CommonTanStackReactTable';
import { useAuthProvider } from '../Auth';
import { ColumnFormatterMap } from '../Common/ColumnFormatterMap';

function OperMoveAssetQueue() {
    const columnHelper = createColumnHelper();
    const { user_id, login_id, designation } = JSON.parse(localStorage.getItem("userData"));
    const { pageType } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuthProvider();
    const InitialData = [];

    const [masGridData, setmasGridData] = useState([]);
    const [columnDetail, setColumnDetail] = useState([]);
    const [columnOrder, setColumnOrder] = useState([]);

    const [initialValues, setInitialValues] = useState(InitialData);

    useEffect(() => {
        fetchData();
        console.log('history data: ', masGridData);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pageType]);

    const fetchData = () => {
        const endPoints = `${EndPoints.MOVE_ASSET.GET_MOVE_ASSET_QUEUE_BYPAGETYPE}`;
        axiosClient.post(endPoints, pageType)
            .then((res) => {
                setColumnOrder(res.data.schemaDetails.map(x => x.accessor));
                console.log('data--->', res.data.data);
                console.log('schemaDetails--->', res.data.schemaDetails);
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
                        {
                            id: 'asset_mov_id',
                            accessorKey: 'asset_mov_id',
                            header: 'Asset ID',
                            enableSorting: true,
                            enableFilters: true,
                            cell: ({ row, getValue }) => {

                                return (
                                    <Link to={`/assethome/${row.original.id}/${pageType}`}>
                                        {getValue()}
                                    </Link>
                                );

                            }
                        },
                        ...res.data.schemaDetails.filter(col => col.accessorKey !== 'asset_mov_id').map(col => {
                            if (col.formatter) {
                                return {
                                    ...col,
                                    cell: ({ getValue, row }) =>
                                        ColumnFormatterMap[col.formatter]?.(getValue(), row.original.statusId) ?? getValue()
                                };
                            }
                            return col;
                        }),
                    ]);
            })
            .catch((err) => console.error(err));
    };

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };
    const handleBack = () => {
        navigate(`/setupfieldreport`);
    };

    return (
        <div>
            <label>Asset For {pageType} Queue</label>

            <CommonTanStackReactTable ColumnOrder={columnOrder} GridData={masGridData} ColumnDetail={columnDetail} ></CommonTanStackReactTable>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default OperMoveAssetQueue;