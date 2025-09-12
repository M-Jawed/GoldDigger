import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs/promises'
import { sendJSON } from './utils/sendJSON.js'
import { getContentType } from './utils/getContentType.js'

const PORT = 8000

const server = http.createServer(async (req, res) => {
    const filePath = path.join('public', req.url === '/' ? 'index.html' : req.url)
    const ext = path.extname(filePath)
    const contentType = getContentType(ext)
    const content = await fs.readFile(filePath, 'utf8')
    sendJSON(res, 201, contentType, content)

})

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))