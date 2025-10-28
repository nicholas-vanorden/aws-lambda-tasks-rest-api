import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

export const handler = async (event) => {
    const client = new DynamoDBClient({ region: "us-east-2" });
    const ddbDocClient = DynamoDBDocumentClient.from(client);

    const tableName = 'tasks';
    const updatedItem = JSON.parse(event.body);
    const params = {
        TableName: tableName,
        Key: {
            'id': event.pathParameters.id
        },
        UpdateExpression: "set #title = :title, #done = :done",
        ExpressionAttributeNames: {
            "#title": "title",
            "#done": "done"
        },
        ExpressionAttributeValues: {
            ":title": updatedItem.title,
            ":done": updatedItem.done
        },
        ReturnValues: "ALL_NEW"
    };

    try {
        const result = await ddbDocClient.send(new UpdateCommand(params));
        console.log('Updated item: ', result.Attributes);
        return {
            statusCode: 200,
            body: JSON.stringify(result.Attributes)
        };
    } catch (error) {
        console.error("Error updating item: ", error);
        return {
            stausCode: 500,
            body: JSON.stringify(`Error: ${error.message}`)
        };
    }
};