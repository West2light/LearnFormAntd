import  CustomFormProduct  from "./components/CustomFormProduct";
import TableProduct from "./components/TableProduct";
import Space from "antd/es/space";
import Card from "antd/es/card/Card";
import LogoutButton from "./components/LogoutButton";


export default function Home() {
 
  return (
      <div style={{ padding: '24px' }}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px'}}>
        <h1>Quản lý sản phẩm</h1>
        <LogoutButton />
      </div>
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
