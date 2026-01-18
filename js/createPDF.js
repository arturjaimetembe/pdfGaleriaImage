import { obterExtensao, obterTipoMime, loadImage } from "./image.utils.js";
import { nomeUnico } from "./utils.js";

export async function generatePDF(imageSources) {
    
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

    // Get the standard page dimensions in the current unit (mm)
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10; // Optional margin for better presentation
    
    for (const [index, src] of imageSources.entries()) {
        try {
            console.log(`Src: `, src);
            const extTest = obterExtensao(src).toLowerCase();
            const ext = obterTipoMime(extTest) ? extTest : 'jpeg';
            
            const img = await loadImage(src, ext);

            // Calculate the image's aspect ratio
            const imgAspectRatio = img.width / img.height;

            // Determine the available space on the PDF page (with margins)
            const availableWidth = pageWidth - (margin * 2);
            const availableHeight = pageHeight - (margin * 2);

            let newWidth = availableWidth;
            let newHeight = availableWidth / imgAspectRatio;

            // If the calculated height exceeds the available page height,
            // adjust the dimensions to fit the height instead
            if (newHeight > availableHeight) {
                newHeight = availableHeight;
                newWidth = availableHeight * imgAspectRatio;
            }
            
            // Calculate centering coordinates (optional)
            const x = margin + (availableWidth - newWidth) / 2;
            const y = margin + (availableHeight - newHeight) / 2;


            // Add a new page for each subsequent image
            if (index > 0) {
                doc.addPage();
            }

            // Add the image to the PDF
            doc.addImage(img, `${ext.toUpperCase()}`, x, y, newWidth, newHeight); 

        } catch (error) {
            console.error(`Failed to load image ${src}:`, error);
        }
    }

    // Save the final PDF
    doc.save(`${nomeUnico()}.pdf`);
    
}