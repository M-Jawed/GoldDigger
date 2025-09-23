import path from 'node:path'
import fs from 'node:fs/promises'

export const getData = async () => {
    try {
        const filePath = path.join('data', 'data.json')
        const readFile = await fs.readFile(filePath, 'utf8')

        if(!readFile.trim()){
            return []
        }
        return JSON.parse(readFile)
    }catch(err){
        if(err.code === 'ENOENT'){
            return []
        }
        console.log('Error reading data.json'. err)
        return []
    }
}