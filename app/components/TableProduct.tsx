'use client';
import React, { use } from 'react';
import {Space, Table, Tag, Popconfirm, Button, message } from 'antd';
import type { PopconfirmProps } from 'antd';
import type { TableProps } from 'antd';
import { useProducts} from '../hooks/useProducts';
import { Product } from '../constants/IProduct';

const TableProduct: React.FC = () => {
  const {products, isLoading, isError, error, deleteProduct} = useProducts();
  const [messageApi, holder] = message.useMessage();
  const confirm: PopconfirmProps['onConfirm'] = (e) => {
    console.log(e);
    messageApi.success('Click on Yes');
    handleDelete
  };
  const cancel: PopconfirmProps['onCancel'] = (e) => {
    console.log(e);
    messageApi.error('Click on No');
  }
  const handleDelete = (id: number) => {
    deleteProduct(id);
  }
const columns: TableProps<Product>['columns'] = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 60,
  },
  {
    title: 'Tên sản phẩm',
    dataIndex: 'name',
    key: 'name',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Danh mục sản phẩm',
    dataIndex: 'category',
    key: 'category',
    render: (text) => <a>{text}</a>,
  },
 {
    title: 'Giá',
    dataIndex: 'price',
    key: 'price',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Tồn kho',
    dataIndex: 'stock',
    key: 'stock',
    render: (text) => <Tag color={text > 100 ? 'green' : text > 50 ? 'orange' : 'red' }>{text}</Tag>,
  },
  {
    title: 'Nhà sản xuất',
    dataIndex: 'manufacturer',
    key: 'manufacturer',
  },
  {
    title: 'Hạn sử dụng',
    dataIndex: 'expiryDate',
    key: 'expiryDate',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Mô tả',
    dataIndex: 'description',
    key: 'description',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Hành động',
    key: 'action',
    fixed: 'right',
    width: 150,
    render: (_, record) => (
      <Space size="middle">
        <Button type='link' size='small'> Sửa</Button>
        <Popconfirm
          title = "Xoá sản phẩm"
          description = "Bạn có chắc chắn xoá sản phẩm này không?"
          cancelText = "Hủy"
          onConfirm={() => handleDelete(record.id)}
          onCancel={cancel}
        >
          <Button 
          type='link'
          size='small'
          danger
          data-id={record.id}> Xoá</Button>
        </Popconfirm>
      </Space>
    ),
  },
];
  return(
<Table<Product> 
columns={columns} 
dataSource={products} 
loading={isLoading} 
rowKey="id" 
scroll={{x : 1200}}
pagination={{
  pageSize: 10,
  showSizeChanger: true,
  showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} sản phẩm`,
}}/>
  );
};
export default TableProduct;