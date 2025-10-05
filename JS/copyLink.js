Telegram.WebApp.ready()

document.addEventListener('DOMContentLoaded', () => {
    const copyContainers = document.querySelectorAll('.copy__input__container')

    function handleCopyLink(link) {
        if (link && typeof link === 'string' && link.trim() !== '' && link.toLowerCase() !== 'null' && !link.startsWith('Ошибка')) {
            navigator.clipboard.writeText(link).then(() => {
                Telegram.WebApp.showPopup({ message: 'Ссылка скопирована в буфер обмена' })
                console.log('Копирование успешно: ', link)
            }).catch(err => {
                Telegram.WebApp.showAlert('Ошибка копирования: ' + err.message)
                console.error('Ошибка при копировании: ', err)
            })
        } else {
            Telegram.WebApp.showAlert('Нет ссылки для копирования')
            console.warn('Недействительная ссылка для копирования: ', link)
        }
    }

    copyContainers.forEach(container => {
        const copyInput = container.querySelector('.copy__input')
        console.log('Найден input: ', copyInput)
        if (copyInput) {
            const copyButton = container.querySelector('.copy__link__button')
            console.log('Найдена кнопка: ', copyButton)
            if (copyButton) {
                copyButton.addEventListener('click', () => {
                    const link = copyInput.value
                    console.log('Попытка копирования ссылки: ', link)
                    handleCopyLink(link)
                })
            } else {
                console.error('Кнопка копирования не найдена в контейнере')
            }
        } else {
            console.error('Элемент ввода не найден в контейнере')
        }
    })
})