import {
  GraphQLEnumType,
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql'
import {
  priorityEnum,
  statusEnum,
} from '../../../common/enum/tasks.schema.enum.js'

const priorityType = new GraphQLEnumType({
  name: 'priorityType',
  values: {
    top: { value: priorityEnum.top },
    normal: { value: priorityEnum.normal },
    neverMind: { value: priorityEnum.neverMind },
  },
})

const statusType = new GraphQLEnumType({
  name: 'statusType',
  values: {
    done: { value: statusEnum.done },
    onGoing: { value: statusEnum.onGoing },
    pending: { value: statusEnum.pending },
  },
})

const taskType = new GraphQLObjectType({
  name: 'taskType',
  fields: () => ({
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    status: { type: statusType },
    priority: { type: priorityType },
  }),
})

const tasksType = new GraphQLList(taskType)

export { tasksType, taskType, priorityType , statusType }
