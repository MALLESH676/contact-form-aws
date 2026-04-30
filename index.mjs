import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ddbClient = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(ddbClient);
const sesClient = new SESClient({});

export const handler = async (event) => {
    const body = JSON.parse(event.body);

    await docClient.send(new PutCommand({
        TableName: "ContactMessages",
        Item: {
            id: Date.now().toString(),
            name: body.name,
            email: body.email,
            message: body.message
        }
    }));

    await sesClient.send(new SendEmailCommand({
        Source: "2300039158cse3@gmail.com",
        Destination: {
            ToAddresses: ["2300039158cse3@gmail.com"]
        },
        Message: {
            Subject: { Data: "New Contact Form Message" },
            Body: {
                Text: { Data: JSON.stringify(body) }
            }
        }
    }));

    return {
        statusCode: 200,
        body: JSON.stringify({ message: "Saved successfully" })
    };
};