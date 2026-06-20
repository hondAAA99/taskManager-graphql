import { GraphQLObjectType } from 'graphql'
import tasksFields from '../tasks/graphql/fields.js'

const mutation = new GraphQLObjectType({
  name: 'mutation',
  fields: () => ({
    createTask: tasksFields.createTask,
    updateTast: tasksFields.updateTask,
    deleteTasks: tasksFields.deleteTask,
  }),
})

export default mutation
