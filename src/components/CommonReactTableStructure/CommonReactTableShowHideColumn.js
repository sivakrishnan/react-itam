import { Button, Checkbox, ListItemText, MenuItem } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";

const CommonReactTableShowHideColumn = ({ allColumns }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Count visible columns
  const visibleColumnsCount = allColumns.filter((col) => col.isVisible).length;

  // Custom "Select All" handler
  const handleToggleAll = () => {
    if (visibleColumnsCount === allColumns.length) {
      return;
    }
    allColumns.forEach((col) => col.toggleHidden(false));
  };

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      {/* Dropdown Button */}
      <Button
        variant='outlined' color='info' size='small'
        onClick={() => setOpen(!open)}
      >
        Show/Hide Columns ▼
      </Button>

      {/* Dropdown Menu */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            minWidth: "180px",
            background: "white",
            border: "1px solid #ddd",
            padding: "8px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
            zIndex: 1000,
            textAlign: "left",
          }}
        >
          {/* ✅ Safe Toggle All */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* <label style={{ width: "100%" }}>
              <input
                type="checkbox"
                checked={visibleColumnsCount === allColumns.length}
                onChange={handleToggleAll}
              />{" "}
              Select All
            </label> */}

            <MenuItem>
              <Checkbox checked={visibleColumnsCount === allColumns.length} onChange={handleToggleAll} />
              <ListItemText primary='Select All' />
            </MenuItem>
          </div>

          {/* Individual Columns */}
          {allColumns.map((column) => {
            const disable = visibleColumnsCount === 1 && column.isVisible;
            return (
              <div key={column.id} style={{ display: "flex", alignItems: "center" }}>
                {/* <label style={{ width: "100%", opacity: disable ? 0.5 : 1 }}>
                  <input
                    type="checkbox"
                    {...column.getToggleHiddenProps()}
                    disabled={disable}
                  />{" "}
                  {column.Header}
                </label> */}
                <MenuItem key={column.id} value={column.id}>
                  <Checkbox checked={column.isVisible} {...column.getToggleHiddenProps()} disabled={disable} />
                  <ListItemText primary={column.Header} />
                </MenuItem>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CommonReactTableShowHideColumn;
