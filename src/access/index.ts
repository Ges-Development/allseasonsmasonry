import type { Access, FieldAccess } from 'payload';

export const isAdmin: Access = ({ req: { user } }) => Boolean(user);

export const isAdminField: FieldAccess = ({ req: { user } }) => Boolean(user);

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user);

export const anyone: Access = () => true;

export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  return { id: { equals: user.id } };
};
