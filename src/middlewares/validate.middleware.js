const validateBody = (schema) => {
  //validateBody: receives a Zod schema.from validators/auth.validators
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(result.error);
    }

    req.body = result.data;

    next();
  };
};

export default validateBody;
