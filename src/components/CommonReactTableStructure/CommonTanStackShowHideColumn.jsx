import { Button, Checkbox, ListItemText, MenuItem } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";

const CommonTanStackShowHideColumn = ({ table }) => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const columns = table.getAllLeafColumns();

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const visibleColumnsCount = columns.filter(c => c.getIsVisible()).length;

    const handleToggleAll = () => {
        if (visibleColumnsCount === columns.length) return;

        columns.forEach(col => col.toggleVisibility(true));
    };

    return (
        <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>

            <Button
                sx={{ textTransform: 'none' }}
                variant="outlined"
                color="info"
                size="small"
                onClick={() => setOpen(!open)}
            >
                Show / Hide Columns ▼
            </Button>

            {open && (
                <div
                    style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        minWidth: "200px",
                        background: "white",
                        border: "1px solid #ddd",
                        padding: "6px",
                        boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
                        zIndex: 1000,
                        textAlign: "left",
                    }}
                >
                    <MenuItem sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.30rem" }}>
                        <Checkbox size="small"
                            checked={visibleColumnsCount === columns.length}
                            onChange={handleToggleAll}
                        />
                        <ListItemText primary="Select All" />
                    </MenuItem>

                    {columns.map(column => {
                        const disable = visibleColumnsCount === 1 && column.getIsVisible();

                        return (
                            <MenuItem key={column.id} disabled={disable}
                            sx={{ whiteSpace: "nowrap", py: 0.6, px: 1, fontSize: "0.30rem" }}>
                                <Checkbox size="small" sx={{width:'auto'}}
                                    checked={column.getIsVisible()}
                                    onChange={column.getToggleVisibilityHandler()}
                                    disabled={disable}
                                />
                                <ListItemText sx={{ whiteSpace: "nowrap", py: 0.3, px: 1, fontSize: "0.30rem" }}
                                    primary={
                                        typeof column.columnDef.header === "function"
                                            ? column.id
                                            : column.columnDef.header
                                    }
                                />
                            </MenuItem>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default CommonTanStackShowHideColumn;
