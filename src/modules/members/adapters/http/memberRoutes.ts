import { Router } from 'express';
import { MemberService } from '../../application/MemberService';
import { NotFoundError } from '../../../../shared/NotFoundError';

export const createMemberRouter = (
  service: MemberService
): Router => {

  const router = Router();

  router.post('/', async (req, res, next) => {
    try {
      const member = await service.create(req.body);

      res.status(201).json(member);
    } catch (error) {
      next(error);
    }
  });

  router.get('/', async (req, res, next) => {
    try {
      const members = await service.list();

      res.status(200).json(members);
    } catch (error) {
      next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isSafeInteger(id) || id <= 0) {
        throw new NotFoundError('Socio no encontrado');
      }

      const member = await service.getById(id);

      res.status(200).json(member);
    } catch (error) {
      next(error);
    }
  });

  return router;
};