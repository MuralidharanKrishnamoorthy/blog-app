import { Op, type Transaction } from "sequelize";
import { RefreshToken } from "../database";

export const storeTokenHash = async (
  tokenHash: string,
  userId: string,
  expiresAt: Date,
  transaction?: Transaction,
) => {
  const [record] = await RefreshToken.findOrCreate({
    transaction,
    where: { tokenHash },
    defaults: { userId, expiresAt },
  });
  return record;
};

export const findTokenByHash = (tokenHash: string) =>
  RefreshToken.findOne({ where: { tokenHash } });

export const revokeTokenByHash = async (tokenHash: string, transaction?: Transaction) => {
  const now = new Date();
  const [count] = await RefreshToken.update(
    { revokedAt: now },
    {
      transaction,
      where: { tokenHash, revokedAt: null, expiresAt: { [Op.gt]: now } },
    },
  );
  return count > 0;
};
