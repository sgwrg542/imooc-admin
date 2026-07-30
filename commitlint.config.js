module.exports = {
  // 继承官方约定式规范
  extends: ['@commitlint/config-conventional'],
  rules: {
    // 强制type只能使用下面枚举的值，2=报错阻止提交
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能 feature
        'fix', // 修复 bug
        'docs', // 文档注释
        'style', // 代码格式(不影响代码运行的变动)
        'refactor', // 重构(既不增加新功能，也不是修复bug)
        'perf', // 性能优化
        'test', // 增加测试
        'chore', // 构建过程或辅助工具的变动
        'revert', // 回退
        'build' // 打包
      ]
    ],
    // subject 大小写不校验，0=关闭校验
    'subject-case': [0]
  }
}
