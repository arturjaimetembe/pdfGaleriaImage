 
// Article
export function createArticle(obj) {
    const article = document.createElement('article');
    if(Object.keys(obj).length > 0){
        article.setAttribute('class', obj.class);
        article.setAttribute('id', obj.id);
    }
    
    return article;
}

// IMG
export function createIMG(obj) {
    const img = document.createElement('img');
    img.setAttribute('src', obj.src);
    img.setAttribute('alt', obj.alt);
    return img;
}

// DIV
export function createDIV(obj) {
    const div = document.createElement('div');
    div.setAttribute('class', obj.class);
    div.setAttribute('id', obj.id);
    return div;
}

// BUTTON
export function createBUTTON(obj) {
    const button = document.createElement('button');
    button.setAttribute('class', obj.class);
    button.setAttribute('id', obj.id);
    button.innerText = obj.value;
    return button;
}