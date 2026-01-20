import { UserOutlined } from '@ant-design/icons';
import { Table, Button } from 'antd';
import { useModel } from 'umi';

const LapTrinhWeb04 = () => {
	const duLieuLayTuStore = useModel('laptrinhweb');

	const cot = [
		{
			title: 'Họ tên',
			width: 200,
			dataIndex: 'hoTen',
		},
		{
			title: 'Lớp',
			width: 200,
			dataIndex: 'lop',
		},
	];

	return (
		<>
			<h1>Bài thực hành 02</h1>
			<Button
				style={{
					marginBottom: 8,
				}}
				icon={<UserOutlined />}
				type='primary'
			>
				Thêm sinh viên
			</Button>
			<Table bordered dataSource={duLieuLayTuStore.hang} columns={cot} />
		</>
	);
};

export default LapTrinhWeb04;
