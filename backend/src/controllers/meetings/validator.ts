import Joi from "joi";

export const teamIdParamsValidator = Joi.object({
    teamId: Joi.number().integer().positive().required()
})

export const meetingIdParamsValidator = Joi.object({
    meetingId: Joi.number().integer().positive().required()
})

export const meetingBodyValidator = Joi.object({
    teamId: Joi.number().integer().positive().required(),
    startTime: Joi.date().required(),
    endTime: Joi.date().greater(Joi.ref('startTime')).required(),
    description: Joi.string().min(2).max(2000).required(),
    room: Joi.string().min(2).max(255).required()
})

export const addMeetingBodyValidator = meetingBodyValidator.custom((value, helpers) => {
    if (new Date(value.startTime).getTime() < Date.now()) {
        return helpers.error('any.invalid', { message: 'start time cannot be in the past' })
    }
    return value
})
