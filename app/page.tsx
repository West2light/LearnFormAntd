import Image from "next/image";
import  CustomFormProduct  from "./components/CustomFormProduct";
import TableProduct from "./components/TableProduct";
import Space from "antd/es/space";
import Card from "antd/es/card/Card";

export default function Home() {
  return (
    <div style={{ padding: '24px' }}>
      <Space orientation="vertical" size="large" style={{ width: '100%' }}>
        <Card title="Thêm sản phẩm mới">
          <CustomFormProduct />
        </Card>

        <Card title="Danh sách sản phẩm">
          <TableProduct />
        </Card>
      </Space>
    </div>
  );
}
