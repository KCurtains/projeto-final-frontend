//variáveis globais
const path = window.location.pathname;
var indexInicial = 0;
var book = {};
var dark_theme = localStorage.getItem("dark_theme") === "false";

//tema escuro 
function darkTheme(){
    const dark_theme_button = document.querySelectorAll(".dark-theme");
    const dark_objects = ["#exit", "p", "h1", "h2", "h3"];
    const light_objects = [".texto", ".book", "#main-book-page", "#form", "select"];
    const mid_objects = ["html", "#header-top", "footer"];

    // Recupera o estado do tema do localStorage
    dark_theme = localStorage.getItem("dark_theme") === "true";

    // Aplica o estado inicial ao carregar a página
    if (dark_theme) {
        dark_theme_button.forEach(button => button.setAttribute("src", "./imagens/sun.png"));
        dark_objects.forEach(tag => {
            document.querySelectorAll(tag).forEach(el => el.style.color = "var(--white)");
        });
        light_objects.forEach(tag => {
            document.querySelectorAll(tag).forEach(el => {
                if (tag === "select") {
                    el.style.backgroundColor = "var(--dark_gray)";
                    el.style.color = "var(--white)";
                } else {
                    el.style.backgroundColor = "var(--dark_gray)";
                }
            });
        });
        mid_objects.forEach(tag => {
            document.querySelectorAll(tag).forEach(el => {
                if (tag === "footer") {
                    el.style.backgroundColor = "var(--kinda_black)";
                    el.style.color = "var(--white)";
                } else {
                    el.style.backgroundColor = "var(--kinda_black)";
                }
            });
        });
    }

    for (let dark_theme_toggle of dark_theme_button) {
        dark_theme_toggle.addEventListener('click', () => {
            dark_theme = !dark_theme;
            localStorage.setItem("dark_theme", dark_theme); // Salva o estado no localStorage

            if (dark_theme == true) {
                dark_theme_toggle.setAttribute("src", "./imagens/sun.png");
                dark_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => el.style.color = "var(--white)");
                });
                light_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => {
                        if (tag == "select") {
                            el.style.backgroundColor = "var(--dark_gray)";
                            el.style.color = "var(--white)";
                        } else {
                            el.style.backgroundColor = "var(--dark_gray)";
                        }
                    });
                });
                mid_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => {
                        if (tag == "footer") {
                            el.style.backgroundColor = "var(--kinda_black)";
                            el.style.color = "var(--white)";
                        } else {
                            el.style.backgroundColor = "var(--kinda_black)";
                        }
                    });
                });
            } else {
                dark_theme_toggle.setAttribute("src", "./imagens/moon.png");
                dark_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => el.style.color = "black");
                });
                mid_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => {
                        el.style.backgroundColor = "var(--light_gray)";
                        el.style.color = "black";
                    });
                });
                light_objects.forEach(tag => {
                    document.querySelectorAll(tag).forEach(el => {
                        el.style.backgroundColor = "var(--white)";
                        el.style.color = "black";
                    });
                });
            }
        });
    }
}
//apenas abre o formulário
function openForm(){
    const form_button = document.querySelectorAll(".form");

    for(let form of form_button){
        form.addEventListener('click', () => {
            window.open("./form.html", "_self");
        })
    }
}
/*percorre um objeto e altera nome, imagem e link, solicitando o container 
dos livros, o index inicial, e o objeto de onde ele vai retirar as informações*/
function changeBook(tema, inicial, obj){

    for(let i = 0; i < tema.length; i++){
        if(obj[i]){
            const bookCover = tema[i].querySelector(".book-cover");
            const bookTitle = tema[i].querySelector(".title");
            const bookLink  = tema[i].querySelector(".button-store a");
    
            bookCover.setAttribute("src", obj[(inicial + i) % (obj.length)].capa);
            bookTitle.innerHTML = obj[(inicial + i) % (obj.length)].nome;
            bookLink.setAttribute("href", obj[(inicial + i) % (obj.length)].link);
        }
    }
}
//evento-click de previous e next
function setClickEvents(prev, next, books, obj){
    prev.addEventListener('click', () => {
        if(indexInicial == 0){
            indexInicial = obj.length - 1;
        }else{
            indexInicial--;
        }
        changeBook(books, indexInicial, obj);
    });
    next.addEventListener('click', () => {
        if(indexInicial == obj.length - 1){
            indexInicial = 0;
        }else{
            indexInicial++;
        }
        changeBook(books, indexInicial, obj);
    });
}
//percorre um objeto em busca do livro correto, a partir de um nome fornecido e do objeto.
function findBook(obj, nome){
    for(let j = 0; j < obj.length; j++){
        if(obj[j].nome == nome){
            book = obj[j];
        }
    }
}
//salva dados do livro e carrega a página de infos
function loadBookPage(){
    const books = document.querySelectorAll('.book-cover');

    for(let book_cover of books){
        book_cover.addEventListener('click', () => {
            var book_title = book_cover.parentElement.querySelector('.title').innerHTML;

            //encontrar livro
            findBook(literatura, book_title);
            findBook(fiction, book_title);
            findBook(manga, book_title);

            sessionStorage.setItem('selectedBook', JSON.stringify(book));
            window.open('./book-page.html', "_self");
        });
    }
}
//aqui eu separei os códigos por páginas, pra evitar interferências e erros.
function acervo(){
    const lb_cel = document.querySelectorAll(".lb-phone-book");
    const fic_cel = document.querySelectorAll(".fic-phone-book");
    const mg_cel = document.querySelectorAll(".mg-phone-book");

    const lbPrev_cel = document.querySelector(".lb-phone-prev");
    const lbNext_cel = document.querySelector(".lb-phone-next");
    const ficPrev_cel = document.querySelector(".fic-phone-prev");
    const ficNext_cel = document.querySelector(".fic-phone-next");
    const mgPrev_cel = document.querySelector(".mg-phone-prev");
    const mgNext_cel = document.querySelector(".mg-phone-next");

    changeBook(lb_cel, 0, literatura);
    changeBook(fic_cel, 0, fiction);
    changeBook(mg_cel, 0, manga);


    setClickEvents(lbPrev_cel, lbNext_cel, lb_cel, literatura);
    setClickEvents(ficPrev_cel, ficNext_cel, fic_cel, fiction);
    setClickEvents(mgPrev_cel, mgNext_cel, mg_cel, manga);

    //imagens acervo fullscreen
    const lit_br = document.querySelectorAll(".litbr");
    const fic = document.querySelectorAll(".fic");
    const mg = document.querySelectorAll(".mg");

    const lbPrev = document.querySelector(".lb-prev");
    const lbNext = document.querySelector(".lb-next");
    const ficPrev = document.querySelector(".fic-prev");
    const ficNext = document.querySelector(".fic-next");
    const mgPrev = document.querySelector(".mg-prev");
    const mgNext = document.querySelector(".mg-next");


    changeBook(lit_br, indexInicial, literatura);
    changeBook(fic, indexInicial, fiction);
    changeBook(mg, indexInicial, manga);

    setClickEvents(lbPrev, lbNext, lit_br, literatura);
    setClickEvents(ficPrev, ficNext, fic, fiction);
    setClickEvents(mgPrev, mgNext, mg, manga);
    
    
}
function maisLidos(){
    const select = document.querySelector('#genre');
    const ml_book = document.querySelectorAll('.ml-book');
    var ml_obj = literatura;

    changeBook(ml_book, 0, ml_obj);
    select.addEventListener('change', () => {
        switch(select.value){
            case "0":
                ml_obj = literatura;
                break
            case "1":
                ml_obj = fiction;
                break;
            case "2":
                ml_obj = manga;
                break;
        }
        changeBook(ml_book, 0, ml_obj);
    })
}
function bookPage(){
    const capa = document.querySelector('#capa');
    const titulo = document.querySelector('#title-book-page');
    const buttonToStore = document.querySelector('.button-store');
    const autor = document.querySelector('#autor');
    const data = document.querySelector('#data');
    const genero = document.querySelector('#genero');
    const about_text = document.querySelector('#about-text');
    const coment1 = document.querySelector('.comment1');
    const coment2 = document.querySelector('.comment2');
    const star1 = document.querySelector('.star1');
    const star2 = document.querySelector('.star2');
    const user1 = document.querySelector('.user-name1');
    const user2 = document.querySelector('.user-name2');
    const icon1 = document.querySelector('.icon1');
    const icon2 = document.querySelector('.icon2');

    const book = JSON.parse(sessionStorage.getItem('selectedBook'));

    capa.setAttribute('src', book.capa)
    titulo.innerHTML = book.nome;
    buttonToStore.addEventListener('click', () => {
        window.open(book.link);
    });
    autor.innerHTML = book.autor;
    genero.innerHTML = book.categoria;
    data.innerHTML = book.data;
    about_text.innerHTML = book.sinopse;
    coment1.innerHTML = book.review1.comentario;
    coment2.innerHTML = book.review2.comentario;
    star1.innerHTML = '&star;'.repeat(book.review1.nota);
    star2.innerHTML = '&star;'.repeat(book.review2.nota);
    user1.innerHTML = book.review1.nome + ' em ' + book.review1.data ;
    user2.innerHTML = book.review2.nome + ' em ' + book.review2.data ;
    icon1.setAttribute('src', book.review1.imagem);
    icon2.setAttribute('src', book.review2.imagem);
}
//apenas inicia as outras funções. É descecessária, mas fica mais organizado.
function main(){

    darkTheme();
    openForm();
    loadBookPage();

    if(path.includes('acervo.html')){
        acervo();
    }else if(path.includes('mais-lidos.html')){
        maisLidos();
    }else if(path.includes('book-page.html')){
        bookPage();
    }

}
main();