'use client';
import React from 'react';
import { Button, Form, Input, InputNumber, Card, Space, DatePicker, Select, Divider } from 'antd';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { Product } from '../constants/IProduct';
import { useProducts } from '../hooks/useProducts';

const { Option } = Select;

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};

const validateMessages = {
  required: '${label} is required!',
  types: {
    number: '${label} is not a valid number!',
  },
  number: {
    range: '${label} must be between ${min} and ${max}',
  },
};

interface CustomFormProductProps {
  onSuccess?: () => void;
}

const defaultUnit = [
  { primary: 'Viên', secondary: 'Vỉ' },
  { primary: 'Viên', secondary: 'Hộp' },
  { primary: 'ml', secondary: 'Chai' },
  { primary: 'ml', secondary: 'Lọ' },
  { primary: 'g', secondary: 'Tuýp' },
];

const CustomFormProduct: React.FC<CustomFormProductProps> = ({ onSuccess }) => {
  const [form] = Form.useForm();
  const { createProduct } = useProducts();
  const [showUnitForm, setShowUnitForm] = React.useState(false);
  const [customPrimaryUnit, setCustomPrimaryUnit] = React.useState<string>('');
  const [customSecondaryUnit, setCustomSecondaryUnit] = React.useState<string>('');

  const onFinish = async (values: any) => {
    const productData: Omit<Product, 'id'> = {
      name: values.name,
      category: values.category,
      price: values.price,
      stock: values.stock,
      manufacturer: values.manufacturer,
      expiryDate: values.expiryDate.format('YYYY-MM-DD'),
      unit: {
        primary: values.unit.primary,
        secondary: values.unit.secondary,
        conversion: values.unit.conversion,
        // Thêm các đơn vị phụ khác
        additionalUnits: values.unit.additionalUnits || [],
      },
      description: values.description,
    };

    createProduct(productData, {
      onSuccess: () => {
        form.resetFields();
        setShowUnitForm(false);
        onSuccess?.();
      },
    });
  };

  const handleStockChange = (value: number | null) => {
    if (value && value > 0) {
      setShowUnitForm(true);
    }
  };

  const handleSelectUnit = (unitPair: string) => {
    const [primary, secondary] = unitPair.split('|');
    form.setFieldsValue({
      unit: { primary, secondary },
    });
  };

  const addCustomUnit = () => {
    if (customPrimaryUnit && customSecondaryUnit) {
      form.setFieldsValue({
        unit: {
          primary: customPrimaryUnit,
          secondary: customSecondaryUnit,
        },
      });
      setCustomPrimaryUnit('');
      setCustomSecondaryUnit('');
    }
  };

  return (
    <Form
      {...layout}
      form={form}
      name="product-form"
      onFinish={onFinish}
      style={{ maxWidth: 800 }}
      validateMessages={validateMessages}
    >
      <Card title="Thông tin sản phẩm" style={{ marginBottom: 16 }}>
        <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
          <Input placeholder="Nhập tên sản phẩm" />
        </Form.Item>

        <Form.Item name="category" label="Danh mục sản phẩm" rules={[{ required: true }]}>
          <Input placeholder="Nhập danh mục sản phẩm" />
        </Form.Item>

        <Form.Item name="price" label="Giá" rules={[{ type: 'number', min: 0, max: 9999999 }]}>
          <InputNumber
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value!.replace(/\$\s?|(,*)/g, '') as any}
            suffix="VND"
          />
        </Form.Item>

        <Form.Item name="stock" label="Số lượng" rules={[{ type: 'number', min: 0, max: 9999 }]}>
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Nhập số lượng tồn kho"
            onChange={handleStockChange}
          />
        </Form.Item>

        {showUnitForm && (
          <Form.Item label="Chọn đơn vị mẫu">
            <Space.Compact style={{ width: '100%' }}>
              <Select
                placeholder="Chọn đơn vị có sẵn"
                onChange={handleSelectUnit}
                style={{ width: '70%' }}
                allowClear
              >
                {defaultUnit.map((unitPair, index) => (
                  <Option key={index} value={`${unitPair.primary}|${unitPair.secondary}`}>
                    {unitPair.primary} / {unitPair.secondary}
                  </Option>
                ))}
              </Select>
              <Button 
                type="primary" 
                onClick={() => {
                  setCustomPrimaryUnit('');
                  setCustomSecondaryUnit('');
                }}
                style={{ width: '30%' }}
              >
                Hoặc nhập tùy chỉnh
              </Button>
            </Space.Compact>
          </Form.Item>
        )}

        <Form.Item name="manufacturer" label="Nhà sản xuất" rules={[{ required: true }]}>
          <Input placeholder="Nhập nhà sản xuất" />
        </Form.Item>

        <Form.Item name="expiryDate" label="Hạn sử dụng" rules={[{ required: true }]}>
          <DatePicker
            style={{ width: '100%' }}
            format="DD/MM/YYYY"
            placeholder="Chọn ngày hết hạn"
          />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={3} placeholder="Nhập mô tả sản phẩm" />
        </Form.Item>
      </Card>

      {showUnitForm && (
        <Card title="Đơn vị tính" style={{ marginBottom: 16 }}>
          {/* Đơn vị chính */}
          <Form.Item
            name={['unit', 'primary']}
            label="Đơn vị chính"
            rules={[{ required: true }]}
            tooltip="Đơn vị nhỏ nhất (VD: Viên, ml, g)"
          >
            <Input placeholder="VD: Viên, ml, g" />
          </Form.Item>

          {/* Đơn vị phụ đầu tiên */}
          <Form.Item
            name={['unit', 'secondary']}
            label="Đơn vị phụ 1"
            rules={[{ required: true }]}
            tooltip="Đơn vị cấp 1 (VD: Vỉ, Chai)"
          >
            <Input placeholder="VD: Vỉ, Chai, Lọ" />
          </Form.Item>

          <Form.Item
            name={['unit', 'conversion']}
            label="Quy đổi cấp 1"
            rules={[{ type: 'number', min: 1, required: true }]}
            tooltip="Số đơn vị chính trong 1 đơn vị phụ"
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="VD: 10 viên/vỉ → nhập 10"
              suffix={`${form.getFieldValue(['unit', 'primary']) || 'đơn vị chính'}`}
            />
          </Form.Item>

          <Divider orientation="horizontal">Đơn vị phụ bổ sung (tùy chọn)</Divider>

          {/* Form.List cho các đơn vị phụ thêm */}
          <Form.List name={['unit', 'additionalUnits']}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <Space
                    key={key}
                    style={{
                      display: 'flex',
                      marginBottom: 8,
                      alignItems: 'baseline',
                    }}
                    align="baseline"
                  >
                    <Form.Item
                      {...restField}
                      name={[name, 'unitName']}
                      rules={[{ required: true, message: 'Nhập tên đơn vị' }]}
                      style={{ marginBottom: 0, width: 150 }}
                    >
                      <Input placeholder={`Đơn vị cấp ${index + 2}`} />
                    </Form.Item>

                    <Form.Item
                      {...restField}
                      name={[name, 'conversion']}
                      rules={[
                        { required: true, message: 'Nhập quy đổi' },
                        { type: 'number', min: 1, message: 'Tối thiểu 1' },
                      ]}
                      style={{ marginBottom: 0, width: 200 }}
                    >
                      <InputNumber
                        placeholder="Quy đổi"
                        style={{ width: '100%' }}
                        suffix={
                          index === 0
                            ? form.getFieldValue(['unit', 'secondary']) || 'đơn vị trước'
                            : form.getFieldValue([
                                'unit',
                                'additionalUnits',
                                index - 1,
                                'unitName',
                              ]) || 'đơn vị trước'
                        }
                      />
                    </Form.Item>

                    <MinusCircleOutlined
                      onClick={() => remove(name)}
                      style={{ color: 'red', fontSize: 20 }}
                    />
                  </Space>
                ))}

                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    icon={<PlusOutlined />}
                  >
                    Thêm đơn vị phụ (Hộp, Thùng, ...)
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          {/* Hiển thị chuỗi quy đổi */}
          <Card size="small" type="inner" title="Chuỗi quy đổi">
            <div style={{ color: '#1890ff' }}>
              {form.getFieldValue(['unit', 'primary']) || '...'} →{' '}
              {form.getFieldValue(['unit', 'secondary']) || '...'} (
              {form.getFieldValue(['unit', 'conversion']) || '?'})
              {form.getFieldValue(['unit', 'additionalUnits'])?.map((unit: any, idx: number) => (
                <span key={idx}>
                  {' '}
                  → {unit?.unitName || '...'} ({unit?.conversion || '?'})
                </span>
              ))}
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
              VD: 1 Viên → 10 Viên/Vỉ → 5 Vỉ/Hộp → 10 Hộp/Thùng
            </div>
          </Card>
        </Card>
      )}

      <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
        <Space>
          <Button type="primary" htmlType="submit">
            Thêm sản phẩm
          </Button>
          <Button htmlType="reset" onClick={() => setShowUnitForm(false)}>
            Đặt lại
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default CustomFormProduct;