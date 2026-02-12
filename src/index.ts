import { buildSchema } from 'drizzle-graphql';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
//import { drizzle } from 'drizzle-orm/...';
//import client from './db';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

import * as dbSchema from './db/schema.ts';
//import { MyLogger } from './MyLogger.ts';

const db = drizzle(process.env.DB_FILE_NAME!, { schema: dbSchema, logger: true });

//const db = drizzle({ client, schema: dbSchema });

const { schema } = buildSchema(db);

// const myPlugin = {
//   // Fires whenever a GraphQL request is received from a client.
//   async requestDidStart(requestContext) {
//     console.log('Request started! Query:\n' + requestContext.request.query);
//     return {
//       // Fires whenever Apollo Server will parse a GraphQL
//       // request to create its associated document AST.
//       async parsingDidStart(requestContext) {
//         console.log('Parsing started!');
//       },
//       // Fires whenever Apollo Server will validate a
//       // request's document AST against your GraphQL schema.
//       async validationDidStart(requestContext) {
//         console.log('Validation started!');
//       },
//     };
//   },
// };


const server = new ApolloServer({ 
    schema,
    //plugins: [myPlugin],
 });
const { url } = await startStandaloneServer(server);

console.log(`🚀 Server ready at ${url}`);
