import { Pool } from 'pg';
import { createPostgresPool } from '../../../../shared/database/postgresPool';
import { PostgresMemberRepository } from './PostgresMemberRepository';
import { NewMember } from '../../domain/Member';

describe('PostgresMemberRepository integration', () => {
  let pool: Pool;
  let repository: PostgresMemberRepository;

  const validMember: NewMember = {
    name: 'Lucía Mendoza',
    email: 'lucia.mendoza@correo.com',
    membershipType: 'estudiante',
    active: true,
  };

  beforeAll(async () => {
    const testUrl = process.env.TEST_DATABASE_URL;
    const developmentUrl = process.env.DATABASE_URL;

    if (!testUrl || !developmentUrl) {
      throw new Error(
        'Las conexiones de las bases de datos son obligatorias'
      );
    }

    if (
      testUrl === developmentUrl ||
      new URL(testUrl).pathname !== '/examen_test' ||
      new URL(developmentUrl).pathname === new URL(testUrl).pathname
    ) {
      throw new Error(
        'La base de pruebas debe ser diferente de la base de desarrollo'
      );
    }

    pool = createPostgresPool(testUrl);

    const result = await pool.query(
      'SELECT current_database() AS name'
    );

    if (result.rows[0].name !== 'examen_test') {
      throw new Error('Base de pruebas incorrecta');
    }

    repository = new PostgresMemberRepository(pool);
  });

  beforeEach(async () => {
    await pool.query(
      'TRUNCATE TABLE members RESTART IDENTITY'
    );
  });

  afterAll(async () => {
    if (pool) {
      await pool.end();
    }
  });

  it('should return an empty list', async () => {
    const members = await repository.findAll();

    expect(members).toEqual([]);
  });

  it('should save a member in PostgreSQL', async () => {
    const member = await repository.save(validMember);

    expect(member).toEqual({
      ...validMember,
      id: 1,
    });
  });

  it('should list stored members', async () => {
    await repository.save(validMember);

    await repository.save({
      name: 'Carlos Pérez',
      email: 'carlos@correo.com',
      membershipType: 'docente',
      active: false,
    });

    const members = await repository.findAll();

    expect(members).toHaveLength(2);
    expect(members[1]?.active).toBe(false);
  });

  it('should find an existing member by id', async () => {
    const created = await repository.save(validMember);

    const found = await repository.findById(created.id);

    expect(found).toEqual(created);
  });

  it('should return null for a missing member', async () => {
    const member = await repository.findById(999);

    expect(member).toBeNull();
  });
});