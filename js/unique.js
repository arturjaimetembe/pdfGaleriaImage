
import { verifyUrl, messageUrlError, 
    arrayParentNode, verifyUrlExists, 
    downloadFileWithFetch, obterFileNameExtensao } from './utils.js';
import { 
    createArticle, createIMG, createDIV,createBUTTON } from './createElement.js';

import { generatePDF } from './createPDF.js';
import { imagemExiste } from './image.utils.js';

// Exports
export async function uniqueJs(){
    await fetch('pages/unique.html')
      .then(response => response.text()) // Obtém a resposta como texto
      .then(html => {
          document.getElementById('tab1').innerHTML = html; // Define o innerHTML do elemento de destino
         
        // variable
            const imgsUnique = document.getElementById('imgsUnique');
            const btnSweep= document.getElementById('btnSweep');

          // Load Btn Unique
          document.getElementById('load_btn_unique').addEventListener('click', async()=>{
                const urlUnique = document.getElementById('urlUnique').value;
                
                if(urlUnique){
                    if(verifyUrl(urlUnique)){
                        
                        await imagemExiste(`${urlUnique}`).then((existe) => {
                            if (existe) {
                                if(verifyUrlExists(urlUnique,arrayParentNode(imgsUnique))){
                                    //imgsUnique
                                    const article = createArticle({});
                                    const img = createIMG({ src: `${urlUnique}`, alt:`skd${(imgsUnique.childElementCount+1)}` });
                                    const div = createDIV({ class: 'topright', id: '' });
                                    const button = createBUTTON({ class: 'close_btn btn', id: '', value: 'X' });
                                    
                                    div.appendChild(button);
                                    // Remove Imgs
                                    button.addEventListener('click', (e)=>{
                                        const articleToRemove = e.target.parentNode.parentNode;
                                        imgsUnique.removeChild(articleToRemove);
                                        
                                        if(imgsUnique.childElementCount === 0){
                                            // Remove Class Active
                                            imgsUnique.parentElement.classList.remove('active');
                                        }
                                    });

                                    article.appendChild(img);
                                    article.appendChild(div);

                                    imgsUnique.appendChild(article);

                                    // Add Class Active
                                    imgsUnique.parentElement.classList.add('active');
                                }
                            }
                            else{
                                alert(`Url da imagem não existe!! Porfavor verifique e tente novamente.`);
                            }
                        });
                        /*
                        
                        */
                    }
                    else{
                        messageUrlError();
                    }
                }
                else{
                    messageUrlError();
                }
            });

            // Input Url Unique
            document.getElementById('urlUnique').addEventListener('input', (e)=>{
                if (e.target.value !== '') {
                    btnPaste.setAttribute('class','hidden');
                    btnSweep.setAttribute('class','');
                } else {
                    btnPaste.setAttribute('class','');
                    btnSweep.setAttribute('class','hidden');
                }
            });

            // Paste Button
            const btnPaste = document.getElementById('btnPaste');
            btnPaste.addEventListener('click', async (e)=>{
                e.preventDefault();
                try {
                    const response = await navigator.clipboard.readText();
                    document.getElementById('urlUnique').value = `${response}`;

                    
                    btnPaste.setAttribute('class','hidden');
                    btnSweep.setAttribute('class','');
                } catch (err) {
                    console.error('Falha ao ler da área de transferência: ', err);
                }
                
            });

            btnSweep.addEventListener('click', (e)=>{
                document.getElementById('urlUnique').value = "";
                    btnPaste.setAttribute('class','');
                    btnSweep.setAttribute('class','hidden');
            });

            // Remove All
            document.getElementById('remv_btn_unique').addEventListener('click', ()=>{
                // Loop para remover todos os filhos
                while (imgsUnique.firstChild) {
                    imgsUnique.removeChild(imgsUnique.firstChild);
                }

                if(imgsUnique.childElementCount === 0){
                    // Remove Class Active
                    imgsUnique.parentElement.classList.remove('active');
                }
            });
            // Downloads
            document.getElementById('dowl_btn_unique').addEventListener('click', ()=>{
                for (let i = 0; i < arrayParentNode(imgsUnique).length; i++) {
                    const element = arrayParentNode(imgsUnique)[i];
                    // console.log();
                    downloadFileWithFetch(element, obterFileNameExtensao(element));
                }
            });
            // PDF
            document.getElementById('pdf_btn_unique').addEventListener('click', async()=>{
                await generatePDF(arrayParentNode(imgsUnique));
            });
      });
}

