TradeJ Web

基于 React + Vite + TypeScript + Ant Design 的前端控制台，连接后端 `openapi.yaml` 所定义的接口。

开发

```bash
# Windows PowerShell
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`。

环境变量

在项目根目录创建 `.env.local`：

```
VITE_API_BASE_URL=http://localhost:8080
```

构建

```bash
npm run build
npm run preview
```

主要页面

- 仪表盘：基础指标占位
- 启动模拟：调用 POST `/api/simulation/start`
- 日志：调用 GET `/api/simulation/decision-logs` 与 `/api/simulation/trade-logs`
- 结果：调用 GET `/api/simulation/results`

如后端需要跨域，请在后端或反向代理层开启 CORS 或同源代理。

