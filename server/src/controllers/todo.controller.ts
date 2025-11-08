import createHttpError from 'http-errors';
import { Types, type FilterQuery } from 'mongoose';
import type { Request, Response } from 'express';
import { TodoModel, type TodoDocument } from '../models/todo.model';
import { asyncHandler } from '../middleware/asyncHandler';
import {
  paginationSchema,
  todoCreateSchema,
  todoUpdateSchema
} from '../types/todo';

export const getTodos = asyncHandler(async (req: Request, res: Response) => {
  const { limit, cursor, done, search } = paginationSchema.parse(req.query);

  const filters: FilterQuery<TodoDocument> = {};
  if (typeof done === 'boolean') {
    filters.done = done;
  }
  if (search) {
    filters.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }
  if (cursor) {
    if (!Types.ObjectId.isValid(cursor)) {
      throw createHttpError(400, 'Invalid cursor');
    }
    filters._id = { $lt: new Types.ObjectId(cursor) };
  }

  const todos = await TodoModel.find(filters)
    .sort({ _id: -1 })
    .limit(limit + 1);

  const hasMore = todos.length > limit;
  const trimmedTodos = hasMore ? todos.slice(0, limit) : todos;
  const lastTodo = trimmedTodos[trimmedTodos.length - 1];
  const nextCursor = hasMore && lastTodo ? lastTodo.id : null;

  res.json({
    data: trimmedTodos,
    nextCursor,
    hasMore
  });
});

export const createTodo = asyncHandler(async (req: Request, res: Response) => {
  const payload = todoCreateSchema.parse(req.body);
  const todo = await TodoModel.create(payload);
  res.status(201).json(todo);
});

export const updateTodo = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id)) {
    throw createHttpError(400, 'Invalid id');
  }
  const payload = todoUpdateSchema.parse(req.body);
  const todo = await TodoModel.findByIdAndUpdate(id, payload, { new: true });
  if (!todo) {
    throw createHttpError(404, 'Todo not found');
  }
  res.json(todo);
});

export const toggleTodo = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id)) {
    throw createHttpError(400, 'Invalid id');
  }
  const todo = await TodoModel.findById(id);
  if (!todo) {
    throw createHttpError(404, 'Todo not found');
  }
  todo.done = !todo.done;
  await todo.save();
  res.json(todo);
});

export const deleteTodo = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id)) {
    throw createHttpError(400, 'Invalid id');
  }
  const todo = await TodoModel.findByIdAndDelete(id);
  if (!todo) {
    throw createHttpError(404, 'Todo not found');
  }
  res.status(204).send();
});
