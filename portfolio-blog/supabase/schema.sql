-- Supabase schema & seed data for portfolio-blog
-- 运行前请确保处于目标项目数据库中

create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- =============== 基础函数 ===============
create or replace function public.set_current_timestamp_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- =============== 表结构 ===============
create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  username text unique not null,
  full_name text not null,
  email text unique not null,
  avatar_url text,
  bio text,
  location text,
  title text,
  website text,
  github_url text,
  twitter_url text,
  skills text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  description text not null,
  detailed_description text,
  category text,
  cover_image text,
  gallery_images text[] default '{}',
  technologies text[] not null default '{}',
  status text not null default 'in-progress',
  featured boolean not null default false,
  start_date date,
  end_date date,
  demo_url text,
  github_url text,
  project_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  category text,
  cover_image text,
  tags text[] not null default '{}',
  read_time integer,
  published boolean not null default false,
  view_count integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_category on public.projects (category);
create index if not exists idx_projects_status on public.projects (status);
create index if not exists idx_blog_posts_category on public.blog_posts (category);
create index if not exists idx_blog_posts_published_at on public.blog_posts (published_at desc);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute procedure public.set_current_timestamp_updated_at();

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row
execute procedure public.set_current_timestamp_updated_at();

drop trigger if exists set_blog_posts_updated_at on public.blog_posts;
create trigger set_blog_posts_updated_at
before update on public.blog_posts
for each row
execute procedure public.set_current_timestamp_updated_at();

-- =============== 初始化数据 ===============
truncate table public.blog_posts restart identity cascade;
truncate table public.projects restart identity cascade;
truncate table public.profiles restart identity cascade;

insert into public.profiles (
  id, username, full_name, email, avatar_url, bio, location, title,
  website, github_url, twitter_url, skills
) values (
  '11111111-1111-1111-1111-111111111111',
  'zhangsan',
  '张三',
  'zhangsan@example.com',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
  '全栈开发者，专注于高性能Web应用与知识分享，热爱React、TypeScript与云原生生态。',
  '上海 · 中国',
  '全栈工程师 / 技术博主',
  'https://example.com',
  'https://github.com/zhangsan',
  'https://twitter.com/zhangsan_dev',
  ARRAY['React', 'TypeScript', 'Node.js', 'Supabase', 'DevOps', 'PostgreSQL']
);

insert into public.projects (
  user_id, title, description, detailed_description, category, cover_image,
  gallery_images, technologies, status, featured, start_date, end_date,
  demo_url, github_url, project_url
) values
(
  '11111111-1111-1111-1111-111111111111',
  '个人博客系统',
  '基于React与Node.js的全栈博客/作品集平台，整合内容管理、SEO与评论模块。',
  $$## 项目概述
结合 Gatsby 与 Ghost 的优势，提供快速、安全且易扩展的博客系统。

## 关键功能
- 静态化渲染与增量更新
- Markdown 内容管理
- 自定义主题与暗色模式
- Vercel/Netlify 一键部署$$,
  'React',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop'
  ],
  ARRAY['React', 'TypeScript', 'Gatsby', 'Ghost', 'GraphQL'],
  'completed',
  true,
  '2023-01-01',
  '2023-06-30',
  'https://www.freedidi.com/',
  'https://github.com/tryghost/gatsby-starter-ghost',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '电商平台',
  '企业级电商前台与后台一体化解决方案，覆盖商品、订单、营销与支付闭环。',
  $$## 项目概述
基于 Shopify Quilt 生态打造组件化电商平台，支持多终端运营。

## 关键功能
- 商品检索/过滤
- 购物车与优惠券
- 后台订单看板
- 单元测试覆盖$$,
  'React',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop'
  ],
  ARRAY['React', 'TypeScript', 'Redux', 'GraphQL', 'Jest'],
  'completed',
  true,
  '2022-03-01',
  '2022-12-31',
  'https://www.macrozheng.com/admin/',
  'https://github.com/shopify/quilt',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '任务管理应用',
  '支持团队协作的任务/OKR 管理工具，提供多视图看板与通知。',
  $$## 项目概述
借鉴 TodoMVC 的极简体验，强化多人协作、筛选与快捷操作。

## 亮点
- Vue3 + TypeScript 重构
- Tailwind 自定义主题
- Firebase 鉴权/数据同步$$,
  '其他',
  'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop'
  ],
  ARRAY['Vue', 'TypeScript', 'Firebase', 'Tailwind'],
  'completed',
  true,
  '2021-05-01',
  '2021-08-31',
  'https://notion-enhancer.github.io/',
  'https://github.com/notion-enhancer/notion-enhancer',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '数据可视化仪表板',
  '实时监控企业 KPI 的可视化平台，支持多种图表与联动交互。',
  $$## 项目概述
基于 Nivo + React 构建响应式可视化套件，可在 WebSocket 推送下实时刷新。

## 亮点
- D3 驱动的高性能绘制
- 动画与缩放交互
- 模块化主题配置$$,
  'React',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop'
  ],
  ARRAY['React', 'D3.js', 'TypeScript', 'WebSocket'],
  'in-progress',
  false,
  '2023-02-01',
  null,
  'https://nivo.rocks/',
  'https://github.com/nivo/nivo',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '移动应用开发',
  'React Native + GraphQL 跨平台移动端，聚焦内容消费与实时推送。',
  $$核心能力：
- Expo 快速迭代
- GraphQL 聚合后端
- MongoDB Atlas 存储$$,
  '其他',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'],
  ARRAY['React Native', 'GraphQL', 'MongoDB'],
  'planning',
  false,
  '2024-02-01',
  null,
  null,
  'https://github.com/software-mansion/react-native-reanimated',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  'AI助手工具',
  '结合 OpenAI + FastAPI 的智能助手，支持上下文记忆与检索增强。',
  $$功能亮点：
- RAG 检索增强
- 多模型切换
- Docker 容器化部署$$,
  '其他',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop'],
  ARRAY['Python', 'FastAPI', 'OpenAI', 'Redis'],
  'completed',
  false,
  '2023-11-01',
  '2024-02-15',
  'https://platform.openai.com/docs/plugins/examples/retrieval',
  'https://github.com/openai/chatgpt-retrieval-plugin',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '微服务架构',
  'Node.js + gRPC + Kubernetes 的微服务模板，内置 API Gateway 与链路追踪。',
  $$特性：
- Docker Compose 本地联调
- OpenTelemetry 监控
- CI/CD 流水线示例$$,
  'Node.js',
  'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop'],
  ARRAY['Node.js', 'Docker', 'Kubernetes', 'gRPC'],
  'completed',
  false,
  '2022-09-01',
  '2023-03-31',
  'https://grpc.io/docs/languages/node/',
  'https://github.com/grpc/grpc-node',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '区块链应用',
  '以 Web3.js 构建的去中心化应用示例，包含智能合约与钱包交互。',
  $$功能：
- Solidity 智能合约
- Metamask 钱包签名
- Truffle 部署脚本$$,
  '其他',
  'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=600&fit=crop'],
  ARRAY['Solidity', 'Web3.js', 'Ethereum'],
  'in-progress',
  false,
  '2024-03-01',
  null,
  'https://trufflesuite.com/docs/truffle/quickstart/',
  'https://github.com/trufflesuite/truffle',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '游戏开发',
  '自研 2D 游戏引擎 Demo，支持精灵动画、碰撞检测与关卡编辑。',
  $$技术栈：C++ / OpenGL / SDL
亮点：跨平台编译、资源热加载。$$,
  '其他',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop'],
  ARRAY['C++', 'OpenGL', 'SDL'],
  'planning',
  false,
  null,
  null,
  null,
  'https://github.com/libsdl-org/SDL',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '云原生应用',
  'Terraform + AWS EKS 的云原生落地方案，搭建可扩展的容器平台。',
  $$交付内容：
- EKS 基础设施模块
- GitOps 部署流程
- Prometheus + Grafana 观测$$,
  'Node.js',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop'],
  ARRAY['AWS', 'Terraform', 'Kubernetes', 'Node.js'],
  'completed',
  false,
  '2022-01-10',
  '2022-07-30',
  'https://registry.terraform.io/modules/terraform-aws-modules/eks/aws/latest',
  'https://github.com/terraform-aws-modules/terraform-aws-eks',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '大数据处理',
  'Spark + Kafka + Hadoop 流批一体数仓案例，提供实验脚本。',
  $$亮点：
- PySpark 作业模板
- Kafka 流式 ETL
- Airflow 任务编排$$,
  '其他',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'],
  ARRAY['Spark', 'Hadoop', 'Kafka', 'Airflow'],
  'completed',
  false,
  '2021-04-01',
  '2021-12-31',
  'https://spark.apache.org/examples.html',
  'https://github.com/apache/spark',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  '物联网平台',
  'MQTT + Edge 侧的物联网设备管理平台，含设备影子与告警。',
  $$功能：
- 设备注册/分组
- 实时遥测
- Python SDK/CLI$$,
  '其他',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'],
  ARRAY['MQTT', 'Python', 'Raspberry Pi'],
  'in-progress',
  false,
  '2023-06-01',
  null,
  'https://www.eclipse.org/paho/index.php?page=clients/python/docs/index.php',
  'https://github.com/eclipse/paho.mqtt.python',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  'TypeScript全栈API服务',
  'NestJS + Prisma + React Admin 的全栈服务模板，覆盖权限、RBAC 与多环境部署。',
  $$模块：
- JWT/Refresh Token
- DTO 校验
- Swagger 文档
- Docker Compose 部署$$,
  'TypeScript',
  'https://picsum.photos/id/0/800/600',
  ARRAY['https://picsum.photos/id/0/800/600'],
  ARRAY['TypeScript', 'NestJS', 'Prisma', 'React'],
  'completed',
  false,
  '2023-07-01',
  '2023-10-31',
  'https://nestjs.com/',
  'https://github.com/nestjs/nest',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  'TS+Vue3企业级管理系统',
  '基于 Element Plus 的中后台系统脚手架，集成权限、主题与多语言。',
  $$能力：
- 动态菜单与路由
- 主题定制与暗黑模式
- Pinia 状态管理$$,
  'TypeScript',
  'https://picsum.photos/id/180/800/600',
  ARRAY[
    'https://picsum.photos/id/180/800/600',
    'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&h=600&fit=crop'
  ],
  ARRAY['TypeScript', 'Vue 3', 'Element Plus', 'Pinia'],
  'completed',
  false,
  '2023-05-01',
  '2023-08-31',
  'https://element-plus.org/zh-CN/component/button.html',
  'https://github.com/element-plus/element-plus',
  null
),
(
  '11111111-1111-1111-1111-111111111111',
  'TypeScript桌面应用',
  'Electron + React 的跨平台桌面工具，提供离线数据与自动更新。',
  $$亮点：
- Electron Forge 打包
- SQLite 本地缓存
- 自动更新与崩溃上报$$,
  'TypeScript',
  'https://picsum.photos/id/48/800/600',
  ARRAY[
    'https://picsum.photos/id/48/800/600',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=600&fit=crop'
  ],
  ARRAY['TypeScript', 'Electron', 'React', 'SQLite'],
  'in-progress',
  false,
  '2023-09-01',
  null,
  'https://www.electronjs.org/docs/latest/tutorial/quick-start',
  'https://github.com/electron/electron',
  null
);

insert into public.blog_posts (
  user_id, title, slug, excerpt, content, category, cover_image,
  tags, read_time, published, view_count, published_at
) values
(
  '11111111-1111-1111-1111-111111111111',
  'React Hooks 最佳实践',
  'react-hooks-最佳实践',
  '深入探讨 React Hooks 的使用技巧和常见陷阱，帮助你写出更优雅的 React 代码。',
  $$<h2>引言</h2>
<p>React Hooks 自 16.8 版本引入以来，彻底改变了我们编写组件的方式。本文总结了一线项目中最实用的经验。</p>
<h2>useState 最佳实践</h2>
<ul>
  <li>依赖旧状态时使用函数式更新</li>
  <li>相关字段可合并为对象，减少 setState 次数</li>
</ul>
<h2>useEffect 小贴士</h2>
<p>控制依赖项、防抖副作用、封装自定义 Hook 是保证性能的关键。</p>$$,
  'React',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
  ARRAY['React', 'Hooks', '前端'],
  8,
  true,
  0,
  '2024-01-15'
),
(
  '11111111-1111-1111-1111-111111111111',
  'TypeScript 类型系统详解',
  'typescript-类型系统详解',
  '全面解析 TypeScript 类型系统，从基础类型到高级类型编程。',
  $$<h2>TS 类型系统概述</h2>
<p>TypeScript 通过静态类型让大型项目更加稳健。本篇从基础到高级特性逐步拆解。</p>
<h2>接口与类型别名</h2>
<p>理解二者差异与互补关系，帮助我们设计更语义化的数据结构。</p>
<h2>泛型与条件类型</h2>
<p>示例讲解 Partial、Record、infer 等常见模式。</p>$$,
  'TypeScript',
  'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=600&fit=crop',
  ARRAY['TypeScript', '类型系统', '前端'],
  12,
  true,
  0,
  '2024-01-10'
),
(
  '11111111-1111-1111-1111-111111111111',
  'Node.js 性能优化指南',
  'nodejs-性能优化指南',
  '分享 Node.js 应用性能优化的实用技巧，涵盖内存、异步与监控。',
  $$<h2>内存管理</h2>
<p>通过 Heap Snapshot、Clinic.js 排查泄漏，利用 Stream/Buffer 减少拷贝。</p>
<h2>异步优化</h2>
<p>合理使用 worker_threads 与消息队列，避免阻塞事件循环。</p>
<h2>监控调优</h2>
<p>介绍 APM、OpenTelemetry 在 Node 服务中的落地。</p>$$,
  'Node.js',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  ARRAY['Node.js', '性能优化', '后端'],
  10,
  true,
  0,
  '2024-01-05'
),
(
  '11111111-1111-1111-1111-111111111111',
  'PostgreSQL 数据库设计模式',
  'postgresql-数据库设计模式',
  '探讨 PostgreSQL 数据库设计最佳实践，包括索引、查询与表结构。',
  $$<h2>表结构设计</h2>
<p>对范式/反范式取舍、字段类型选择给出建议。</p>
<h2>索引策略</h2>
<p>BTREE、GIN、BRIN 各自适用场景与监控方法。</p>
<h2>查询优化</h2>
<p>如何阅读 EXPLAIN、利用 CTE/窗口函数构建高效语句。</p>$$,
  '数据库',
  'https://images.unsplash.com/photo-1618788372246-79faff0c3742?w=800&h=600&fit=crop',
  ARRAY['PostgreSQL', '数据库', '后端'],
  15,
  true,
  0,
  '2024-01-01'
),
(
  '11111111-1111-1111-1111-111111111111',
  'Docker 容器化部署实战',
  'docker容器化部署实战',
  '从零开始学习 Docker 容器化部署，多阶段构建、网络配置与编排。',
  $$<h2>多阶段构建</h2>
<p>示例 Dockerfile 展示如何压缩镜像体积并提升安全性。</p>
<h2>网络与存储</h2>
<p>讲解 bridge/host 网络、Volume/Bind 挂载的应用。</p>
<h2>编排工具</h2>
<p>介绍 Compose 与 Kubernetes 的迁移思路。</p>$$,
  'DevOps',
  'https://images.unsplash.com/photo-1629904853893-c2c8981a1c5f?w=800&h=600&fit=crop',
  ARRAY['Docker', 'DevOps', '部署'],
  20,
  true,
  0,
  '2023-12-28'
),
(
  '11111111-1111-1111-1111-111111111111',
  '前端工程化建设指南',
  '前端工程化建设指南',
  '构建现代化前端工程体系，覆盖构建工具、规范与自动化测试。',
  $$<h2>工程化目标</h2>
<p>围绕质量、效率与可维护性拆解建设路线。</p>
<h2>构建与部署</h2>
<p>对 Webpack/Vite、CI/CD、环境配置进行对比说明。</p>
<h2>质量保障</h2>
<p>代码规范、Lint、单元/端到端测试的一揽子方案。</p>$$,
  '前端',
  'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&h=600&fit=crop',
  ARRAY['前端', '工程化', '构建工具'],
  18,
  true,
  0,
  '2023-12-25'
);

-- 结束

