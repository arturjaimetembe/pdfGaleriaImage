import { convertImageToBase64, obterExtensao, obterTipoMime } from "./image.utils.js";
import { nomeUnico } from "./utils.js";

export async function generatePDF() {
    const imgData = 'https://images.unsplash.com/photo-1761850648640-2ee5870ee883?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    const imgData2 = 'https://images.pexels.com/photos/27765641/pexels-photo-27765641.jpeg';
    
    const doc = new jsPDF({
        orientation: 'portrait', // 'portrait' or 'landscape'
        unit: 'mm', // 'pt', 'mm', 'cm', 'in'
        format: 'a4' // '[4,2]', 'a3', 'a4', 'a5', 'letter', 'legal', 'tabloid'
    });       
    doc.setProperties({
        title: 'Título',
        subject: 'Exemplo de metadados',
        author: 'Artur Jaime Tembe',
        keywords: 'jsPDF, javascript, web 2.0, ajax',
        creator: 'Artur Jaime Tembe'
    });

    const extTest = obterExtensao(imgData).toLowerCase();
    const ext = obterTipoMime(extTest) ? extTest : 'jpeg';

    const img = new Image();
    img.src = `data:image/${ext};base64,${await convertImageToBase64(imgData)}`; // Your image data URL

    img.onload = function() {
        const originalWidth = img.width;
        const originalHeight = img.height;

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // Calculate ratios to fit within page width, maintaining aspect ratio
        const widthRatio = pageWidth / originalWidth;
        const heightRatio = pageHeight / originalHeight;
        const ratio = Math.min(widthRatio, heightRatio);

        const newWidth = originalWidth * ratio;
        const newHeight = originalHeight * ratio;

        // Center the image on the page
        const xPosition = (pageWidth - newWidth) / 2;
        const yPosition = (pageHeight - newHeight) / 2;

        doc.addImage(img, `${ext.toUpperCase()}`, xPosition, yPosition, newWidth, newHeight);
        doc.save(`${nomeUnico()}.pdf`);
    };

    // doc.setFontSize(40);
    // doc.text(35, 25,"Hello, this is a PDF generated with jsPDF!");
    //doc.addImage(imgData, 'JPEG', 15, 40, 480, 180);
    // doc.addImage(imgData, 'png', 0, 0);

    //doc.save(`${nomeUnico()}.pdf`);
    
}