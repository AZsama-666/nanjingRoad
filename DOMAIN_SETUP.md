# UP9.life 域名绑定 GitHub Pages 操作指南

## 步骤概览

1. ✅ 已创建 CNAME 文件（包含 UP9.life）
2. ✅ 已创建 GitHub Actions 工作流（自动部署）
3. ⏳ 需要启用 GitHub Pages
4. ⏳ 需要配置 DNS 记录

---

## 第一步：启用 GitHub Pages

### 方法A：使用 GitHub Actions（推荐）

1. 访问仓库设置：https://github.com/AZsama-666/nanjingRoad/settings/pages
2. 在 "Source" 部分，选择 **"GitHub Actions"**
3. 保存设置

### 方法B：使用 main 分支

1. 访问：https://github.com/AZsama-666/nanjingRoad/settings/pages
2. 在 "Source" 部分，选择 **"Deploy from a branch"**
3. Branch 选择：**main**
4. Folder 选择：**/ (root)**
5. 点击 **Save**

---

## 第二步：配置 DNS 记录

在您的域名服务商（如 Cloudflare、阿里云、腾讯云等）添加以下 DNS 记录：

### 方式1：CNAME 记录（推荐）

| 类型 | 名称 | 值 | TTL |
|------|------|-----|-----|
| CNAME | @ | AZsama-666.github.io | 自动 |
| CNAME | www | AZsama-666.github.io | 自动 |

**说明：**
- `@` 表示根域名（UP9.life）
- `www` 表示 www.UP9.life
- 值必须是：`你的用户名.github.io`（即 `AZsama-666.github.io`）

### 方式2：A 记录（如果 CNAME 不支持根域名）

如果您的 DNS 服务商不支持根域名使用 CNAME（如某些服务商），使用 A 记录：

| 类型 | 名称 | 值 | TTL |
|------|------|-----|-----|
| A | @ | 185.199.108.153 | 自动 |
| A | @ | 185.199.109.153 | 自动 |
| A | @ | 185.199.110.153 | 自动 |
| A | @ | 185.199.111.153 | 自动 |
| CNAME | www | AZsama-666.github.io | 自动 |

**GitHub Pages IP 地址（2024年更新）：**
- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

---

## 第三步：验证配置

### 1. 检查 GitHub Pages 状态

访问：https://github.com/AZsama-666/nanjingRoad/settings/pages

应该看到：
- ✅ "Your site is live at https://AZsama-666.github.io/nanjingRoad/"
- ✅ 自定义域名显示：UP9.life

### 2. 检查 DNS 解析

使用命令行检查：

```bash
# Windows
nslookup UP9.life
nslookup www.UP9.life

# 或使用在线工具
# https://dnschecker.org/
```

### 3. 等待 DNS 传播

- DNS 更改通常需要 **5分钟到48小时** 生效
- 全球 DNS 传播可能需要更长时间

### 4. 测试访问

DNS 生效后，访问：
- https://UP9.life
- https://www.UP9.life

---

## 第四步：启用 HTTPS（自动）

GitHub Pages 会自动为自定义域名配置 SSL 证书：
- 通常需要 **几分钟到几小时**
- 在仓库设置中会显示 "Certificate ready" 状态

---

## 常见问题

### Q1: DNS 记录添加后无法访问？

**检查清单：**
- ✅ CNAME 文件已提交到仓库
- ✅ GitHub Pages 已启用
- ✅ DNS 记录值正确（AZsama-666.github.io）
- ✅ 等待 DNS 传播（最多 48 小时）

### Q2: 显示 "Not Found"？

- 检查仓库是否为 Public（GitHub Pages 免费版需要 Public）
- 检查 CNAME 文件是否在根目录
- 检查 GitHub Pages 是否已启用

### Q3: SSL 证书未生效？

- 等待 GitHub 自动配置（通常几分钟）
- 确保 DNS 记录正确
- 清除浏览器缓存

### Q4: 如何强制 HTTPS？

在仓库设置中：
1. Settings → Pages
2. 勾选 "Enforce HTTPS"

---

## 快速检查命令

```bash
# 检查 DNS 解析
nslookup UP9.life

# 检查 GitHub Pages 状态
curl -I https://UP9.life

# 检查 SSL 证书
openssl s_client -connect UP9.life:443 -servername UP9.life
```

---

## 当前仓库状态

- ✅ CNAME 文件已创建
- ✅ GitHub Actions 工作流已配置
- ⏳ 等待启用 GitHub Pages
- ⏳ 等待配置 DNS 记录

---

## 下一步操作

1. **立即执行**：访问 https://github.com/AZsama-666/nanjingRoad/settings/pages 启用 Pages
2. **配置 DNS**：在域名服务商添加 CNAME 记录
3. **等待生效**：DNS 传播和 SSL 证书配置

完成后，UP9.life 将自动指向您的 GitHub Pages 网站！
