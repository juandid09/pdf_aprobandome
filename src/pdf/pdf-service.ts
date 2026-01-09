import {successResult} from "../tools/types";
import * as fs from 'fs/promises';
import * as path from 'path';
import axios from 'axios';
import mustache from 'mustache';
import { v4 as uuidv4 } from 'uuid';

export const echo = (request: any, context: any) => {
    return successResult(200, {
        message: 'PDF Health',
        request,
    });
}

export const generatePdf = async (request: any, context: any) => {
    const key = '5f4652fe-560b-4247-9eac-8f5ad53ac764';

    const leerArchivo = async () => {
        try {
            const filePath = path.join(__dirname, '../static-files' , 'index.html');
            return await fs.readFile(filePath, 'utf8');
        } catch (err) {
            console.error('Error al leer el archivo:', err);
            throw err;
        }
    };

    try {
        console.log('Initial Event....');
        const body = request.body;

        const name          = body.name;
        const tittle_test   = body.result.tittle_result;
        const content_test  = body.result.content_result;
        const promp         = body.result.average;
        const html          = await leerArchivo();
        
        const htmlData = mustache.render(html, {
            name,
            tittle_test,
            content_test,
            promp
        });
        const data = {
            html: htmlData,
            // inlinePdf: true, 
            fileName: `${name}.pdf`,
            options: {
                "marginTop": ".5in",
                "marginBottom": ".5in",
                "marginLeft": ".5in",
                "marginRight": ".5in",
                width: '21.59cm',
                height: '27.94cm',
                delay: 1500,
                scale: 0.7
            }
        };
        const response = await axios.post('https://v2.api2pdf.com/chrome/html', data, {
            headers: {
                Authorization: `${key}`,
            },
        });
        return successResult(200, {
            message: 'PDF generado exitosamente',
            pdfUrl: response.data.pdf
        });
    } catch (error: any) {
        return successResult(500, {
                message: 'Error al generar el PDF',
                error: error?.message
            });
    }

}
