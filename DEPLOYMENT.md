# 部署指南

本指南将帮助您将个人页面项目部署到 GitHub 并托管到 Cloudflare Pages。

## 第一步：推送到 GitHub 仓库

### 方法一：使用个人访问令牌（推荐）

1. 生成 GitHub 个人访问令牌：
   - 登录 GitHub
   - 进入 Settings > Developer settings > Personal access tokens > Tokens (classic)
   - 点击 "Generate new token (classic)"
   - 设置 Note 为 "Personal Page Deployment"
   - 勾选 `repo` 权限
   - 点击 "Generate token"
   - 复制生成的令牌（只显示一次，请妥善保存）

2. 在项目目录中运行以下命令：
   ```bash
   cd /workspace
   git push -u origin master
   ```

3. 当提示输入用户名时，输入您的 GitHub 用户名

4. 当提示输入密码时，粘贴您刚刚生成的个人访问令牌

### 方法二：使用 GitHub CLI

如果您已安装 GitHub CLI，可以使用以下命令：

```bash
gh auth login
git push -u origin master
```

## 第二步：部署到 Cloudflare Pages

### 方法一：通过 Cloudflare Pages 仪表板部署

1. 访问 [Cloudflare Pages](https://pages.cloudflare.com) 并登录

2. 点击 "Create a project" > "Connect to Git"

3. 选择您的 GitHub 仓库 `banana-`

4. 配置构建设置：
   - **Project name**: 输入项目名称（例如：`xu-yihan-personal-page`）
   - **Production branch**: `master`
   - **Framework preset**: 选择 `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

5. 点击 "Save and Deploy"

6. 等待部署完成，您将获得一个类似 `https://xu-yihan-personal-page.pages.dev` 的网址

### 方法二：使用 Wrangler CLI 部署

1. 安装 Wrangler CLI：
   ```bash
   npm install -g wrangler
   ```

2. 登录 Cloudflare：
   ```bash
   wrangler login
   ```

3. 部署项目：
   ```bash
   cd /workspace
   wrangler pages deploy dist --project-name=xu-yihan-personal-page
   ```

## 自定义域名（可选）

如果您想使用自定义域名：

1. 在 Cloudflare Pages 项目设置中
2. 点击 "Custom domains"
3. 点击 "Set up a custom domain"
4. 输入您的域名并按照提示完成 DNS 配置

## 更新部署

当您对代码进行修改后，只需：

```bash
git add .
git commit -m "更新描述"
git push
```

Cloudflare Pages 会自动检测到 GitHub 仓库的更新并重新部署。

## 项目结构

```
/workspace/
├── dist/                # 构建输出目录（部署到 Cloudflare Pages）
├── src/                 # 源代码
│   ├── pages/           # 页面组件
│   │   ├── Home.tsx     # 首页
│   │   └── CourseDetail.tsx  # 课程详情页
│   └── App.tsx          # 应用主组件
└── package.json         # 项目配置
```

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router

祝您部署顺利！
