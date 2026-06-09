import { useEffect, useState } from "react";
import type Team from "../../../models/Team";
import type Meeting from "../../../models/Meeting";
import { getAllTeams } from "../../../services/teams";
import { deleteMeeting, getMeetingsByTeam } from "../../../services/meetings";
import MeetingCard from "../meeting-card/MeetingCard";
import './MeetingsList.css'

export default function MeetingsList() {
    const [teams, setTeams] = useState<Team[]>([])
    const [selectedTeamId, setSelectedTeamId] = useState<number>(0)
    const [meetings, setMeetings] = useState<Meeting[]>([])
    const [error, setError] = useState<string>('')

    useEffect(() => {
        getAllTeams()
            .then(teamsFromServer => {
                setTeams(teamsFromServer)
                if (teamsFromServer.length) setSelectedTeamId(teamsFromServer[0].teamId)
            })
            .catch(() => setError('Could not load teams'))
    }, [])

    useEffect(() => {
        if (!selectedTeamId) return
        getMeetingsByTeam(selectedTeamId)
            .then(setMeetings)
            .catch(() => setError('Could not load meetings'))
    }, [selectedTeamId])

    async function removeMeeting(meetingId: number) {
        if (!confirm('Delete this meeting?')) return
        await deleteMeeting(meetingId)
        setMeetings(meetings.filter(m => m.meetingId !== meetingId))
    }

    return (
        <section className="meetings-list">
            <h2>Meetings By Development Team</h2>
            {error && <p className="error">{error}</p>}
            <label>
                Select Team:
                <select value={selectedTeamId} onChange={e => setSelectedTeamId(Number(e.target.value))}>
                    {teams.map(team => <option key={team.teamId} value={team.teamId}>{team.teamName}</option>)}
                </select>
            </label>
            <div className="cards">
                {meetings.map(meeting => <MeetingCard key={meeting.meetingId} meeting={meeting} onDelete={removeMeeting} />)}
            </div>
            {!meetings.length && <p>No meetings for this team.</p>}
        </section>
    )
}
