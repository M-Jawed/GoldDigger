export const parsedJsonBody = async (req, res) => {
    let body = ''

    for await(let chunk of req){
        body += chunk
    }

    try {
        return JSON.parse(body)
    } catch(err){
        console.log(err)
        return
    }
}