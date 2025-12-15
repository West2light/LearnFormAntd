'use client'
import {Button} from "antd";
import {LogoutOutlined} from "@ant-design/icons";
import {useRouter} from "next/navigation";
export default function LogoutButton() {
    const router = useRouter();
    const handleLogout = async () => {
        try {
            const response = await fetch('/api/logout', {   
                method: 'POST',
            });
            router.push('/login');
        }
        catch (error) {
            console.error('Lỗi khi đăng xuất:', error);
        }
    };
    return (
        <Button
            icon={<LogoutOutlined />}
            onClick={() => handleLogout()}
            danger
        >
            Đăng xuất
        </Button>
    );
}