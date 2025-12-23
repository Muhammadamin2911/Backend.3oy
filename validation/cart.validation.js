const Joi = require("joi");

const validateCart = (cart) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    finishedAt: Joi.date().optional(),
    status_id: Joi.number().required(),
  });

  return schema.validate(cart);
};

module.exports = { validateCart };
