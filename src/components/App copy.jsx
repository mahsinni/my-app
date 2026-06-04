import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  Col,
  FloatButton,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  Watermark,
  message,
} from 'antd';
import {
  PlusOutlined,
  ClearOutlined,
  ReloadOutlined,
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const initialProducts = [
  { id: 1, name: '無線滑鼠', category: '3C', price: 590 },
  { id: 2, name: '機械鍵盤', category: '3C', price: 1890 },
  { id: 3, name: '筆記本', category: '文具', price: 80 },
];

const categoryOptions = [
  { value: '3C', label: '3C' },
  { value: '文具', label: '文具' },
  { value: '生活用品', label: '生活用品' },
  { value: '食品', label: '食品' },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [form] = Form.useForm();

  // 計算商品總價
  const totalPrice = useMemo(() => {
    return products.reduce((sum, item) => sum + Number(item.price || 0), 0);
  }, [products]);

  // 新增商品
  const handleAdd = (values) => {
    const newProduct = {
      id: Date.now(),
      ...values,
    };

    setProducts([newProduct, ...products]);
    form.resetFields();
    message.success('商品已新增到表格中！');
  };

  // 清除表單
  const handleResetForm = () => {
    form.resetFields();
  };

  // 還原初始資料
  const handleResetData = () => {
    setProducts(initialProducts);
    message.info('資料已還原至初始狀態');
  };

  // 定義表格欄位
  const columns = [
    {
      title: '商品名稱',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '分類',
      dataIndex: 'category',
      key: 'category',
      render: (category) => {
        let color = 'blue';
        if (category === '文具') color = 'green';
        if (category === '生活用品') color = 'orange';
        if (category === '食品') color = 'magenta';
        return <Tag color={color}>{category}</Tag>;
      },
    },
    {
      title: '價格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `NT$ ${Number(price).toLocaleString()}`,
    },
  ];

  return (
    <Watermark content="Ant Design Demo">
      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* 標題與上方按鈕列 */}
        <Row justify="space-between" align="middle" style={{ marginBottom: '16px' }}>
          <Col>
            <Title level={2}>React Ant Design 簡易範例</Title>
            <Paragraph type="secondary">
              本範例示範 Button、Space、Card、Form、Input、Select、Table、Watermark 與 FloatButton。
            </Paragraph>
          </Col>
          <Col>
            <Space>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => form.submit()}>
                新增商品
              </Button>
              <Button icon={<ClearOutlined />} onClick={handleResetForm}>
                清除表單
              </Button>
              <Button icon={<ReloadOutlined />} onClick={handleResetData}>
                還原資料
              </Button>
            </Space>
          </Col>
        </Row>

        {/* 提示區塊 */}
        <Alert
          message="教學重點"
          description="左側表單送出後，資料會加入右側 Table；上方按鈕則使用 Space 自動產生間距。"
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
        />

        {/* 主要內容區：左邊表單，右邊統計與表格 */}
        <Row gutter={24}>
          
          {/* 左側：新增商品表單 */}
          <Col xs={24} md={8}>
            <Card title="新增商品" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Form form={form} layout="vertical" onFinish={handleAdd}>
                <Form.Item
                  name="name"
                  label="商品名稱"
                  rules={[{ required: true, message: '請輸入商品名稱' }]}
                >
                  <Input placeholder="例如：藍牙耳機" />
                </Form.Item>

                <Form.Item
                  name="category"
                  label="商品分類"
                  rules={[{ required: true, message: '請選擇商品分類' }]}
                >
                  <Select placeholder="請選擇分類" options={categoryOptions} />
                </Form.Item>

                <Form.Item
                  name="price"
                  label="價格"
                  rules={[{ required: true, message: '請輸入價格' }]}
                >
                  <InputNumber style={{ width: '100%' }} min={0} placeholder="100" />
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 右側：數據統計與商品列表 */}
          <Col xs={24} md={16}>
            <Card title="商品列表" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              
              {/* 數據看板 */}
              <Row gutter={16} style={{ marginBottom: '24px', background: '#fafafa', padding: '16px', borderRadius: '8px' }}>
                <Col span={12}>
                  <Statistic title="商品筆數" value={products.length} suffix="筆" />
                </Col>
                <Col span={12}>
                  <Statistic 
                    title="價格合計" 
                    value={totalPrice} 
                    precision={0} 
                    prefix="NT$" 
                  />
                </Col>
              </Row>

              {/* 資料表格 */}
              <Table
                columns={columns}
                dataSource={products}
                rowKey="id"
                pagination={{ pageSize: 5 }}
              />
            </Card>
          </Col>
        </Row>

        {/* 右下角懸浮按鈕 */}
        <FloatButton.BackTop />
      </div>
    </Watermark>
  );
}

export default App;