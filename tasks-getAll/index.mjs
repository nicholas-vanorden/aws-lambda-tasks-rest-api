import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

export const handler = async (event, context) => {
    const client = new DynamoDBClient({ region: "us-east-2" });
    const ddbDocClient = DynamoDBDocumentClient.from(client);
    const appKey = event.queryStringParameters?.appKey;
    const tableName = 'tasks';
    const params = {
        TableName: tableName
    };

    if (appKey) {
        if (appKey !== '*') {
            params.FilterExpression = "appKey = :appKey";
            params.ExpressionAttributeValues = {
                ":appKey": appKey
            };
        }
    } else {
        params.FilterExpression =
            'attribute_not_exists(#appKey) OR attribute_type(#appKey, :nullType) OR #appKey = :emptyString',
        params.ExpressionAttributeNames = {
            '#appKey': 'appKey'
        };
        params.ExpressionAttributeValues = {
            ':nullType': 'NULL',
            ':emptyString': ''
        };
    }

    try {
        const data = await ddbDocClient.send(new ScanCommand(params));
        const items = data.Items || [];
        console.log(`Retrieved ${items.length} items from table ${tableName}`);
        
        return {
            statusCode: 200,
            body: JSON.stringify(items)
        };
    } catch (error) {
        console.error("Error retrieving items: ", error);
        return {
            statusCode: 500,
            body: JSON.stringify(`Error: ${error.message}`)
        };
    }
};