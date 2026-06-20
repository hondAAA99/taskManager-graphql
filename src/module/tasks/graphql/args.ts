import { GraphQLID, GraphQLString } from 'graphql'
import { priorityType, statusType } from './type.js'

export const addTaskArgs = {
  title: { type: GraphQLString },
  priority: { type: priorityType },
}
export const getAllTasksArgs = {
  priority: { type: priorityType },
  status: { type: statusType },
}
export const deleteTaskArgs = {
  id: { type: GraphQLID },
}

export const updateTaskArgs = {
  id: { type: GraphQLID },
  title: { type: GraphQLString },
  priority: { type: priorityType },
  status: { type: statusType },
}
