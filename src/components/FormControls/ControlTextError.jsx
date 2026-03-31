import { Typography } from '@mui/material';
import { red } from '@mui/material/colors';
import React from 'react';

function ControlTextError(props) {
    return (
        <div className='error' style={{ color: red }}>
            <Typography sx={{ color: "#d32f2f", fontWeight: 400, fontSize: '0.75rem', lineHeight: 1.66, textAlign: 'left' }}>  {props.children}</Typography>

        </div>
    );
}

export default ControlTextError;