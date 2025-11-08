import { Router } from 'express';
import {
  createTodo,
  deleteTodo,
  getTodos,
  toggleTodo,
  updateTodo
} from '../controllers/todo.controller';

const router = Router();

router.get('/', getTodos);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.patch('/:id/done', toggleTodo);
router.delete('/:id', deleteTodo);

export default router;
