import { Router, Request } from 'express';
import bodyValidation from '../middlewares/body-validation';
import { createMeetingSchema, updateMeetingSchema } from '../schemas/meeting-schema';
import DevelopmentTeam from '../models/DevelopmentTeam';
import Meeting from '../models/Meeting';

interface MeetingRequest extends Request {
    body: {
        teamId: number;
        startDateTime: string;
        endDateTime: string;
        description: string;
        meetingRoom: string;
    }
}

const router = Router();

// GET all development teams
router.get('/development-teams', async (req, res, next) => {
    try {
        const teams = await DevelopmentTeam.findAll({
            include: {
                model: Meeting,
                as: 'meetings'
            }
        });
        res.json(teams);
    } catch (error) {
        next(error);
    }
});

// GET all meetings of a specific development team
router.get('/development-teams/:teamId/meetings', async (req, res, next) => {
    try {
        const teamId = req.params.teamId as string;
        const meetings = await Meeting.findAll({
            where: { teamId: parseInt(teamId) },
            include: { model: DevelopmentTeam, as: 'team' }
        });
        res.json(meetings);
    } catch (error) {
        next(error);
    }
});

// GET details of one meeting by meeting code
router.get('/meetings/:meetingId', async (req, res, next) => {
    try {
        const meetingId = req.params.meetingId as string;
        const meeting = await Meeting.findByPk(parseInt(meetingId), {
            include: { model: DevelopmentTeam, as: 'team' }
        });
        if (!meeting) {
            return res.status(404).json({ error: 'Meeting not found' });
        }
        res.json(meeting);
    } catch (error) {
        next(error);
    }
});

// POST add a new meeting
router.post('/meetings', bodyValidation(createMeetingSchema), async (req: MeetingRequest, res, next) => {
    try {
        const { teamId, startDateTime, endDateTime, description, meetingRoom } = req.body;
        
        // Check if team exists
        const team = await DevelopmentTeam.findByPk(teamId);
        if (!team) {
            return res.status(404).json({ error: 'Development team not found' });
        }

        const meeting = await Meeting.create({
            teamId,
            startDateTime: new Date(startDateTime),
            endDateTime: new Date(endDateTime),
            description,
            meetingRoom
        });
        res.status(201).json(meeting);
    } catch (error) {
        next(error);
    }
});

// PUT update an existing meeting
router.put('/meetings/:meetingId', bodyValidation(updateMeetingSchema), async (req: MeetingRequest, res, next) => {
    try {
        const meetingId = req.params.meetingId as string;
        const { teamId, startDateTime, endDateTime, description, meetingRoom } = req.body;

        const meeting = await Meeting.findByPk(parseInt(meetingId));
        if (!meeting) {
            return res.status(404).json({ error: 'Meeting not found' });
        }

        // Check if team exists
        const team = await DevelopmentTeam.findByPk(teamId);
        if (!team) {
            return res.status(404).json({ error: 'Development team not found' });
        }

        await meeting.update({
            teamId,
            startDateTime: new Date(startDateTime),
            endDateTime: new Date(endDateTime),
            description,
            meetingRoom
        });

        res.json(meeting);
    } catch (error) {
        next(error);
    }
});

// DELETE an existing meeting
router.delete('/meetings/:meetingId', async (req, res, next) => {
    try {
        const meetingId = req.params.meetingId as string;
        const meeting = await Meeting.findByPk(parseInt(meetingId));
        if (!meeting) {
            return res.status(404).json({ error: 'Meeting not found' });
        }

        await meeting.destroy();
        res.json({ message: 'Meeting deleted successfully' });
    } catch (error) {
        next(error);
    }
});

export default router;
