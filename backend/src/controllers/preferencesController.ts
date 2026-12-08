import type { Response, Request } from "express";
import { db } from "../prisma/db";
export const setPreferences = async (req: Request, res: Response) => {
  const { id: userId } = req.user;
  const { currency, language, monthlyBudget, emailNotifications } = req.body;
  await db.orm.public.UserPreferences.where({ userId }).update({
    currency,
    language,
    monthlyBudget,
    emailNotifications,
  });
  res
    .status(201)
    .json({ status: "success", message: "Preferences successfully created." });
};

export const getPreferences = async (req: Request, res: Response) => {
  const { id: userId } = req.user;
  const preferences = await db.orm.public.UserPreferences.where({
    userId,
  }).first();
  if (!preferences) {
    return res.status(404).json({ error: "User preferences not found." });
  }
  const {
    currency,
    language,
    monthlyBudget,
    emailNotifications,
    theme,
    timezone,
  } = preferences;
  res.status(200).json({
    status: "success",
    data: {
      currency,
      language,
      monthlyBudget,
      emailNotifications,
      theme,
      timezone,
    },
  });
};

export const editPreferences = async (req: Request, res: Response) => {
  const { id: userId } = req.user;
  const { currency, emailNotifications } = req.body;
  await db.orm.public.UserPreferences.where({ userId }).update({
    currency,
    emailNotifications,
  });
  res
    .status(200)
    .json({ status: "success", message: "Preferences successfully updated." });
};
