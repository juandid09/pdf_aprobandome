module.exports = {
    pdf: {
        handler: 'dist/pdf/pdf-router.pfdRouter',
        name: 'octagono-prod-pdf',
        timeout: 300,
        events: [
            {
                http: {
                    path: 'pdf/{subroute+}',
                    method: 'any',
                    cors: {
                        origin: '*',
                        headers: [
                            'Content-Type',
                            'Access-Control-Allow-Origin',
                            'X-Amz-Date',
                            'Authorization',
                            'X-Api-Key',
                            'X-Amz-Security-Token',
                            'X-Amz-User-Agent',
                            'x-firebase-appcheck',
                        ],
                    },
                },
            },
        ],
    }
};
