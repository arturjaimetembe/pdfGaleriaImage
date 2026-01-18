
async function convertImageToBase64(imageUrl) {
  const response = await fetch(imageUrl);
  const arrayBuffer = await response.arrayBuffer();

  // Converte o ArrayBuffer em uma string de caracteres
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  
  // Codifica a string de caracteres para Base64
  const base64String = btoa(binary);
  
  return base64String;
  // Use a string para exibir a imagem, por exemplo:
  // document.getElementById('preview').src = `data:image/png;base64,${base64String}`;
}

export function obterExtensao(caminho) {
  const partes = caminho.split('/'); // Divide o caminho por '/'
  const nomeArquivo = partes.pop(); // Pega o último elemento (nome do arquivo)
  const ultimaParte = nomeArquivo.split('.'); // Divide o nome do arquivo por '.'
  
  if (ultimaParte.length > 1) {
    return ultimaParte.pop(); // Retorna a última parte (extensão)
  }
  return ''; // Retorna vazio se não houver extensão
}

export function obterTipoMime(extensao) {
  const tiposMime = {
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'bmp': 'image/bmp',
    'webp': 'image/webp',
    'tiff': 'image/tiff',
    'heif': 'image/heif',
    'svg': 'image/svg+xml',
    'eps': 'application/postscript',
    'pdf': 'application/pdf',
    'avif': 'image/avif',
    // Adicione mais extensões e seus tipos MIME conforme necessário
  };
  // return tiposMime[extensao.toLowerCase()] || 'application/octet-stream';
  return tiposMime[extensao.toLowerCase()] ? true : false;
}

// Function to load an image and return a Promise
export async function loadImage(src, ext) {
  const srcUrl = await convertImageToBase64(src);

    return new Promise(async(resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        // img.src = src;
        img.src = `data:image/${ext};base64,${srcUrl}`; // Your image data URL
    });
}

// Verify if URL is valid
export function imagemExiste(url) {
  return new Promise((resolve, reject) => {
    const http = new XMLHttpRequest();
    http.open('HEAD', url, false); // Usar método HEAD para não baixar a imagem
    http.send();
    if (http.status != 404) {
      resolve(true); // A imagem existe
    } else {
      resolve(false); // A imagem não existe
    }
  });
}
// Verify if URL is valid
export function imagemExisteFiles(url) {
  var img = new Image();
  img.src = file;
  
  return img;
}