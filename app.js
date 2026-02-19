let muji = [
    {
        img: './1.png',
        categoria: 'Featured',
        namee: 'Nairo Series®'
    },
      {
        img: './2.png',
        categoria: 'New',
        namee: 'Kensho Series®'
    },
      {
        img: './3.png',
        categoria: 'Handmade',
        namee: 'Atarashi Series®'
    }
]

let box = document.querySelector('.jsbox > div')


muji.forEach(i => {
    box.insertAdjacentHTML('beforeend', `
           <div class="vvv">
                        <img src="${i.img}" alt="">
                        <p>${i.categoria}</p>
                        <b>${i.namee}</b>
                      </div>
        `)
})