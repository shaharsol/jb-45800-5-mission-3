import { Router } from "express";
import paramsValidation from "../middlewares/params-validation";
import bodyValidation from "../middlewares/body-validation";
import { addMeeting, deleteMeeting, getMeetingsByTeam, getOneMeeting, updateMeeting } from "../controllers/meetings/controller";
import { addMeetingBodyValidator, meetingBodyValidator, meetingIdParamsValidator, teamIdParamsValidator } from "../controllers/meetings/validator";

const meetingsRouter = Router()

meetingsRouter.get('/team/:teamId', paramsValidation(teamIdParamsValidator), getMeetingsByTeam)
meetingsRouter.get('/:meetingId', paramsValidation(meetingIdParamsValidator), getOneMeeting)
meetingsRouter.post('/', bodyValidation(addMeetingBodyValidator), addMeeting)
meetingsRouter.put('/:meetingId', paramsValidation(meetingIdParamsValidator), bodyValidation(meetingBodyValidator), updateMeeting)
meetingsRouter.delete('/:meetingId', paramsValidation(meetingIdParamsValidator), deleteMeeting)

export default meetingsRouter
