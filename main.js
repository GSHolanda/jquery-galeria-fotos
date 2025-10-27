$(document).ready(function(){
    console.log(document.querySelector('header button'))
    console.log($('#btn-cancel'))

    $('header button').click(function(){
        $('form').slideToggle();
    })
    $('#btn-cancel').click(function(){
        $('form').slideUp();
    })

    $('form').on('submit', function(e){
        e.preventDefault()
        const enderecoDaNovaImagem = $('#endereco-imagem-nova').val();
        
        const novoItem = $('<li style= "display: none"></li>');
        $(`<img src="${enderecoDaNovaImagem}"></img>`).appendTo(novoItem)
        $(` 
            <div class="overlay-imagem-link">
                <a href="${enderecoDaNovaImagem}" title="Ver imagem em tamanho real" target="_blank">Ver imagem em tamanho real</a>
            </div>
        `).appendTo(novoItem)
        $(novoItem).appendTo('ul')
        $(novoItem).fadeIn(1000)
        $('#endereco-imagem-nova').val('');
    })
})