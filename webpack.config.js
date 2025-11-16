const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
// const CssMinimizerWebpackPlugin = require('css-minimizer-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
// const { optimize } = require('webpack');
const TerserPlugin = require('terser-webpack-plugin');
const EslintWebpackPlugin = require('eslint-webpack-plugin')

const IS_DEV = process.env.NODE_ENV === 'development'
const IS_PROD = process.env.NODE_ENV === 'production'

const optimize = () => {
  const config = {
    splitChunks: {
      chunks: 'all'
    },
    // minimizer:true,
    minimizer: [
      new CssMinimizerPlugin(),
      new TerserPlugin()
    ]
  }

  if (IS_PROD) {

    config.minimizer = [new CssMinimizerPlugin(), new TerserPlugin()]
  }

  if (IS_DEV) {

  }

  return config
}

const setCssLoaders = (extra) => {
  const loaders = [MiniCssExtractPlugin.loader, 'css-loader']
  if (extra) {
    loaders.push(extra)
  }
  return loaders
}

const getFilename = (ext) =>
  `assets/${ext}/[name]${IS_DEV ? '' : '.[fullhash]'}.${ext}`


const setPlugins = () => {
  const plugins =
    [new HtmlWebpackPlugin({
      template: './index.html'
    }),

    new CleanWebpackPlugin(),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'src/favicon.png'),
          to: path.resolve(__dirname, 'dist'),
        }
      ]
    }),
    new MiniCssExtractPlugin({
      filename: getFilename('css'),
    }),

    new EslintWebpackPlugin({
      extensions: ['js'],
      configType: 'eslintrc',
      fix: true
    })

    ]



  if (IS_PROD) {

  }

  if (IS_DEV) {

  }

  return plugins
}

const setJsLoaders = (extra) => {
  const loaders = {
    loader: "babel-loader",
    options: {
      presets: ['@babel/preset-env']
    }
  }

  if (extra) {
    loaders.options.presets.push(extra)
  }

  return loaders
}

module.exports = {
  mode: 'development',
  context: path.resolve(__dirname, 'src'),
  entry: {
    main: './index.jsx',
    stat: './statistics.ts',
  },
  target: 'web',
  output: {
    filename: '[name].[fullhash].js',
    path: path.resolve(__dirname, 'dist'),
  },
  resolve: {
    extensions: ['.js', '.json', '.png'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@css': path.resolve(__dirname, 'src/assets/css'),
      '@models': path.resolve(__dirname, 'src/assets/models'),
      '@less': path.resolve(__dirname, 'src/less'),
      '@scss': path.resolve(__dirname, 'src/scss'),
      '@sass': path.resolve(__dirname, 'src/sass'),
      '@lodash': path.resolve(__dirname, 'src/models/lodash.js')
    
    }
  },

  devServer: {
    port: 4200,
    hot: false
  },

  devtool: IS_DEV ? 'source-map' : false,
  plugins: setPlugins(),

  optimization: optimize(),


  performance: {
    maxEntrypointSize: 2048576,
    maxAssetSize: 204876,
    hints: 'warning'
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: setJsLoaders('@babel/preset-typescript')
      },


      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: setJsLoaders()
      },

      {
        test: /\.jsx$/,
        exclude: /node_modules/,
        use: setJsLoaders('@babel/preset-react')

      },

      {
        test: /\.css$/,
        use: setCssLoaders()
      },
      {
        test: /\.less$/,
        use: setCssLoaders('less-loader')
      },
      {
        test: /\.s[ac]ss$/,
        use: setCssLoaders('sass-loader')
      },

      {
        test: /\.(png|jpe?g|svg|gif|webp)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name].[contenthash][ext]'
        }
      },

      {

        test: /\.(ttf|woff|woff2|eot)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name].[contenthash][ext]'
        }
      },
      {
        test: /\.xml$/,
        use: ['xml-loader']
      },

    ]
  }
};

