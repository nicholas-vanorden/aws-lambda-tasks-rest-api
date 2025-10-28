import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

export const handler = async (event, context) => {
  const client = new DynamoDBClient({ region: "us-east-2" });
  const ddbDocClient = DynamoDBDocumentClient.from(client);

  const tableName = 'tasks';
  const newItem = JSON.parse(event.body);
  const params = {
      TableName: tableName,
      Item: {
          'id': context.awsRequestId,
          'title': newItem.title,
          'done': newItem.done,
          'appKey': newItem.appKey
      }
  };

  try {
    var result = await ddbDocClient.send(new PutCommand(params));
    console.log('Created new item: ', params.Item);
    return {
        statusCode: 200,
        body: JSON.stringify(params.Item)
    };
  } catch (error) {
      console.error("Error creating item: ", error);
      return {
          statusCode: 500,
          body: JSON.stringify(`Error: ${error.message}`)
      };
  }
};
