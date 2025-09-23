import http from 'node:http'
import path, { parse } from 'node:path'
import fs from 'node:fs/promises'
import { sendJSON } from './utils/sendJSON.js'
import { getContentType } from './utils/getContentType.js'
import { parsedJsonBody } from './utils/parsedJSONBody.js'
import { getData } from './utils/getData.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
    if(req.url === '/api'){
        if(req.method === 'GET'){

            const filePath = path.join('data', 'data.json')
            const readFile = await fs.readFile(filePath, 'utf8')

            sendJSON(res, 201, 'application/json', readFile)

        } else if (req.method === 'POST'){
            const newData = await parsedJsonBody(req, res)
            
            const data = await getData()
            data.push(newData)

            const filePath = path.join('data', 'data.json')
            await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8')

            return sendJSON(res, 201, 'application/json', JSON.stringify(newData))
        }
    }
    const filePath = path.join('public', req.url === '/' ? 'index.html' : req.url)
    const ext = path.extname(filePath)
    const contentType = getContentType(ext)
    try {
        const content = await fs.readFile(filePath, 'utf8')
        sendJSON(res, 201, contentType, content)
    } catch(err){
        if(err === 'ENOENT'){
            res.writeHead(404, {'Content-Type': 'text/plain'})
            res.end('404 not found')
        } else {
            res.writeHead(500, {'Content-Type': 'text/plain'})
            res.end('500 internal server error')
        }
    }

})

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))