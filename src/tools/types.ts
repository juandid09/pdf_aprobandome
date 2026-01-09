export const successResult = (statusCode: number, body: object) => ({
            statusCode, // Indica que la solicitud fue exitosa
            headers: {
                "Content-Type": "application/json", // Asegura que el contenido es JSON
                'Access-Control-Allow-Origin': '*', // o coloca el dominio específico en lugar de '*'
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Amz-Date, X-Api-Key, X-Amz-Security-Token, X-Amz-User-Agent, x-firebase-appcheck',
                'Access-Control-Allow-Methods': 'OPTIONS, GET, POST, PUT, DELETE',
            },
            body: JSON.stringify(body)
        });