---
icon: bulb
---

# ESLint Carlos Rules

看到 `createAlert("A", 3, true, false)` 时，你能一眼看出两个布尔值的含义吗？我把这类检查写进了 `max-params-plus` 规则。函数的形参数量一旦超过设定值，ESLint 就会建议把相关参数整理成对象。

[GitHub 源码](https://github.com/ChinaCarlos/eslint-plugin-carlos) · [npm 包](https://www.npmjs.com/package/eslint-plugin-carlos-rules)

## 安装与配置

在已经使用 ESLint 的项目中安装插件。以下示例对应 `1.0.3` 版。

```bash
pnpm add -D eslint-plugin-carlos-rules
```

使用扁平配置时，在 `eslint.config.mjs` 中注册插件。已有配置的项目可以把下方对象追加到配置数组。

```js
import carlos from 'eslint-plugin-carlos-rules'

export default [{
  plugins: { 'carlos-rules': carlos },
  rules: {
    'carlos-rules/max-params-plus': ['warn', { maxParams: 3 }]
  }
}]
```

旧版 `.eslintrc` 项目可在 `extends` 中加入 `plugin:carlos-rules/recommended`。默认上限为 3，允许提高上限。超出上限的函数声明、表达式、箭头函数和类方法都会触发检查。

## 用一条提醒试试

```js
// 四个参数，超过上限
function createAlert(code, limit, email, push) {}

// 把可选配置收进对象
function createReminder(code, { limit, email, push }) {}
createReminder('A', { limit: 3, email: true, push: false })
```

把示例存成 `example.js`，运行 `pnpm exec eslint example.js`。第一条声明会收到提示。规则只检查形参数量，修改调用方式需要同步更新调用方。

[继续阅读自定义 ESLint 规则的实现](../blog/eslint.md)
