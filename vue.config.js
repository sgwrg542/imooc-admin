const { defineConfig } = require('@vue/cli-service')
const path = require('path')

function resolve (dir) {
  return path.join(__dirname, dir)
}

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    client: {
      overlay: false
    },
    proxy: {
      '/api': {
        target: 'https://api.imooc-admin.lgdsunday.club/',
        changeOrigin: true
      }
    }
  },
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@views': path.resolve(__dirname, 'src/views')
      },
      // ========= 如果你后续前端代码依然要path垫片再保留 =========
      fallback: {
        path: require.resolve('path-browserify')
      }
    }
  },
  // 新增 svg-sprite-loader 配置
  chainWebpack (config) {
    // 普通svg排除 src/icons，交给默认loader处理
    config.module
      .rule('svg')
      .exclude.add(resolve('src/icons'))
      .end()

    // src/icons 内部svg使用 svg-sprite-loader
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()
  }
})
