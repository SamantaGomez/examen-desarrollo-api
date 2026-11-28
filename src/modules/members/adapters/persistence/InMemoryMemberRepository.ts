import { Member, NewMember } from '../../domain/Member';
import { MemberRepository } from '../../ports/MemberRepository';

export class InMemoryMemberRepository
  implements MemberRepository {

  private members: Member[] = [];
  private nextId = 1;

  findAll = async (): Promise<Member[]> => {
    return [...this.members];
  };

  findById = async (id: number): Promise<Member | null> => {
    return this.members.find(member => member.id === id) ?? null;
  };

  save = async (data: NewMember): Promise<Member> => {
    const member: Member = {
      ...data,
      id: this.nextId++,
    };

    this.members.push(member);

    return member;
  };
}
