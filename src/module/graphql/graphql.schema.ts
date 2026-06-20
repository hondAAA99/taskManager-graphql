import { GraphQLBoolean, GraphQLObjectType, GraphQLSchema } from 'graphql'
import query from './graphql.query.js'
import mutation from './graphql.mutatuion.js'

const schema = new GraphQLSchema({
  query,
  mutation,
})

export default schema
