import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, DeleteCommand } from "@aws-sdk/lib-dynamodb";

export const handler = async (event, context) => {
    const client = new DynamoDBClient({ region: "us-east-2" });
    const ddbDocClient = DynamoDBDocumentClient.from(client);

    const tableName = 'tasks';
    const params = {
        TableName: tableName,
        Key: {
            'id': event.pathParameters.id
        }
    };

    try {
        var result = await ddbDocClient.send(new DeleteCommand(params));
        console.log('Deleted item with id: ', event.pathParameters.id);
        return {
            statusCode: 204
        };
    } catch (error) {
        console.error("Error deleting item: ", error);
        return {
            statusCode: 500,
            body: JSON.stringify(`Error: ${error.message}`)
        };
    }
}