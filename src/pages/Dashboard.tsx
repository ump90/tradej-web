import { Card, Col, Row, Statistic } from 'antd';

export function Dashboard() {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={8}>
        <Card>
          <Statistic title="模拟次数" value={0} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card>
          <Statistic title="平均收益率" value={0} suffix="%" precision={2} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card>
          <Statistic title="总订单数" value={0} />
        </Card>
      </Col>
    </Row>
  );
}


