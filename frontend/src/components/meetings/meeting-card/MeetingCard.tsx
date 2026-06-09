import { Link } from "react-router-dom";
import type Meeting from "../../../models/Meeting";
import './MeetingCard.css'

interface MeetingCardProps {
    meeting: Meeting
    onDelete(meetingId: number): void
}

function formatDate(value: string) {
    return new Date(value).toLocaleString()
}

function getDuration(startTime: string, endTime: string) {
    const minutes = Math.round((new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000 / 60)
    const hours = Math.floor(minutes / 60)
    const restMinutes = minutes % 60
    if (hours && restMinutes) return `${hours}h ${restMinutes}m`
    if (hours) return `${hours}h`
    return `${restMinutes}m`
}

export default function MeetingCard({ meeting, onDelete }: MeetingCardProps) {
    const isFuture = new Date(meeting.startTime).getTime() > Date.now()

    return (
        <article className={`meeting-card ${isFuture ? 'future' : 'past'}`}>
            <h2>{meeting.description}</h2>
            <p><b>Team:</b> {meeting.team?.teamName ?? meeting.teamId}</p>
            <p><b>Start:</b> {formatDate(meeting.startTime)}</p>
            <p><b>End:</b> {formatDate(meeting.endTime)}</p>
            <p><b>Duration:</b> {getDuration(meeting.startTime, meeting.endTime)}</p>
            <p><b>Room:</b> {meeting.room}</p>
            <div className="meeting-actions">
                <Link to={`/edit-meeting/${meeting.meetingId}`}>Edit</Link>
                <button onClick={() => onDelete(meeting.meetingId)}>Delete</button>
            </div>
        </article>
    )
}
