import { Card, Col, Input, Row, Statistic, Table, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { getResults, getCurrentSimulation } from '../services/api';

export function Results() {
  const [simulationId, setSimulationId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    // fetch current simulation id on mount
    let cancelled = false;
    getCurrentSimulation().then((res) => {
      if (!cancelled && res?.simulationId) {
        setSimulationId(res.simulationId);
      }
    }).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;
    const run = async () => {
      if (!simulationId) {
        setRows([]);
        return;
      }
      setLoading(true);
      try {
        const res = await getResults(simulationId);
        if (!ignore) setRows(res.data || []);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    run();
    return () => {
      ignore = true;
    };
  }, [simulationId]);

  const first = rows[0] || {};

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Card title="查询">
          <Input placeholder="输入模拟ID查询结果" value={simulationId} onChange={(e) => setSimulationId(e.target.value)} allowClear />
        </Card>
      </Col>
      <Col xs={24} md={6}>
        <Card><Statistic title="起始资金" value={first.startMoney || 0} precision={2} /></Card>
      </Col>
      <Col xs={24} md={6}>
        <Card><Statistic title="最终资产价值" value={first.finalAssetValue || 0} precision={2} /></Card>
      </Col>
      <Col xs={24} md={6}>
        <Card><Statistic title="总利润" value={first.totalProfit || 0} precision={2} /></Card>
      </Col>
      <Col xs={24} md={6}>
        <Card><Statistic title="收益率" value={first.profitRate || 0} precision={2} suffix="%" /></Card>
      </Col>

      <Col span={24}>
        <Card title={<Typography.Text strong>结果明细</Typography.Text>}>
          <Table loading={loading} rowKey="id" dataSource={rows} pagination={{ pageSize: 10 }} columns={[
            { title: 'ID', dataIndex: 'id', width: 80 },
            { title: '模拟ID', dataIndex: 'simulationId' },
            { title: '交易对', dataIndex: 'symbol' },
            { title: '起始资金', dataIndex: 'startMoney' },
            { title: '最终资产', dataIndex: 'finalAssetValue' },
            { title: '利润', dataIndex: 'totalProfit' },
            { title: '收益率(%)', dataIndex: 'profitRate' },
            { title: 'USDT余额', dataIndex: 'usdtBalance' },
            { title: '资产数量', dataIndex: 'assetAmount' },
            { title: '资产价值', dataIndex: 'assetValue' },
            { title: '最后价格', dataIndex: 'lastPrice' },
            { title: '订单数', dataIndex: 'totalOrders' },
            { title: '盈利订单', dataIndex: 'profitableOrders' },
            { title: '亏损订单', dataIndex: 'lossOrders' },
            { title: '胜率(%)', dataIndex: 'winRate' },
            { title: '开始', dataIndex: 'startedAt' },
            { title: '结束', dataIndex: 'endedAt' },
          ]} />
        </Card>
      </Col>
    </Row>
  );
}


