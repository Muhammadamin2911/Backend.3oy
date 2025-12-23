const Joi = require("joi");

exports.validateEventType = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    parent_event_type_id: Joi.number().integer().optional().allow(null),
  });

  return schema.validate(data);
};
