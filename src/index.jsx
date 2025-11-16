import Post from '@models/post'
import '@css/style.css'
import '@less/style.less'
import '@sass/style.scss'
import '@sass/style.sass'
import data from '@assets/fonts/data'
import logo from '@assets/favicon.png'
import xml from '@assets/fonts/data.xml'
import $ from 'jquery'
import React from 'react'
import * as ReactDOM from 'react-dom/client'
import '@models/lodash'

// const post = new Post('Webpack Post Title', logo )
// $('pre').addClass('code').html(post.toString())

// $('pre').html(post.toString());

const post = new Post('Webpack Post Title', logo)
$('<pre />').addClass('code').html(post.toString()).appendTo('container')
console.log('Post to string:', post.toString())

console.log('JSON data:', data)


console.log('Logo', logo)

console.log('XML data:', xml)

async function start() {
  return await new Promise((r) => setTimeout(() => r('Async done.'), 2000))
}

start().then((res) => console.log(res))

class Util {
  static id = Date.now();
}
console.log('Util Id:', Util.id);

const root = ReactDOM.createRoot(document.getElementById('root'))
const App = () => {
  return (
  <div className="container">
    <h1>Webpack training</h1>
    <div class="logo"></div>
    <pre></pre>

    <div className="less">
      <h2>Less</h2>
    </div>

    <div className="scss">
      <h2>SCSS</h2>
    </div>

    <div className="sass">
      <h2>SASS</h2>
    </div>
  </div>
  
)

}
root.render(<App />)