import http from 'http';
import products  from "./products.js";

const server = http.createServer((req, res) => {
  console.log(req.method, req.url)

  if (req.method === 'GET' && req.url === '/') {
    res.end('Hello from the Campus Store server')
  } else if (req.method === 'GET' && req.url === '/api/products') {
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(products))
  } else if (req.method === 'GET' && req.url.startsWith('/api/products/')) {
    const slug = req.url.split('/')[3]
    const product = products.find((p) => p.slug === slug)

    res.setHeader('Content-Type', 'application/json')
    if (product) {
      res.end(JSON.stringify(product))
    } else {
      res.statusCode = 404
      res.end(JSON.stringify({ message: 'Product not found' }))
    }
  } 
   else if (req.method === 'POST' && req.url === '/api/products') {
    let body = ''

    req.on('data', (chunk) => {
      body += chunk
    })

    req.on('end', () => {
      const newProduct = JSON.parse(body)
      products.push(newProduct)
      res.statusCode = 201
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(newProduct))
    })
}
else{
    res.statusCode = 404
    res.end('Page not found')
  }
})


server.listen(3000, () => {
  console.log('Server running at http://localhost:3000')
})