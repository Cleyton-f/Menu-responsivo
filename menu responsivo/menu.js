function menuShow() {

    const menuCell = document.querySelector(".cell")

    if (menuCell.classList.contains('open')) {

        menuCell.classList.remove('open')

    } else {
        menuCell.classList.add('open')
    }
}