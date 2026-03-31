import React from 'react';
import TextField from '@mui/material/TextField';

export const CommonReactTableGlobalFilter = ({ filter, setFilter }) => {
    return (
        <span>
            Search: {' '}
            <TextField size='small' value={filter || ''} onChange={(e) => setFilter(e.target.value)}></TextField>
        </span>
    );
};
