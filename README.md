# Tasks GraphQL API

A modern GraphQL-based tasks management API built with Express.js, TypeScript, and MongoDB.

## Overview

This project implements a GraphQL API for managing tasks with support for creating, reading, updating, and deleting tasks. Each task has properties like title, status, and priority level.

## Features

- **GraphQL API** - Query and mutate tasks using GraphQL
- **Express.js Server** - Lightweight HTTP server
- **TypeScript** - Full type safety and better developer experience
- **MongoDB Integration** - Persistent data storage with Mongoose ODM
- **Task Management** - CRUD operations for tasks
- **Task Priorities** - Support for top, normal, and neverMind priority levels
- **Task Status** - Track tasks as pending, on-going, or done

## Project Structure

```
src/
├── app.ts                              # Application entry point
├── app.controller.ts                   # Server bootstrap and middleware setup
├── common/
│   └── enum/
│       └── tasks.schema.enum.ts       # Enum definitions for tasks
├── module/
│   ├── graphql/
│   │   ├── graphql.schema.ts          # Main GraphQL schema
│   │   └── graphql.mutation.ts        # GraphQL mutations
│   └── tasks/
│       ├── graphql/
│       │   ├── type.ts                # GraphQL types (taskType, statusType, etc.)
│       │   ├── fields.ts              # GraphQL field definitions
│       │   ├── args.ts                # Query/mutation argument definitions
│       │   └── resolve.ts             # Resolver functions
│       └── tasks.schema.ts            # MongoDB schema
└── DataBase/
    └── tasks.schema.ts                # Mongoose task model
```

## Installation

```bash
npm install
```

## Dependencies

- **express** - Web framework
- **graphql** - GraphQL implementation
- **graphql-http** - GraphQL HTTP middleware for Express
- **mongoose** - MongoDB ODM
- **typescript** - Type system
- **tsx** - TypeScript executor

## Running the Server

Start the development server:

```bash
npm run start:dev
```

The server will listen on `http://localhost:3000`

## API Usage

### GraphQL Endpoint

**POST** `http://localhost:3000/graphql`

### Example Queries

#### Get All Tasks

```graphql
query {
  getAllTasks {
    id
    title
    status
    priority
  }
}
```

#### Create Task

```graphql
mutation {
  createTask(title: "Complete project", status: "pending", priority: "top") {
    id
    title
    status
    priority
  }
}
```

#### Update Task

```graphql
mutation {
  updateTask(id: "task_id", title: "Updated task", status: "onGoing")
}
```

#### Delete Task

```graphql
mutation {
  deleteTask(id: "task_id")
}
```

## Task Status Values

- `pending` - Task is pending
- `onGoing` - Task is in progress
- `done` - Task is completed

## Task Priority Values

- `top` - High priority
- `normal` - Normal priority
- `neverMind` - Low priority

## Development

The project uses TypeScript for type safety. All source files are in `.ts` format and are executed using `tsx` for development.

### Build

```bash
npx tsc
```

## License

ISC

## Author

Workshop 28 - Route
