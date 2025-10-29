document.addEventListener('DOMContentLoaded' , () => {
    const artistsData = [
        { name: 'Henrique & Juliano' , image: './img/spotiy — ImgBB_files/artista-henrique-juliano.jpg'},
        { name: 'Jorge & Mateus' , image: './img/spotiy — ImgBB_files/artista-jorge-mateus.jpg'},
        { name: 'Ze Neto & Cristiano' , image: './img/spotiy — ImgBB_files/artista-ze-neto.jpg'},
        { name: 'Gustavo Lima' , image: './img/spotiy — ImgBB_files/artista-gustavo-limma.jpg'},
        { name: 'Luan Santana' , image: './img/spotiy — ImgBB_files/artista-luan-santana.jpg'},
        { name: 'Mateus & Kauan' , image: './img/spotiy — ImgBB_files/artista-mateus-kauan.jpg'},
    ]

    const albunsData = [
            { 
                name: 'White noise (Sleep & Relaction Sounds)' , 
                artist: 'Sleppy Jonh' , 
                image: './img/spotiy — ImgBB_files/album-white-noise.jpg'
            },
            { 
                name: 'O ceu explica tudo (Ao Vivo)' , 
                artist: 'Henrique & Juliano' , 
                image: './img/spotiy — ImgBB_files/album-ceu-explica.jpg'
            },
            { 
                name: 'Nada como um dia apos o outro' , 
                artist: 'Racionais' , 
                image: './img/spotiy — ImgBB_files/album-vida-loka.jpg'
            },
            { 
                name: 'Hit Me Hard And Soft' , 
                artist: 'Billie Ellish' , 
                image: './img/spotiy — ImgBB_files/album-hit-me.jpg'
            },
            { 
                name: 'Caju' , 
                artist: 'Liniker' , 
                image: './img/spotiy — ImgBB_files/album-caju.jpg'
            },
            { 
                name: 'Escandalo Intimo' , 
                artist: 'Luiza Sonza' , 
                image: './img/spotiy — ImgBB_files/album-escandalo.jpg'
            },
        ]

        const artistsGrid = document.querySelector('.artists-grid')
        const albunsGrid = document.querySelector('.albums-grid')

        artistsData.forEach(artist => {
            const artistCard = document.createElement('div')
            artistCard.classList.add('artist-card')
            
            artistCard.innerHTML = `
                <img src="${artist.image}" alt="imagem do ${artist.name}">
                <div>
                    <h3>${artist.name}</h3>
                    <p>artista</p>
                </div>  
            `  
            artistsGrid.appendChild(artistCard)        
        })

        albunsData.forEach(album => {
            const albumCard = document.createElement('div')
            albumCard.classList.add('album-card')
            
            albumCard.innerHTML = `
                <img src="${album.image}" alt="imagem do ${album.name}">
                <div>
                    <h3>${album.name}</h3>
                    <p>${album.artist}</p>
                </div>         
            `  
            albunsGrid.appendChild(albumCard)
        })

})

