import { User } from "../database";

export const findPublicAuthor = (id: string) =>
  User.findByPk(id, { attributes: ["id", "name"] });

export const findUserById = (id: string) =>
  User.findByPk(id, { attributes: ["id", "name", "email"] });

export const findUserByEmail = (email: string) =>
  User.findOne({ where: { email }, attributes: ["id", "password"] });

export const createUser = (name: string, email: string, passwordHash: string) =>
  User.create({ name, email, password: passwordHash });
