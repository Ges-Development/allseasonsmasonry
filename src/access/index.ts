import type { Access, FieldAccess } from 'payload';

export const isAdmin: Access = ({ req: { user } }) => Boolean(user);

export const isAdminField: FieldAccess = ({ req: { user } }) => Boolean(user);

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user);

export const anyone: Access = () => true;

/** Anonymous readers only see published posts. Logged-in users see drafts too. */
export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true;
  return { published: { equals: true } };
};

/** Anonymous readers only see contracts listed for sale. */
export const availableContractOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true;
  return { status: { equals: 'available' } };
};

export const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  return { id: { equals: user.id } };
};
