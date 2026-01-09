"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePdf = exports.echo = void 0;
const types_1 = require("../tools/types");
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
const axios_1 = __importDefault(require("axios"));
const mustache_1 = __importDefault(require("mustache"));
const echo = (request, context) => {
    return (0, types_1.successResult)(200, {
        message: 'PDF Health',
        request,
    });
};
exports.echo = echo;
const generatePdf = async (request, context) => {
    const key = '5f4652fe-560b-4247-9eac-8f5ad53ac764';
    const leerArchivo = async () => {
        try {
            const filePath = path.join(__dirname, '../static-files', 'index.html');
            return await fs.readFile(filePath, 'utf8');
        }
        catch (err) {
            console.error('Error al leer el archivo:', err);
            throw err;
        }
    };
    try {
        console.log('Initial Event....');
        const body = request.body;
        const name = body.name;
        const tittle_test = body.result.tittle_result;
        const content_test = body.result.content_result;
        const promp = body.result.average;
        const html = await leerArchivo();
        const htmlData = mustache_1.default.render(html, {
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
        const response = await axios_1.default.post('https://v2.api2pdf.com/chrome/html', data, {
            headers: {
                Authorization: `${key}`,
            },
        });
        return (0, types_1.successResult)(200, {
            message: 'PDF generado exitosamente',
            pdfUrl: response.data.pdf
        });
    }
    catch (error) {
        return (0, types_1.successResult)(500, {
            message: 'Error al generar el PDF',
            error: error?.message
        });
    }
};
exports.generatePdf = generatePdf;
