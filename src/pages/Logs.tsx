import { Card, Col, Input, Row, Table } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { getDecisionLogs, getTradeLogs, getCurrentSimulation } from '../services/api';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Line } from '@ant-design/plots';

export function Logs() {
  const [simulationId, setSimulationId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [decisionData, setDecisionData] = useState<any[]>([]);
  const [tradeData, setTradeData] = useState<any[]>([]);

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
      setLoading(true);
      try {
        const [d, t] = await Promise.all([
          getDecisionLogs(simulationId),
          getTradeLogs(simulationId),
        ]);
        if (!ignore) {
          setDecisionData(d.data || []);
          setTradeData(t.data || []);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    run();
    return () => {
      ignore = true;
    };
  }, [simulationId]);

  const assetSeries = useMemo(() => {
    const sorted = (tradeData || []).slice().sort((a, b) => (a?.createTime || '').localeCompare(b?.createTime || ''));
    return sorted.map((d) => ({ time: d?.createTime, value: d?.totalAssetValue }));
  }, [tradeData]);

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Card title="筛选">
          <Input placeholder="输入模拟ID过滤" value={simulationId} onChange={(e) => setSimulationId(e.target.value)} allowClear />
        </Card>
      </Col>
      <Col span={24}>
        <Card title="决策日志">
          <Table loading={loading} rowKey="id" dataSource={decisionData} pagination={{ pageSize: 10 }} columns={[
            { title: 'ID', dataIndex: 'id', width: 80 },
            { title: '模拟ID', dataIndex: 'simulationId' },
            { title: '时间', dataIndex: 'createTime' },
            {
              title: '模型回复',
              dataIndex: 'resp',
              render: (text: string) => (
                <div style={{ whiteSpace: 'normal' }}>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{text || ''}</ReactMarkdown>
                </div>
              ),
            },
          ]} />
        </Card>
      </Col>
      <Col span={24}>
        <Card title="总资产曲线">
          <Line
            data={assetSeries}
            xField="time"
            yField="value"
            smooth
            point={{ size: 2 }}
            tooltip={{ showMarkers: true }}
            xAxis={{
              title: { text: '时间' },
              label: { autoHide: true, autoRotate: true },
            }}
            yAxis={{
              title: { text: '总资产' },
            }}
            height={300}
          />
        </Card>
      </Col>
      <Col span={24}>
        <Card title="交易日志">
          <Table loading={loading} rowKey="id" dataSource={tradeData} pagination={{ pageSize: 10 }} columns={[
            { title: 'ID', dataIndex: 'id', width: 80 },
            { title: '交易ID', dataIndex: 'tradeId' },
            { title: '资产', dataIndex: 'asset' },
            { title: '操作', dataIndex: 'operation' },
            { title: '价格', dataIndex: 'price' },
            { title: '数量', dataIndex: 'volume' },
            { title: '总资产', dataIndex: 'totalAssetValue' },
            { title: '资产变动', dataIndex: 'changeAssetValue' },
            { title: '创建时间', dataIndex: 'createTime' },
          ]} />
        </Card>
      </Col>
    </Row>
  );
}


