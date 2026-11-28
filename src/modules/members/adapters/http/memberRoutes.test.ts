import express from 'express';
import request from 'supertest';

import { createMemberRouter } from './memberRoutes';
import { MemberService } from '../../application/MemberService';
import { InMemoryMemberRepository } from '../persistence/InMemoryMemberRepository';

import {
  errorHandler,
  notFoundHandler
} from '../../../../shared/httpErrorHandlers';

describe('Member HTTP routes', () => {

  let app: express.Express;

  const validMember = {
    name: 'Lucía Mendoza',
    email: 'lucia.mendoza@correo.com',
    membershipType: 'estudiante',
  };

  beforeEach(() => {
    const repository = new InMemoryMemberRepository();
    const service = new MemberService(repository);

    app = express();

    app.use(express.json());
    app.use('/members', createMemberRouter(service));
    app.use(notFoundHandler);
    app.use(errorHandler);
  });

  it('should create a member and return 201', async () => {
    const response = await request(app)
      .post('/members')
      .send(validMember);

    expect(response.status).toBe(201);
    expect(response.body.id).toBe(1);
    expect(response.body.active).toBe(true);
  });

  it('should list members and return 200', async () => {
    await request(app)
      .post('/members')
      .send(validMember);

    const response = await request(app)
      .get('/members');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  it('should find a member and return 200', async () => {
    await request(app)
      .post('/members')
      .send(validMember);

    const response = await request(app)
      .get('/members/1');

    expect(response.status).toBe(200);
    expect(response.body.name).toBe(validMember.name);
  });

  it('should reject invalid data and return 400', async () => {
    const response = await request(app)
      .post('/members')
      .send({
        ...validMember,
        email: 'incorrecto',
      });

    expect(response.status).toBe(400);

    expect(response.body.error).toBe(
      'El correo no tiene un formato válido'
    );
  });

  it('should return 404 for a missing member', async () => {
    const response = await request(app)
      .get('/members/999');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe(
      'Socio no encontrado'
    );
  });

  it('should return 404 for an invalid id', async () => {
    const response = await request(app)
      .get('/members/abc');

    expect(response.status).toBe(404);
  });
});