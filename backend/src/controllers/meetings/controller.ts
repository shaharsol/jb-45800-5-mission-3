import type { NextFunction, Request, Response } from "express";
import Meeting from "../../models/Meeting";
import Team from "../../models/Team";

export async function getMeetingsByTeam(request: Request<{ teamId: string }>, response: Response, next: NextFunction) {
    try {
        const { teamId } = request.params
        const meetings = await Meeting.findAll({
            where: { teamId },
            include: [{ model: Team, attributes: ['teamId', 'teamName'] }],
            order: [['startTime', 'ASC']]
        })
        response.json(meetings)
    } catch (e) {
        next(e)
    }
}

export async function getOneMeeting(request: Request<{ meetingId: string }>, response: Response, next: NextFunction) {
    try {
        const meeting = await Meeting.findByPk(request.params.meetingId, { include: [Team] })
        if (!meeting) return next({ status: 404, message: 'meeting not found' })
        response.json(meeting)
    } catch (e) {
        next(e)
    }
}

export async function addMeeting(request: Request, response: Response, next: NextFunction) {
    try {
        const meeting = await Meeting.create({ ...request.body })
        const meetingWithTeam = await Meeting.findByPk(meeting.meetingId, { include: [Team] })
        response.status(201).json(meetingWithTeam)
    } catch (e) {
        next(e)
    }
}

export async function updateMeeting(request: Request<{ meetingId: string }>, response: Response, next: NextFunction) {
    try {
        const meeting = await Meeting.findByPk(request.params.meetingId)
        if (!meeting) return next({ status: 404, message: 'meeting not found' })

        await meeting.update({ ...request.body })
        const meetingWithTeam = await Meeting.findByPk(meeting.meetingId, { include: [Team] })
        response.json(meetingWithTeam)
    } catch (e) {
        next(e)
    }
}

export async function deleteMeeting(request: Request<{ meetingId: string }>, response: Response, next: NextFunction) {
    try {
        const numberOfRowsDeleted = await Meeting.destroy({ where: { meetingId: request.params.meetingId } })
        if (numberOfRowsDeleted === 0) return next({ status: 404, message: 'meeting not found' })
        response.json({ success: true })
    } catch (e) {
        next(e)
    }
}
