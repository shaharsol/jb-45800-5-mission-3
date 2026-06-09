import { type FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Team from "../../../models/Team";
import type MeetingDraft from "../../../models/MeetingDraft";
import { getAllTeams } from "../../../services/teams";
import { addMeeting, getOneMeeting, updateMeeting } from "../../../services/meetings";
import './MeetingForm.css'

function toInputDateTime(value: string) {
    const date = new Date(value)
    const fixed = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    return fixed.toISOString().slice(0, 16)
}

export default function MeetingForm() {
    const { meetingId } = useParams()
    const isEdit = !!meetingId
    const navigate = useNavigate()
    const [teams, setTeams] = useState<Team[]>([])
    const [draft, setDraft] = useState<MeetingDraft>({ teamId: '', startTime: '', endTime: '', description: '', room: '' })
    const [error, setError] = useState<string>('')

    useEffect(() => {
        getAllTeams().then(teamsFromServer => {
            setTeams(teamsFromServer)
            if (!isEdit && teamsFromServer.length) setDraft(d => ({ ...d, teamId: teamsFromServer[0].teamId }))
        })
    }, [isEdit])

    useEffect(() => {
        if (!meetingId) return
        getOneMeeting(Number(meetingId)).then(meeting => setDraft({
            teamId: meeting.teamId,
            startTime: toInputDateTime(meeting.startTime),
            endTime: toInputDateTime(meeting.endTime),
            description: meeting.description,
            room: meeting.room
        }))
    }, [meetingId])

    function validate() {
        if (!draft.teamId || !draft.startTime || !draft.endTime || !draft.description || !draft.room) {
            return 'All fields are required'
        }
        if (new Date(draft.startTime).getTime() > new Date(draft.endTime).getTime()) {
            return 'Start time cannot be later than end time'
        }
        if (!isEdit && new Date(draft.startTime).getTime() < Date.now()) {
            return 'Cannot add a meeting with start time in the past'
        }
        return ''
    }

    async function submit(event: FormEvent) {
        event.preventDefault()
        const validationError = validate()
        if (validationError) return setError(validationError)
        if (isEdit) await updateMeeting(Number(meetingId), draft)
        else await addMeeting(draft)
        navigate('/meetings')
    }

    return (
        <section className="meeting-form">
            <h2>{isEdit ? 'Update Meeting' : 'Add Meeting'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={submit}>
                <label>Team
                    <select value={draft.teamId} onChange={e => setDraft({ ...draft, teamId: e.target.value })} required>
                        {teams.map(team => <option key={team.teamId} value={team.teamId}>{team.teamName}</option>)}
                    </select>
                </label>
                <label>Start Time
                    <input type="datetime-local" value={draft.startTime} onChange={e => setDraft({ ...draft, startTime: e.target.value })} required />
                </label>
                <label>End Time
                    <input type="datetime-local" value={draft.endTime} onChange={e => setDraft({ ...draft, endTime: e.target.value })} required />
                </label>
                <label>Description
                    <textarea value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} required />
                </label>
                <label>Room
                    <input value={draft.room} onChange={e => setDraft({ ...draft, room: e.target.value })} required />
                </label>
                <button>{isEdit ? 'Update' : 'Add'}</button>
            </form>
        </section>
    )
}
