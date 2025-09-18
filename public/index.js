const livePrice = document.querySelector('#price-display')
livePrice.textContent = 200.90
const form = document.querySelector('#form')
const dialog = document.querySelector('.outputs')
const summary = document.querySelector('#investment-summary')
const dialogCloseBtn = document.querySelector('#dialogCloseBtn')


function handleForm(e){
    e.preventDefault()
    const priceInput = document.querySelector('#investment-amount')
    const formData = {
        livePrice: livePrice.textContent,
        price:priceInput.value
    }
    dialog.style.display = 'flex'
    dialog.style.flexDirection = 'column'
    summary.textContent = `You just bought ${livePrice.textContent} ounces (ozt) for £${priceInput.value}. \n You will recieve documentation shortley`
    dialogCloseBtn.addEventListener('click', () => {
        dialog.style.display = 'none'
        priceInput.value = ''
})
    try {
        const res = fetch('/api', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        if(res.ok){
            console.log('Form data saved')
        } else {
            console.log('Failed to save form data')
        }
    } catch(err){
        console.log(err)
        return
    }
}

form.addEventListener('submit', handleForm)