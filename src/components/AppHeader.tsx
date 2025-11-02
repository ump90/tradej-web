import { Flex, Tag, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { getCurrentSimulation } from '../services/api';

export function AppHeader() {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await getCurrentSimulation();
        if (!cancelled) {
          setCurrentId(res?.simulationId ?? null);
          setIsRunning(!!res?.isRunning);
        }
      } catch {}
    };
    load();
    const t = setInterval(load, 5000);
    return () => { cancelled = true; clearInterval(t); };
  }, []);

  return (
    <Flex align="center" justify="space-between" style={{ padding: '0 16px' }}>
      <Typography.Title level={4} style={{ margin: 0 }}>
        模拟交易控制台
      </Typography.Title>
      <div>
        {currentId ? (
          <Tag color={isRunning ? 'green' : 'default'}>
            当前模拟ID：{currentId}{isRunning ? '（运行中）' : ''}
          </Tag>
        ) : (
          <Tag>无正在运行的模拟</Tag>
        )}
      </div>
    </Flex>
  );
}


