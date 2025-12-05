# Fastify Demo

这是一个最小化的Fastify框架演示项目。

## 安装依赖

```bash
npm install
```

## 启动服务器

```bash
npm start
```

服务器将在 http://localhost:3000 启动。

## 测试API

访问 http://localhost:3000/ 将返回：

```json
{
  "hello": "world"
}
```

## Docker 部署

### 构建镜像

```bash
docker build -t fastify-demo .
```

### 运行容器

```bash
docker run -p 3000:3000 fastify-demo
```

服务器将在 http://localhost:3000 启动。

### Docker Compose（可选）

如果你想使用Docker Compose，可以创建 `docker-compose.yml` 文件：

```yaml
version: '3.8'
services:
  fastify-demo:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

然后运行：

```bash
docker-compose up
```

## 项目结构

- `server.js` - 主服务器文件
- `package.json` - 项目配置和依赖
- `Dockerfile` - Docker镜像构建文件
- `.dockerignore` - Docker构建时忽略的文件
- `.gitignore` - Git版本控制忽略文件
