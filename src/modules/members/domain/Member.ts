import { DomainError } from '../../../shared/DomainError';

export type MembershipType =
  | 'estudiante'
  | 'docente'
  | 'externo';

export interface Member {
  id: number;
  name: string;
  email: string;
  membershipType: MembershipType;
  active: boolean;
}

export type NewMember = Omit<Member, 'id'>;

export const parseNewMember = (input: unknown): NewMember => {
  const data = (input ?? {}) as Record<string, unknown>;

  const { name, email, membershipType, active } = data;

  if (typeof name !== 'string' || name.trim() === '') {
    throw new DomainError('El nombre es obligatorio');
  }

  if (
    typeof email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw new DomainError(
      'El correo no tiene un formato válido'
    );
  }

  if (
    membershipType !== 'estudiante' &&
    membershipType !== 'docente' &&
    membershipType !== 'externo'
  ) {
    throw new DomainError(
      'El tipo de membresía no es válido'
    );
  }

  if (active !== undefined && typeof active !== 'boolean') {
    throw new DomainError(
      'El estado debe ser verdadero o falso'
    );
  }

  return {
    name: name.trim(),
    email: email.trim(),
    membershipType,
    active: active === undefined ? true : active,
  };
};