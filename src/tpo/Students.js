import React, {useState, useEffect} from 'react';
import { Table, Space, Button } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [
      {
        text: 'Joe',
        value: 'Joe',
      },
      {
        text: 'Jim',
        value: 'Jim',
      },
      {
        text: 'Submenu',
        value: 'Submenu',
        children: [
          {
            text: 'Green',
            value: 'Green',
          },
          {
            text: 'Black',
            value: 'Black',
          },
        ],
      },
    ],
    // specify the condition of filtering result
    // here is that finding the name started with `value`
    onFilter: (value, record) => record.name.indexOf(value) === 0,
    sorter: (a, b) => a.name.length - b.name.length,
    sortDirections: ['descend'],
  },
  {
    title: 'Email',
    dataIndex: 'email',
    
  },
  {
    title: 'Branch',
    dataIndex: 'branch',
    filters: [
      {
        text: 'COMP',
        value: 'COMP',
      },
      {
        text: 'IT',
        value: 'IT',
      },
    ],
    onFilter: (value, record) => record.address.indexOf(value) === 0,
  },
  {
    title: 'Aggregate',
    dataIndex: 'clgAgg',
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Live Kt',
    dataIndex: 'liveKt',
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Offered At',
    dataIndex: 'offeredAt',
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.age - b.age,
  },
];

const onChange = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra);
};
const Students = (props) => {
  const students = props.students;

  return (<div>

  <Table columns={columns} dataSource={students} onChange={onChange} />

  </div>)
}
export default Students;
