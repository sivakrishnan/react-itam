import React from 'react';
import { useMemo } from 'react';
import { ListItemText, MenuItem, Paper, TextField, Select, Typography } from '@mui/material';
import { Button, Stack, Box } from '@mui/material';
import { useTable, useSortBy, useFilters, useGlobalFilter, usePagination, useRowSelect, useColumnOrder } from 'react-table';
//import MOCK_DATA from '../MOCK_DATA.json'
//import { COLUMNS } from '../CommonReactTableStructure/CommonReactTableColumns'
import { CommonReactTableColumnFilter } from './CommonReactTableColumnFilter';
import { CommonReactTableGlobalFilter } from './CommonReactTableGlobalFilter';
// import { Checkbox } from '../Checkbox'
import CommonReactTableShowHideColumn from './CommonReactTableShowHideColumn';
import './table.css';
import { useAuthProvider } from "../Auth";

function CommonReactTable(props) {

    const { GridData, ColumnDetail, ColumnOrder } = props;

    const { user } = useAuthProvider();

    //const data = useMemo(() => MOCK_DATA, [])
    const data = useMemo(() => GridData, [GridData]);
    //const data = GridData;

    //const columns = useMemo(() => COLUMNS, [])
    const columns = useMemo(() => ColumnDetail, [ColumnDetail]);
    //const columns = ColumnDetail;
    //let columns = useMemo(() => ColumnDetail, [ColumnDetail]);

    //const rowIndexRef = useRef()

    const columnOrder = useMemo(() => ColumnOrder, [ColumnOrder]);

    const defaultColumn = useMemo(() => {
        return {
            Filter: CommonReactTableColumnFilter
        };
    }, []);

    const tableInstance = useTable({
        columns,
        data,
        defaultColumn,
        initialState: {
            pageIndex: 0,
            columnOrder: columnOrder,
        },

    }, useFilters, useGlobalFilter, useSortBy, useColumnOrder, usePagination, useRowSelect);

    const { getTableProps, getTableBodyProps, headerGroups
        , rows
        , page, prepareRow
        , nextPage, canNextPage, previousPage, canPreviousPage, pageOptions
        , gotoPage, pageCount
        , setPageSize
        //, selectedFlatRows
        , state, setGlobalFilter
        , allColumns, getToggleHideAllColumnsProps, setAllFilters
    } = tableInstance;

    const { globalFilter } = state;
    const { state: { pageIndex, pageSize } } = tableInstance;


    // const handleEdit = (rowData) => {
    //     console.log("Editing:", rowData);
    //     // Example: Open dialog with pre-filled data
    //     // setSelectedRow(rowData);
    //     // setOpen(true);
    // };

    return (
        <>
            <Paper elevation={24} >
                <Box
                    sx={{
                        // backgroundColor: "lightblue",
                        padding: 2,
                        // borderRadius: 2,
                        textAlign: "center",
                    }}
                >
                    <Stack direction="row" spacing={.5}>
                        <CommonReactTableGlobalFilter filter={globalFilter} setFilter={setGlobalFilter}></CommonReactTableGlobalFilter>

                        <CommonReactTableShowHideColumn allColumns={allColumns}
                            getToggleHideAllColumnsProps={getToggleHideAllColumnsProps} ></CommonReactTableShowHideColumn>
                        <Button variant='contained' size='small'
                            onClick={() => {
                                setGlobalFilter(undefined);
                                setAllFilters([]);
                            }}
                        // style={{ marginLeft: "10px" }}
                        >
                            Clear Filters
                        </Button>
                    </Stack>
                </Box>
                <table {...getTableProps()}>

                    <thead>
                        {headerGroups.map(headerGroup => {
                            const { key, ...rest } = headerGroup.getHeaderGroupProps();
                            return (
                                <tr key={key} {...rest}>
                                    {headerGroup.headers.map(column => {
                                        const { key: colKey, ...colRest } = column.getHeaderProps(column.getSortByToggleProps());
                                        return (
                                            <th key={colKey} {...colRest} style={{ backgroundColor: user?.color??"#179642ff" }}>
                                                {column.render('Header')}
                                                <span>
                                                    {/* {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''} */}
                                                    {column.isSorted && (column.isSortedDesc ? ' 🔽' : ' 🔼')}
                                                </span>
                                                {column.canFilter ? (
                                                    <TextField
                                                        color='primary'
                                                        style={{ backgroundColor: 'white' }}
                                                        size="small"
                                                        variant="outlined"
                                                        // placeholder={`Search ${column.Header}`}
                                                        value={column.filterValue || ''}
                                                        onChange={e => {
                                                            column.setFilter(e.target.value);
                                                        }}
                                                    />
                                                ) : null}

                                            </th>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </thead>

                    <tbody {...getTableBodyProps()}>
                        {page.length > 0 ? (

                            page.map(row => {
                                prepareRow(row);
                                const { key, ...rowProps } = row.getRowProps();
                                return (
                                    <tr key={key} {...rowProps}>
                                        {row.cells.map((cell) => {
                                            const { key: cellKey, ...cellProps } = cell.getCellProps();
                                            return (
                                                <td key={cellKey} {...cellProps}>
                                                    {cell.render('Cell')}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            })

                        ) : (
                            <tr>
                                <td colSpan={allColumns.length} style={{ textAlign: "center", padding: "12px" }}>
                                    No Data Found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
                <br />

                <Box
                    sx={{
                        // backgroundColor: "lightblue",
                        padding: 2,
                        // borderRadius: 2,
                        textAlign: "center"
                    }}
                >
                    <Stack direction="row" spacing={.5}>
                        <Typography variant='h6' style={{ paddingTop: 10 }}>
                            <span>
                                Page{' '}
                                <strong>
                                    {pageIndex + 1} of {pageOptions.length}
                                </strong>{' '}
                                | Showing{' '}
                                <strong>
                                    {pageIndex * pageSize + 1} - {pageIndex * pageSize + page.length}
                                </strong>{' '}
                                of    <strong>{rows.length}  </strong> records
                            </span>

                            <span>
                                | Go to page:{' '}
                            </span>
                        </Typography>

                        <TextField type='number' variant="outlined" defaultValue={pageIndex + 1}
                            InputProps={{
                                inputProps:
                                {
                                    min: 1, max: pageCount
                                }
                            }}
                            style={{ width: "60px" }}
                            onChange={e => {
                                let value = Number(e.target.value);
                                if (value < 1) value = 1;
                                if (value > pageCount) value = pageCount;
                                gotoPage(value - 1);
                            }}>

                        </TextField>


                        <Select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}
                            size='small'
                            color='primary'>
                            {
                                [10, 25, 50].map((pageSize) => (
                                    // <option key={pageSize} value={pageSize}>
                                    //     Show {pageSize}
                                    // </option>
                                    <MenuItem key={pageSize} value={pageSize} size='small'>
                                        <ListItemText size='small'> Show {pageSize}</ListItemText>
                                    </MenuItem>
                                ))
                            }
                        </Select>

                        <Button variant='contained' size='small' color='primary' onClick={() => gotoPage(0)} disabled={!canPreviousPage}>{'<<'} </Button>
                        <Button variant='contained' size='small' color='primary' onClick={() => previousPage()} disabled={!canPreviousPage}>Previous </Button>
                        <Button variant='contained' size='small' color='primary' onClick={() => nextPage()} disabled={!canNextPage} > Next</Button>
                        <Button variant='contained' size='small' color='primary' onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>{'>>'} </Button>
                    </Stack>
                </Box>
            </Paper >
        </>
    );
}

export default CommonReactTable;