import React, { useEffect, useMemo, useState } from "react";
import {
    Box, Paper, Stack, TextField, Button, Typography,
    Select, MenuItem, ListItemText
} from "@mui/material";

import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";

import "./table.css";
import { useAuthProvider } from "../Auth";
import CommonTanStackShowHideColumn from "./CommonTanStackShowHideColumn";

function CommonTanStackReactTable(props) {

    const { user } = useAuthProvider();
    const [themeColor, setThemeColor] = useState("#179642ff");
    const { designation, color } = JSON.parse(localStorage.getItem("userData"));

    useEffect(() => {
        setThemeColor(color);
    }, [designation, themeColor]);


    const { GridData, ColumnDetail, ColumnOrder } = props;

    const data = useMemo(() => GridData ?? [], [GridData]);
    const columns = useMemo(() => ColumnDetail ?? [], [ColumnDetail]);

    const [globalFilter, setGlobalFilter] = useState("");
    const [columnVisibility, setColumnVisibility] = useState({});

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter,
            columnVisibility,
        },
        onGlobalFilterChange: setGlobalFilter,
        onColumnVisibilityChange: setColumnVisibility,

        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    return (
        <Box position='static' sx={{ p: 1, justifyContent: "space-between", alignItems: "center", width: "100%" }}>
            <Paper elevation={5}>

                {/* FILTER BAR */}
                <Box sx={{ p: 1, width: "100%" }}>
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ width: "100%" }}
                    >

                        {/* LEFT SIDE ITEMS */}
                        <CommonTanStackShowHideColumn table={table} />

                        <Button
                            sx={{ textTransform: 'none' }}
                            size="small"
                            variant="contained"
                            onClick={() => {
                                setGlobalFilter("");
                                table.resetColumnFilters();
                            }}
                        >
                            Clear Filters
                        </Button>

                        {/* RIGHT MOST SEARCH */}
                        <TextField
                            size="small"
                            placeholder="Search..."
                            value={globalFilter ?? ""}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            sx={{ ml: "auto" }}
                        />

                    </Stack>
                </Box>



                {/* TABLE */}
                <Box sx={{ p: 1, fontSize: "0.75rem" }}>
                    <table className="common-table">

                        <thead>
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map(header => (
                                        <th
                                            key={header.id}
                                            style={{ backgroundColor: themeColor }}
                                            onClick={header.column.getToggleSortingHandler()}
                                        >
                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                            {{
                                                asc: " 🔼",
                                                desc: " 🔽",
                                            }[header.column.getIsSorted()] ?? null}
                                            <br />
                                            {/* COLUMN FILTER */}

                                            {ColumnDetail.find(x => x.header == header.column.columnDef.header)?.enableFilters && header.column.getCanFilter() && (
                                                <TextField
                                                    size="small"
                                                    sx={{ background: "white", mt: 0.5 }}
                                                    value={header.column.getFilterValue() ?? ""}
                                                    onClick={(e) => e.stopPropagation()}
                                                    onMouseDown={(e) => e.stopPropagation()}

                                                    onChange={(e) =>
                                                        header.column.setFilterValue(e.target.value)
                                                    }
                                                />
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>

                        <tbody>
                            {table.getRowModel().rows.length ? (
                                table.getRowModel().rows.map(row => (
                                    <tr key={row.id}>
                                        {row.getVisibleCells().map(cell => (
                                            <td key={cell.id} style={{ textAlign: "left" }}>
                                                <Typography sx={{ fontSize: "0.75rem", }}>
                                                    {flexRender(
                                                        cell.column.columnDef.cell,
                                                        cell.getContext()
                                                    )}
                                                </Typography>
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={table.getAllLeafColumns().length}
                                        style={{ textAlign: "center", padding: 12 }}>
                                        No Data Found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </Box>


                {/* PAGINATION */}
                <Box sx={{ p: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">

                        {/* <Typography>
                        Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{" "}
                        <strong>{table.getPageCount()}</strong>
                    </Typography> */}
                        <Typography variant="h6" sx={{ pt: 1, fontSize: "0.85rem" }}>
                            <span>
                                Page{" "}
                                <strong>
                                    {table.getState().pagination.pageIndex + 1} of{" "}
                                    {table.getPageCount()}
                                </strong>{" "}
                                | Showing{" "}
                                <strong>
                                    {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}
                                    {" - "}
                                    {table.getState().pagination.pageIndex * table.getState().pagination.pageSize +
                                        table.getRowModel().rows.length}
                                </strong>{" "}
                                of <strong>{table.getFilteredRowModel().rows.length}</strong> records
                            </span>

                            <span> | Go to page: </span>
                        </Typography>

                        <TextField
                            size="small"
                            type="number"
                            sx={{ width: 70, fontSize: "0.85rem" }}
                            defaultValue={table.getState().pagination.pageIndex + 1}
                            onChange={e => {
                                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                                table.setPageIndex(page);
                            }}
                        />

                        <Select
                            size="small"
                            value={table.getState().pagination.pageSize}
                            onChange={e => table.setPageSize(Number(e.target.value))}
                        >
                            {[10, 25, 50].map(size => (
                                <MenuItem key={size} value={size} >
                                    <ListItemText >
                                        <Typography sx={{ fontSize: "0.75rem", }}>Show {size}</Typography>
                                    </ListItemText>
                                </MenuItem>
                            ))}
                        </Select>

                        <Button size="small" onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}>{'<<'}</Button>

                        <Button size="small" onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}>Prev</Button>

                        <Button size="small" onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}>Next</Button>

                        <Button size="small" onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                            disabled={!table.getCanNextPage()}>{'>>'}</Button>

                    </Stack>
                </Box>

            </Paper>
        </Box>
    );
}

export default CommonTanStackReactTable;
