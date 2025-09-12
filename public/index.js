const livePrice = document.querySelector('#price-display')
livePrice.textContent = 200.90
const form = document.querySelector('#form')
const dialog = document.querySelector('.outputs')
const summary = document.querySelector('#investment-summary')
const dialogCloseBtn = document.querySelector('#dialogCloseBtn')


function handleForm(e){
    e.preventDefault()
    const priceInput = document.querySelector('#investment-amount')
    try {
        dialog.style.display = 'flex'
        dialog.style.flexDirection = 'column'
        summary.textContent = `You just bought ${livePrice.textContent} ounces (ozt) for £${priceInput.value}. \n You will recieve documentation shortley`
        dialogCloseBtn.addEventListener('click', () => {
            dialog.style.display = 'none'
            priceInput.value = ''
        })
    } catch(err){
        console.log(err)
        return
    }
}

form.addEventListener('submit', handleForm)