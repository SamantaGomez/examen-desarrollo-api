import { Pool } from 'pg';

import {
  Member,
  NewMember,
  MembershipType
} from '../../domain/Member';

import { MemberRepository } from '../../ports/MemberRepository';

interface MemberRow {
  id: number;
  name: string;
  email: string;
  membership_type: MembershipType;
  active: boolean;
}

const mapRow = (row: MemberRow): Member => ({
  id: row.id,
  name: row.name,
  email: row.email,
  membershipType: row.membership_type,
  active: row.active,
});

export class PostgresMemberRepository
  implements MemberRepository {

  constructor(private readonly pool: Pool) {}

  findAll = async (): Promise<Member[]> => {
    const result = await this.pool.query<MemberRow>(
      'SELECT * FROM members ORDER BY id'
    );

    return result.rows.map(mapRow);
  };

  findById = async (id: number): Promise<Member | null> => {
    const result = await this.pool.query<MemberRow>(
      'SELECT * FROM members WHERE id = $1',
      [id]
    );

    return result.rows[0]
      ? mapRow(result.rows[0])
      : null;
  };

  save = async (member: NewMember): Promise<Member> => {
    const result = await this.pool.query<MemberRow>(
      `INSERT INTO members
        (name, email, membership_type, active)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        member.name,
        member.email,
        member.membershipType,
        member.active,
      ]
    );

    return mapRow(result.rows[0]!);
  };
}
