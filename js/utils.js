// Verificar URL TRUE?FALSE
export function verifyUrl(url) {
    try {
        new URL(url);
        return true; // URL is valid
    } catch (error) {
        return false; // URL is invalid
    }
}

// Parent Node
export function arrayParentNode(parent) {
    let src = []
    if(parent.childElementCount > 0){
        for (let i = 0; i < parent.childElementCount; i++) {
            const child = parent.children[i].children[0];
            src.push(child.getAttribute(`src`));// Add parent node to array
        }
    }

    return src;
}

// Verify if this url exist
export function verifyUrlExists(url, src) {
    let nExist = true;

    if(src.length > 0){
        for (let i = 0; i < src.length; i++) {
            if(src[i] === url){
                nExist = false;
            }
        }
    }
    
    return nExist;
}

// Downloads
export async function downloadFileWithFetch(url, filename) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Erro ao buscar o arquivo');
  }
  const blob = await response.blob();
  const fileUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = fileUrl;
  a.download = filename || 'download';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(fileUrl); // Libera a memória do objeto URL
}

// Obter Extensao do Ficheiro
export function obterFileNameExtensao(caminho) {
  const partes = caminho.split('/'); // Divide o caminho por '/'
  const nomeArquivo = partes.pop(); // Pega o último elemento (nome do arquivo)
  //const ultimaParte = nomeArquivo.split('.'); // Divide o nome do arquivo por '.'
  return nomeArquivo;
  /*
  if (ultimaParte.length > 1) {
    return ultimaParte.pop(); // Retorna a última parte (extensão)
  }
  return ''; // Retorna vazio se não houver extensão
  */
}


// Messagens
export function messageUrlError() {
    alert(`Porfavor introduza o url valido!`)
}

// Nome unico
export function nomeUnico() {
    return Math.random().toString(36).substring(2, 15);
}