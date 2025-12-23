const Joi = require("joi");

exports.validateTicketStatus = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  });

  return schema.validate(data);
};
