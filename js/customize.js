
import { verifyUrl, messageUrlError, 
    arrayParentNode, verifyUrlExists, 
    downloadFileWithFetch, obterFileNameExtensao } from './utils.js';
import { 
    createArticle, createIMG, createDIV,createBUTTON } from './createElement.js';

import { generatePDF } from './createPDF.js';
import { imagemExiste, imagemExisteFiles } from './image.utils.js';

// Exports
export async function customizeJs(){
    await fetch('pages/customize.html')
      .then(response => response.text()) // Obtém a resposta como texto
      .then(html => {
          document.getElementById('tab2').innerHTML = html; // Define o innerHTML do elemento de destino
         
        // variable
            const imgsCustomize = document.getElementById('imgsCustomize');
            const btnSweepCustomize= document.getElementById('btnSweepCustomize');

          // Load Btn Unique
          document.getElementById('load_btn_customize').addEventListener('click', async()=>{
                // const urlCustomize = document.getElementById('urlCustomize').value;
                const txtCustomize = document.getElementById('urlCustomize').value;
                const txtMin = document.getElementById('urlMinCustom').value;
                const txtMax = document.getElementById('urlMaxCustom').value;
                const arrayUrl = txtCustomize.split('??');
                const errorMsmCustom = document.getElementById('errorMsmCustom');
                
                if(arrayUrl.length > 0){

                    if(errorMsmCustom.classList.contains('hidden')){
                        errorMsmCustom.classList.remove('hidden');
                    }
                    errorMsmCustom.innerHTML = `
                    <h3>Total de Imagens a ser exibidos: ${Number(txtMax)}</h3><hr>`;

                    for (let index = Number(txtMin); index < Number(txtMax)+1; index++) {
                        let urlCustomize = `${arrayUrl[0]}${index}${arrayUrl[1]}`;

                        if(urlCustomize){
                            if(verifyUrl(urlCustomize)){
                                var imagems = new Image();
                                imagems.src = urlCustomize;

                                imagems.onload = ()=>{
                                    
                                    if(verifyUrlExists(urlCustomize,arrayParentNode(imgsCustomize))){
                                            //imgsUnique
                                            const article = createArticle({});
                                            const img = createIMG({ src: `${urlCustomize}`, alt:`skd${(imgsCustomize.childElementCount+1)}` });
                                            const div = createDIV({ class: 'topright', id: '' });
                                            const button = createBUTTON({ class: 'close_btn btn', id: '', value: 'X' });
                                            
                                            div.appendChild(button);
                                            // Remove Imgs
                                            button.addEventListener('click', (e)=>{
                                                const articleToRemove = e.target.parentNode.parentNode;
                                                imgsCustomize.removeChild(articleToRemove);
                                                
                                                if(imgsCustomize.childElementCount === 0){
                                                    // Remove Class Active
                                                    imgsCustomize.parentElement.classList.remove('active');
                                                }
                                            });

                                            article.appendChild(img);
                                            article.appendChild(div);

                                            imgsCustomize.appendChild(article);

                                            // Add Class Active
                                            imgsCustomize.parentElement.classList.add('active');
                                        }
                                    
                                }
                                imagems.onerror = ()=>{
                                    errorMsmCustom.innerHTML += `<label>A imagem ${index} NAO existe</label>`;
                                }

                            }
                            else{
                                messageUrlError();
                            }
                        }
                        else{
                            messageUrlError();
                        }

                    }
                }
                else{
                    alert(`Por favor customize a url para uma boa busca!`)
                }
                
            });

            // Input Url Unique
            document.getElementById('urlCustomize').addEventListener('input', (e)=>{
                if (e.target.value !== '') {
                    btnPasteCustomize.setAttribute('class','hidden');
                    btnSweepCustomize.setAttribute('class','');
                } else {
                    btnPasteCustomize.setAttribute('class','');
                    btnSweepCustomize.setAttribute('class','hidden');
                }
            });

            // Paste Button
            const btnPasteCustomize = document.getElementById('btnPasteCustomize');
            btnPasteCustomize.addEventListener('click', async (e)=>{
                e.preventDefault();
                try {
                    const response = await navigator.clipboard.readText();
                    document.getElementById('urlCustomize').value = `${response}`;

                    
                    btnPasteCustomize.setAttribute('class','hidden');
                    btnSweepCustomize.setAttribute('class','');
                } catch (err) {
                    console.error('Falha ao ler da área de transferência: ', err);
                }
                
            });

            btnSweepCustomize.addEventListener('click', (e)=>{
                document.getElementById('urlCustomize').value = "";
                    btnPasteCustomize.setAttribute('class','');
                    btnSweepCustomize.setAttribute('class','hidden');
            });

            // Remove All
            document.getElementById('remv_btn_customize').addEventListener('click', ()=>{
                // Loop para remover todos os filhos
                while (imgsCustomize.firstChild) {
                    imgsCustomize.removeChild(imgsCustomize.firstChild);
                }

                if(imgsCustomize.childElementCount === 0){
                    // Remove Class Active
                    imgsCustomize.parentElement.classList.remove('active');
                }
            });
            // Downloads
            document.getElementById('dowl_btn_customize').addEventListener('click', ()=>{
                for (let i = 0; i < arrayParentNode(imgsCustomize).length; i++) {
                    const element = arrayParentNode(imgsCustomize)[i];
                    // console.log();
                    downloadFileWithFetch(element, obterFileNameExtensao(element));
                }
            });
            // PDF
            document.getElementById('pdf_btn_customize').addEventListener('click', async()=>{
                await generatePDF(arrayParentNode(imgsCustomize));
            });
      });
}

