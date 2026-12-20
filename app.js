let btn = document.getElementById('btn')
let h1 = document.getElementById('h1')
let btn1 = document.getElementById('btn-1')


btn.addEventListener('click', () => {
    btn.style.display = 'none'
    h1.style.display = 'inline'
})

btn1.addEventListener('click', () => {

 let quantity = parseInt(document.getElementById('order').value)

    let placeOrder = new Promise((resolve, reject) => {
        if (quantity > 0 && quantity <= 10) {
            resolve('ORDER PLACED SUCCESSFULLY')
        } else {
            reject('SOMETHING WENT WRONG,<br> ORDER WAS NOT PLACED')
        }
    })

    placeOrder
        .then((message) => {
            h1.innerHTML = message     
        })
        .catch((error) => {
            h1.innerHTML = error       
        })
})