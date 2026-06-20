import {
  GraphQLBoolean,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from 'graphql'
import tasksGraphQLResolves from './resolve.js'
import { tasksType, taskType } from './type.js'
import { resolve } from 'node:dns'
import { addTaskArgs, deleteTaskArgs, getAllTasksArgs, updateTaskArgs } from './args.js'

const tasksFields = {
  test: {
    type: GraphQLBoolean,
    resolve: tasksGraphQLResolves.testResolve,
  },

  getAllTasks: {
    type: tasksType,
    args: getAllTasksArgs,

    resolve: tasksGraphQLResolves.getAllTasks,
  },

  createTask: {
    type: taskType,
    args: addTaskArgs,
    resolve: tasksGraphQLResolves.createTasks,
  },

  updateTask: {
    type: GraphQLString,
    args: updateTaskArgs,
    resolve: tasksGraphQLResolves.updateTask,
  },

  deleteTask: {
    type: GraphQLString,
    args: deleteTaskArgs,
    resolve: tasksGraphQLResolves.deleteTask,
  },
}

export default tasksFields
