import { CommonReactTableColumnFilter } from "./CommonReactTableColumnFilter"
import { format } from "date-fns"

export const COLUMNS = [
    {
        id: 'id',
        Header: 'Id',
        Footer: 'Id',
        accessor: 'id',
        disableFilters: true

    },
    {
        id: 'first_name',
        Header: 'First Name',
        Footer: 'First Name',
        accessor: 'first_name',

    },
    {
        id: 'last_name',
        Header: 'Last Name',
        Footer: 'Last Name',
        accessor: 'last_name',

    },
    {
        id: 'date_of_birth',
        Header: 'Date of Birth',
        Footer: 'Date of Birth',
        accessor: 'date_of_birth',
        //Cell: ({value})=>{return format(new Date(value, 'dd/MM/yyyy'))} 

    },
    {
        id: 'country',
        Header: 'Country',
        Footer: 'Country',
        accessor: 'country',
    },
    {
        id: 'phone',
        Header: 'Phone',
        Footer: 'Phone',
        accessor: 'phone',
    },
    {
        id: 'email',
        Header: 'Email',
        Footer: 'Email',
        accessor: 'email',
    },
    {
        id: 'age',
        Header: 'Age',
        Footer: 'Age',
        accessor: 'age',
    }
]