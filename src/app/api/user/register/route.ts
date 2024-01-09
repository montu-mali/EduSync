import { NextApiRequest, NextApiResponse } from "next";
import { db } from "../../../../../db/connect";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const { name, email, password } = req.body;

    try {
      const user = await db.user.create({
        data: {
          name,
          email,
        },
      });

      res.status(201).json({ message: "User registered successfully", user });
    } catch (error) {
      res.status(500).json({ message: "Failed to register user", error });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
