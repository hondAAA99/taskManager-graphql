import mongoose, { model, Schema } from 'mongoose'
import { priorityEnum, statusEnum } from '../common/enum/tasks.schema.enum.js'

export interface ITask {
  id: Schema.Types.ObjectId
  title: string
  status: string
  priority: string
}

const tasksSchema = new Schema({
  title: { type: String },
  status: { type: String, enum: statusEnum, default: statusEnum.pending },
  priority: { type: String, enum: priorityEnum, default: priorityEnum.normal },
})

const tasksModel = mongoose.models.tasks || model('tasks', tasksSchema)
export default tasksModel
