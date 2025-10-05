document.addEventListener('DOMContentLoaded', () => {
    const paymentMethod = localStorage.getItem('paymentMethod')
    const messages = localStorage.getItem('messages')
    const amount = localStorage.getItem('amount')

    document.getElementById('order-title').textContent = 'Счет №' + Math.floor(Math.random() * 10000)
    document.getElementById('payment-method').textContent = paymentMethod === 'card' ? 'СБП / Банковская Карта' : 'Telegram Stars'
    document.getElementById('messages-count').textContent = messages
    document.getElementById('payment-amount').textContent = amount

    document.getElementById('pay-button').addEventListener('click', () => {
        Telegram.WebApp.showAlert('Переход к оплате...')
    })
})