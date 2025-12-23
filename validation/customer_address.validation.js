const Joi = require("joi");

exports.validateCustomerAddress = (data) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().required(),
    region_id: Joi.number().required(),
    district_id: Joi.number().required(),
    street: Joi.string().allow("", null),
    house: Joi.string().allow("", null),
    flat: Joi.number().allow(null),
    location: Joi.string().allow("", null),
    post_index: Joi.string().allow("", null),
    info: Joi.string().allow("", null),
  });

  return schema.validate(data);
};
