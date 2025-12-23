const Joi = require("joi");

exports.validateCartItem = (data) => {
  const schema = Joi.object({
    ticket_id: Joi.number().required(),
    cart_id: Joi.number().required(),
  });

  return schema.validate(data);
};
