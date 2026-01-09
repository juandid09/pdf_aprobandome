import * as router from 'aws-lambda-router';
import {echo, generatePdf} from "./pdf-service";

export const pfdRouter = router.handler({
        proxyIntegration: {
            routes: [
                {
                    path: '/pdf/health',
                    method: "GET",
                    action: (request, context) => echo(request, context)
                },
                {
                    path: '/pdf/generate',
                    method: 'POST',
                    action: (request, context) => generatePdf(request, context)
                }
            ],
        },
    });
