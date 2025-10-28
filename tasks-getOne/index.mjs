import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

export const handler = async (event) => {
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
        const data = await ddbDocClient.send(new GetCommand(params));

        if (data.Item) {
            console.log(`Retrieved item ${data.Item.id} from table ${tableName}.`);
            return {
                statusCode: 200,
                body: JSON.stringify(data.Item)
            };
        } else {
            console.log(`Item with id ${event.pathParameters.id} not found in table ${tableName}.`);
            return {
                statusCode: 404,
                body: JSON.stringify({ message: "Item not found" })
            };
        }
    } catch (error) {
        console.error("Error retrieving item: ", error);
        return {
            statusCode: 500,
            body: JSON.stringify(`Error: ${error.message}`)
        };
    }
};