import { GraphQLBoolean, GraphQLObjectType, GraphQLSchema } from 'graphql'
import tasksFields from '../tasks/graphql/fields.js'

const query = new GraphQLObjectType({
  name: 'query',
  fields: {
    getAllTasks: tasksFields.getAllTasks,
  },
})

export default query
