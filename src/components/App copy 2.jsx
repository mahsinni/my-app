import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message,
  Popconfirm,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  ClearOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

// 初始模擬學生資料
const initialStudents = [
  { id: 1, key: '1', name: '王小明', studentId: 'S001', department: '智慧商務系', course: 'Ant Design 元件應用', email: 's001@example.com' },
  { id: 2, key: '2', name: '陳美華', studentId: 'S002', department: '資訊管理系', course: 'Ant Design 元件應用', email: 's002@example.com' },
  { id: 3, key: '3', name: '林志強', studentId: 'S003', department: '電子商務系', course: '前端專案實作', email: 's003@example.com' },
];

const departmentOptions = [
  { value: '智慧商務系', label: '智慧商務系' },
  { value: '資訊管理系', label: '資訊管理系' },
  { value: '電子商務系', label: '電子商務系' },
];

const courseOptions = [
  { value: 'Ant Design 元件應用', label: 'Ant Design 元件應用' },
  { value: '前端專案實作', label: '前端專案實作' },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [keyword, setKeyword] = useState('');
  const [editingStudent, setEditingStudent] = useState(null); // 紀錄當前正在修改的學生資料
  const [form] = Form.useForm();

  // 1. 搜尋功能：依據關鍵字過濾學生（支援姓名、學號、系所、課程、Email）
  const filteredStudents = useMemo(() => {
    if (!keyword) return students;
    const lowerKey = keyword.toLowerCase();
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(lowerKey) ||
        student.studentId.toLowerCase().includes(lowerKey) ||
        student.department.toLowerCase().includes(lowerKey) ||
        student.course.toLowerCase().includes(lowerKey) ||
        student.email.toLowerCase().includes(lowerKey)
    );
  }, [students, keyword]);

  // 2. 處理表單送出（新增或修改）
  const handleFormFinish = async (values) => {
    if (editingStudent) {
      // 執行修改邏輯 (handleUpdateStudent)
      const isDuplicate = students.some(
        (student) => student.studentId === values.studentId && student.key !== editingStudent.key
      );

      if (isDuplicate) {
        message.warning('此學號已被其他學生使用');
        return;
      }

      const nextStudents = students.map((student) => {
        if (student.key === editingStudent.key) {
          return {
            ...student,
            ...values,
          };
        }
        return student;
      });

      setStudents(nextStudents);
      setEditingStudent(null);
      form.resetFields();
      message.success('修改學生資料成功');
    } else {
      // 執行新增邏輯
      const isDuplicate = students.some((student) => student.studentId === values.studentId);
      if (isDuplicate) {
        message.warning('此學號已存在');
        return;
      }

      const newKey = Date.now().toString();
      const newStudent = {
        id: Date.now(),
        key: newKey,
        ...values,
      };

      setStudents([...students, newStudent]);
      form.resetFields();
      message.success('新增學生資料成功');
    }
  };

  // 3. 點擊表格的「修改」按鈕
  const handleEditClick = (record) => {
    setEditingStudent(record);
    form.setFieldsValue(record); // 將選中的資料塞回表單
  };

  // 4. 刪除學生 (handleDeleteStudent)
  const handleDeleteStudent = (key) => {
    setStudents(students.filter((student) => student.key !== key));
    message.success('刪除學生資料成功');
  };

  // 5. 清除搜尋條件 (handleClearSearch)
  const handleClearSearch = () => {
    setKeyword('');
    message.info('已清除查詢條件');
  };

  // 6. 清空/取消編輯表單
  const handleClearForm = () => {
    form.resetFields();
    setEditingStudent(null);
  };

  // 定義表格欄位 (columns)
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '學號',
      dataIndex: 'studentId',
      key: 'studentId',
    },
    {
      title: '系所',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: '課程',
      dataIndex: 'course',
      key: 'course',
      render: (course) => {
        let color = course === '前端專案實作' ? 'cyan' : 'blue';
        return <Tag color={color}>{course}</Tag>;
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditClick(record)}
          >
            修改
          </Button>
          <Popconfirm
            title="確定要刪除此學生資料嗎？"
            onConfirm={() => handleDeleteStudent(record.key)}
            okText="確定"
            cancelText="取消"
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />}>
              刪除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <Row gutter={24}>
        
        {/* 左側：新增 / 修改學生資料卡片 */}
        <Col xs={24} md={8}>
          <Card 
            title={editingStudent ? '編輯學生資料' : '+ 新增學生資料'} 
            bordered={false} 
            style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
          >
            <Form form={form} layout="vertical" onFinish={handleFormFinish}>
              <Form.Item
                name="name"
                label="姓名"
                rules={[{ required: true, message: '請輸入姓名' }]}
              >
                <Input placeholder="例如：王小明" />
              </Form.Item>

              <Form.Item
                name="studentId"
                label="學號"
                rules={[{ required: true, message: '請輸入學號' }]}
              >
                <Input placeholder="例如：S004" />
              </Form.Item>

              <Form.Item
                name="department"
                label="系所"
                rules={[{ required: true, message: '請選擇系所' }]}
              >
                <Select placeholder="請選擇系所" options={departmentOptions} />
              </Form.Item>

              <Form.Item
                name="course"
                label="課程"
                rules={[{ required: true, message: '請選擇課程' }]}
              >
                <Select placeholder="請選擇課程" options={courseOptions} />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: '請輸入 Email' },
                  { type: 'email', message: '請輸入正確的 Email 格式' }
                ]}
              >
                <Input placeholder="例如：student@example.com" />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0 }}>
                <Space>
                  <Button type="primary" htmlType="submit">
                    {editingStudent ? '更新' : '新增'}
                  </Button>
                  <Button icon={<ClearOutlined />} onClick={handleClearForm}>
                    {editingStudent ? '取消修改' : '清空'}
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 右側：查詢與資料列表 */}
        <Col xs={24} md={16}>
          <Card 
            title={<span><SearchOutlined /> 查詢與資料列表</span>} 
            bordered={false}
            style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
          >
            {/* 關鍵字搜尋列 */}
            <div style={{ marginBottom: '16px' }}>
              <Row gutter={8}>
                <Col flex="auto">
                  <Input
                    placeholder="請輸入姓名、學號、系所、課程或 Email 查詢"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    allowClear
                  />
                </Col>
                <Col>
                  <Button icon={<ClearOutlined />} onClick={handleClearSearch}>
                    清除
                  </Button>
                </Col>
              </Row>
              <div style={{ marginTop: '8px' }}>
                <Text type="secondary">
                  目前共有 {students.length} 筆資料，查詢結果 {filteredStudents.length} 筆。
                </Text>
              </div>
            </div>

            {/* 學生資料表格 */}
            <Table
              columns={columns}
              dataSource={filteredStudents}
              rowKey="key"
              pagination={{ pageSize: 5, size: 'small' }}
              bordered
            />
          </Card>
        </Col>

      </Row>
    </div>
  );
}

export default App;