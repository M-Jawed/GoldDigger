import path from 'node:path'
import fs from 'node:fs/promises'

export const getData = async () => {
    try {
        const filePath = path.join('data', 'data.json')
        const readFile = await fs.readFile(filePath, 'utf8')
        const parsedJSON = JSON.parse(readFile)
        return parsedJSON
    }catch(err){
        console.log(err)
        return
    }
}