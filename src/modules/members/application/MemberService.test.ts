import { MemberService } from './MemberService';
import { InMemoryMemberRepository } from '../adapters/persistence/InMemoryMemberRepository';
import { NotFoundError } from '../../../shared/NotFoundError';
import { DomainError } from '../../../shared/DomainError';

describe('MemberService', () => {
  let service: MemberService;

  const validMember = {
    name: 'María González',
    email: 'maria@correo.com',
    membershipType: 'docente',
  };

  beforeEach(() => {
    const repository = new InMemoryMemberRepository();
    service = new MemberService(repository);
  });

  it('should return an empty list', async () => {
    expect(await service.list()).toEqual([]);
  });

  it('should create a member with an id', async () => {
    const member = await service.create(validMember);

    expect(member).toEqual({
      ...validMember,
      id: 1,
      active: true,
    });
  });

  it('should list registered members', async () => {
    await service.create(validMember);

    const members = await service.list();

    expect(members).toHaveLength(1);
  });

  it('should find an existing member by id', async () => {
    const created = await service.create(validMember);

    const found = await service.getById(created.id);

    expect(found).toEqual(created);
  });

  it('should throw NotFoundError for a missing member', async () => {
    await expect(service.getById(999))
      .rejects.toThrow(NotFoundError);
  });

  it('should reject invalid member data', async () => {
    await expect(
      service.create({
        ...validMember,
        email: 'incorrecto',
      })
    ).rejects.toThrow(DomainError);
  });

  it('should generate different ids', async () => {
    const first = await service.create(validMember);

    const second = await service.create({
      ...validMember,
      email: 'otro@correo.com',
    });

    expect(first.id).not.toBe(second.id);
  });
});