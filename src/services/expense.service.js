const pool = require("../db");
const { v4: uuidv4 } = require("uuid");

exports.addExpense = async ({
  groupId,
  amount,
  paidBy,
  splitType,
  participants,
  splits
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const expenseId = uuidv4();

    // Save expense
    await client.query(
      `INSERT INTO expenses (id, group_id, amount, paid_by, split_type)
       VALUES ($1,$2,$3,$4,$5)`,
      [expenseId, groupId, amount, paidBy, splitType]
    );

    //  Handle split
    if (splitType === "EQUAL") {
      const share = amount / participants.length;

      for (const userId of participants) {
        await client.query(
          `INSERT INTO expense_splits (expense_id, user_id, amount)
           VALUES ($1,$2,$3)`,
          [expenseId, userId, share]
        );

        if (userId !== paidBy) {
          await updateBalance(client, userId, paidBy, share);
        }
      }
    }

    if (splitType === "EXACT") {
      for (const split of splits) {
        await client.query(
          `INSERT INTO expense_splits (expense_id, user_id, amount)
           VALUES ($1,$2,$3)`,
          [expenseId, split.userId, split.amount]
        );

        if (split.userId !== paidBy) {
          await updateBalance(client, split.userId, paidBy, split.amount);
        }
      }
    }

    await client.query("COMMIT");
    return { message: "Expense added successfully" };

  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

const updateBalance = async (client, fromUser, toUser, amount) => {
  await client.query(
    `INSERT INTO balances (from_user, to_user, amount)
     VALUES ($1,$2,$3)
     ON CONFLICT (from_user, to_user)
     DO UPDATE SET amount = balances.amount + EXCLUDED.amount`,
    [fromUser, toUser, amount]
  );
};
