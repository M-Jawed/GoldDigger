export const parsedJsonBody = async (req) => {
    let body = ''
    for await(let chunk of req){
        body += chunk
    }

    try {
        JSON.parse(body)
    } catch(err){
        console.log(err)
        return
    }
}