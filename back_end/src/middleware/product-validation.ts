
import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

export const validateRequest = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {

    const result = schema.safeParse(req.body);

    // If validation fails, send an error response
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid product data",
        errors: result.error.issues,
      });
    }

    // Replace request body with validated data
    req.body = result.data;

    // Move to the next middleware or controller
    next();
  };
};
