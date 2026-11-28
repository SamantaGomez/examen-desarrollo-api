import { Member, parseNewMember } from '../domain/Member';
import { MemberRepository } from '../ports/MemberRepository';
import { NotFoundError } from '../../../shared/NotFoundError';

export class MemberService {

  constructor(
    private readonly repository: MemberRepository
  ) {}

  list = async (): Promise<Member[]> => {
    return this.repository.findAll();
  };

  getById = async (id: number): Promise<Member> => {
    const member = await this.repository.findById(id);

    if (!member) {
      throw new NotFoundError('Socio no encontrado');
    }

    return member;
  };

  create = async (input: unknown): Promise<Member> => {
    const member = parseNewMember(input);

    return this.repository.save(member);
  };
}