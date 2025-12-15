'use client';
import {useState} from "react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, message } from "antd";
export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
    const onFinish = async (values: { username: string; password: string }) => {
        setLoading(true);
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },  
                body: JSON.stringify(values),
            }); 
            if (response.ok) {
                messageApi.success("Đăng nhập thành công");
                router.push('/');
            }
            else {
                const data = await response.json();
                messageApi.error(data.message || "Đăng nhập thất bại");
            }
        } catch (error) {
            messageApi.error("Đăng nhập thất bại");
        }
        setLoading(false);
    }
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            {contextHolder}
            <Form
                name="login"
                onFinish={onFinish}
                style={{ width: 300 }}
            >
                <Form.Item
                    name="username"
                    rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
                >
                    <Input placeholder="Tên đăng nhập" />
                </Form.Item>
                <Form.Item  
                    name="password"
                    rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                >
                    <Input.Password placeholder="Mật khẩu" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading} style={{ width: '100%' }}>
                        Đăng nhập
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
}