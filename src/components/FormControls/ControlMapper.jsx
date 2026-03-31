import React from 'react';
import ControlDropdown from './ControlDropdown';
import ControlTextbox from './ControlTextbox';
import ControlDatepicker from './ControlDatepicker';
import ControlDatepickerAdvanced from './ControlDatepickerAdvanced';

function ControlMapper(props) {
  const { controlName, ...rest } = props;
  switch (controlName) {
    case 'textbox':
      return <ControlTextbox  {...rest}></ControlTextbox>;
    case 'dropdown':
      return <ControlDropdown {...rest}></ControlDropdown>;
    case 'datepicker':
      // return <ControlDatepicker {...rest}></ControlDatepicker>;
      return <ControlDatepickerAdvanced {...rest}></ControlDatepickerAdvanced>;
  }
}

export default ControlMapper;