import { Layout, Menu, theme } from 'antd';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AppHeader } from './components/AppHeader';
import { Dashboard } from './pages/Dashboard';
import { SimulationStart } from './pages/SimulationStart';
import { Logs } from './pages/Logs';
import { Results } from './pages/Results';

const { Header, Content, Sider, Footer } = Layout;

function Shell() {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const location = useLocation();

  const selectedKeys = [
    location.pathname.startsWith('/simulation') ? 'simulation' :
    location.pathname.startsWith('/logs') ? 'logs' :
    location.pathname.startsWith('/results') ? 'results' :
    'dashboard',
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth={64}>
        <div className="brand">TradeJ</div>
        <Menu theme="dark" mode="inline" selectedKeys={selectedKeys}
          items={[
            { key: 'dashboard', label: <Link to="/">仪表盘</Link> },
            { key: 'simulation', label: <Link to="/simulation">启动模拟</Link> },
            { key: 'logs', label: <Link to="/logs">日志</Link> },
            { key: 'results', label: <Link to="/results">结果</Link> },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: colorBgContainer, padding: 0 }}>
          <AppHeader />
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, background: colorBgContainer, borderRadius: borderRadiusLG }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/simulation" element={<SimulationStart />} />
              <Route path="/logs" element={<Logs />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>TradeJ ©2025</Footer>
      </Layout>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}


