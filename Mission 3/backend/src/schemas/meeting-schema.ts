import Joi from 'joi';

export const createMeetingSchema = Joi.object({
    teamId: Joi.number().integer().positive().required(),
    startDateTime: Joi.string().isoDate().required(),
    endDateTime: Joi.string().isoDate().required(),
    description: Joi.string().required(),
    meetingRoom: Joi.string().required()
}).custom((value, helpers) => {
    const startTime = new Date(value.startDateTime as string);
    const endTime = new Date(value.endDateTime as string);
    
    if (startTime > endTime) {
        return helpers.error('any.invalid');
    }
    if (startTime < new Date()) {
        return helpers.error('any.invalid');
    }
    return value;
}).messages({
    'any.invalid': 'Start time must be before end time, and start time must be in the future'
});

export const updateMeetingSchema = Joi.object({
    teamId: Joi.number().integer().positive().required(),
    startDateTime: Joi.string().isoDate().required(),
    endDateTime: Joi.string().isoDate().required(),
    description: Joi.string().required(),
    meetingRoom: Joi.string().required()
}).custom((value, helpers) => {
    const startTime = new Date(value.startDateTime as string);
    const endTime = new Date(value.endDateTime as string);
    
    if (startTime > endTime) {
        return helpers.error('any.invalid');
    }
    return value;
}).messages({
    'any.invalid': 'Start time must be before end time'
});
