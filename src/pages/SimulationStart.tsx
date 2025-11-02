import { Button, Card, DatePicker, Form, Input, InputNumber, Select, Space, message } from 'antd';
import dayjs from 'dayjs';
import { startSimulation } from '../services/api';

const { RangePicker } = DatePicker;

export function SimulationStart() {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    const [start, end] = values.range || [];
    try {
      const payload = {
        symbol: values.symbol,
        // 后端期望格式：yyyy-MM-dd HH:mm:ss
        startTime: start ? start.format('YYYY-MM-DD HH:mm:ss') : undefined,
        endTime: end ? end.format('YYYY-MM-DD HH:mm:ss') : undefined,
        interval: values.interval,
        startMoney: values.startMoney,
        model: values.model,
      };
      const res = await startSimulation(payload);
      if (res.success) {
        message.success(res.message || '模拟已启动');
      } else {
        message.error(res.message || '启动失败');
      }
    } catch (e: any) {
      message.error(e?.message || '请求失败');
    }
  };

  return (
    <Card title="启动模拟交易">
      <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ interval: '1h', startMoney: 1000 }}>
        <Form.Item label="交易对" name="symbol" rules={[{ required: true, message: '请输入交易对' }]}>
          <Input placeholder="如：BTCUSDT" allowClear />
        </Form.Item>
        <Form.Item label="时间范围" name="range" rules={[{ required: true, message: '请选择时间范围' }]}>
          <RangePicker showTime style={{ width: '100%' }} format="YYYY-MM-DD HH:mm:ss"/>
        </Form.Item>
        <Form.Item label="K线间隔" name="interval" rules={[{ required: true }]}>
          <Select
            options={[
              { value: '1m', label: '1m' },
              { value: '5m', label: '5m' },
              { value: '15m', label: '15m' },
              { value: '1h', label: '1h' },
              { value: '4h', label: '4h' },
              { value: '1d', label: '1d' }
            ]}
          />
        </Form.Item>
        <Form.Item label="起始资金(USDT)" name="startMoney" rules={[{ required: true }]}>
          <InputNumber min={0} precision={2} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item label="模拟模式" name="model">
          <Input placeholder="可选" />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">启动</Button>
            <Button onClick={() => form.resetFields()}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}


