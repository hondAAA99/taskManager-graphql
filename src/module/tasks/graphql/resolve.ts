import type { HydratedDocument } from 'mongoose'
import tasksModel, { type ITask } from '../../../DataBase/tasks.schema.js'
import type { updateTaskArgs } from './args.js'

class tasksGraphQLResolves {
  testResolve = () => {
    return true
  }

  createTasks = async (parent: unknown, args: any) => {
    return await tasksModel.create(args)
  }

  getAllTasks = async (parent: unknown, args: any) => {
    return await tasksModel.find(args)
  }

  updateTask = async (parent: unknown, args: any) => {
    const task = await tasksModel.findOneAndUpdate(
      { _id: args.id! },
      {
        title: args?.title ?? undefined,
        priority: args?.priority ?? undefined,
        status: args?.status ?? undefined,
      },
      { returnDocument: 'after' },
    )
    return `task updated`
  }

  deleteTask = async (parent: unknown, args: any) => {
    const task = await tasksModel.findByIdAndDelete(args.id)
    return task ? `task has been deleted` : `task not found`
  }
}

export default new tasksGraphQLResolves()
