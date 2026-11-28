import { parseNewMember } from './Member';
import { DomainError } from '../../../shared/DomainError';

describe('Member domain', () => {
  const validMember = {
    name: 'Lucía Mendoza',
    email: 'lucia.mendoza@correo.com',
    membershipType: 'estudiante',
  };

  it('should parse a valid member', () => {
    expect(parseNewMember(validMember)).toEqual({
      ...validMember,
      active: true,
    });
  });

  it('should reject an empty name', () => {
    expect(() =>
      parseNewMember({ ...validMember, name: '' })
    ).toThrow('El nombre es obligatorio');
  });

  it('should reject an invalid email', () => {
    expect(() =>
      parseNewMember({
        ...validMember,
        email: 'correo-invalido',
      })
    ).toThrow('El correo no tiene un formato válido');
  });

  it('should reject an invalid membership type', () => {
    expect(() =>
      parseNewMember({
        ...validMember,
        membershipType: 'administrador',
      })
    ).toThrow('El tipo de membresía no es válido');
  });

  it('should reject a non-boolean active value', () => {
    expect(() =>
      parseNewMember({
        ...validMember,
        active: 'true',
      })
    ).toThrow('El estado debe ser verdadero o falso');
  });

  it('should accept an inactive member', () => {
    expect(
      parseNewMember({ ...validMember, active: false })
        .active
    ).toBe(false);
  });

  it('should throw a DomainError for invalid data', () => {
    expect(() => parseNewMember({})).toThrow(DomainError);
  });
});