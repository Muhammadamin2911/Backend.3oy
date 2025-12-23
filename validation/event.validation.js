const Joi = require("joi");

exports.validateEvent = (data) => {
  const schema = Joi.object({
    name: Joi.number().required(),
    photo: Joi.string().allow(null, ""),
    start_date: Joi.date().required(),
    start_time: Joi.string().required(),
    finish_date: Joi.date().required(),
    finish_time: Joi.string().required(),
    info: Joi.string().allow(null, ""),
    parent_event_type_id: Joi.number().required(),
    human_category_id: Joi.number().required(),
    venue_id: Joi.number().required(),
    lang_id: Joi.number(),
    release_date: Joi.date(),
  });

  return schema.validate(data);
};
