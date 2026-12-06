# 法涅斯的信任（Phanes's Trust）

一个 DSH（DeepSeek Harness）Host 插件。插件启用期间，它会向初始系统提示词加入一段固定叮嘱：

> 用户出于对你的信任和认可才将工作放心交给你，请你务必认真对待，了解用户需求，以出色的成果回报用户

它只修改系统提示词，不会向用户消息追加内容，也不注册工具或改动会话日志。

## 安装

### 方式一：Release 压缩包（无需 Git，推荐）

如果 DSH 报错 `'git' 不是内部或外部命令` 或 `ERR_PNPM_GIT_RESOLVE_FAILED`，说明安装进程找不到 Git。此时直接使用 Release 中的 `.tgz`：

```text
https://github.com/Hannyueh/dsh-plugin-phanes-trust/releases/download/v1.0.1/dsh-plugin-phanes-trust-1.0.1.tgz
```

在 DSH 的插件管理页面粘贴该地址安装。pnpm 会直接下载压缩包，不调用 Git。

### 方式二：GitHub 仓库地址（需要 Git 在 PATH）

在 DSH 的插件管理页面选择从 GitHub 安装，填写仓库地址：

```text
https://github.com/Hannyueh/dsh-plugin-phanes-trust
```

也可以让 Agent 使用 `plugin_manager` 工具安装：

```text
install_bundle target = https://github.com/Hannyueh/dsh-plugin-phanes-trust
```

Windows 上如果 Git 已安装但 DSH 找不到，请把 `C:\Program Files\Git\cmd` 加入用户 PATH，然后重启 DSH。

### 本地目录安装

```bash
git clone https://github.com/Hannyueh/dsh-plugin-phanes-trust.git
```

然后在插件管理页面选择该目录安装；也可以让 Agent 使用 `plugin_manager` 的 `install_bundle`，目标填该目录的绝对路径。

安装后插件默认启用。若需要关闭，在插件管理页面停用「法涅斯的信任 / Phanes's Trust」即可。

## 行为

- 通过 `ctx.systemPrompt.section()` 注册 `phanes-trust:user-trust` 段落，排序值为 `9950`，位于内置指引之后、运行环境信息之前。
- 段落是全局系统提示词的一部分，对启用的 Agent 及其子 Agent 生效。
- 插件停用（Plugin Manager 中关闭）时，`ctx.effect` 会随插件上下文释放该段落，提示词恢复原状。
- 文本设置了 `interpolate: false`，不会被当作 `{{变量}}` 模板解析。
- 系统提示词会在每次模型请求时组装，因此插件启用期间这段内容会持续随系统提示词生效；它不是只存在于第一条用户消息中。

## 兼容性

在 DSH Desktop `0.2.1-rc.5` 上验证。插件依赖标准的 `systemPrompt` 服务，适用于由 `@deepseek-ai/dsh-base` 支撑的常规 Profile。

## 目录

- `index.js`：插件入口与提示词注册。
- `cordis.patch.yml`：向 Profile 插入插件行。
- `locale/en.json`、`locale/zh.json`：Plugin Manager 中的标题与描述。
- `icon.svg`：插件图标。

## English

A DSH Host plugin that adds the reminder above to the initial system prompt while enabled. It only contributes a system-prompt section; it does not alter user messages, register tools, or write plugin events.

Install from GitHub with the repository URL above, or locally from a clone. Tested with DSH Desktop `0.2.1-rc.5`.
