import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Meetings.css';

interface DevelopmentTeam {
    teamId: number;
    teamName: string;
}

interface Meeting {
    meetingId: number;
    teamId: number;
    startDateTime: string;
    endDateTime: string;
    description: string;
    meetingRoom: string;
}

export default function Meetings() {
    const [teams, setTeams] = useState<DevelopmentTeam[]>([]);
    const [meetings, setMeetings] = useState<Meeting[]>([]);
    const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch all teams on component mount
    useEffect(() => {
        const fetchTeams = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:3010/api/development-teams');
                if (!response.ok) throw new Error('Failed to fetch teams');
                const data = await response.json();
                setTeams(data);
            } catch (err) {
                setError('Failed to load teams');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTeams();
    }, []);

    // Fetch meetings when selected team changes
    useEffect(() => {
        if (selectedTeamId) {
            const fetchMeetings = async () => {
                try {
                    setLoading(true);
                    const response = await fetch(
                        `http://localhost:3010/api/development-teams/${selectedTeamId}/meetings`
                    );
                    if (!response.ok) throw new Error('Failed to fetch meetings');
                    const data = await response.json();
                    setMeetings(data);
                } catch (err) {
                    setError('Failed to load meetings');
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchMeetings();
        } else {
            setMeetings([]);
        }
    }, [selectedTeamId]);

    const handleDeleteMeeting = async (meetingId: number) => {
        if (window.confirm('Are you sure you want to delete this meeting?')) {
            try {
                const response = await fetch(
                    `http://localhost:3010/api/meetings/${meetingId}`,
                    { method: 'DELETE' }
                );
                if (!response.ok) throw new Error('Failed to delete meeting');
                
                // Refresh meetings
                if (selectedTeamId) {
                    const response = await fetch(
                        `http://localhost:3010/api/development-teams/${selectedTeamId}/meetings`
                    );
                    if (!response.ok) throw new Error('Failed to fetch meetings');
                    const data = await response.json();
                    setMeetings(data);
                }
            } catch (err) {
                setError('Failed to delete meeting');
                console.error(err);
            }
        }
    };

    const calculateDuration = (start: string, end: string) => {
        const startTime = new Date(start);
        const endTime = new Date(end);
        const durationMs = endTime.getTime() - startTime.getTime();
        const hours = Math.floor(durationMs / (1000 * 60 * 60));
        const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    const getMeetingStatus = (startDateTime: string) => {
        const startTime = new Date(startDateTime);
        const now = new Date();
        return startTime > now ? 'future' : 'past';
    };

    const formatDateTime = (dateTime: string) => {
        return new Date(dateTime).toLocaleString();
    };

    return (
        <div className="meetings-container">
            <h1>Meetings Management</h1>
            
            {error && <div className="error-message">{error}</div>}

            <div className="team-selection">
                <label htmlFor="team-select">Select Development Team:</label>
                <select
                    id="team-select"
                    value={selectedTeamId || ''}
                    onChange={(e) => setSelectedTeamId(e.target.value ? parseInt(e.target.value) : null)}
                    disabled={loading}
                >
                    <option value="">-- Choose a team --</option>
                    {teams.map((team) => (
                        <option key={team.teamId} value={team.teamId}>
                            {team.teamName}
                        </option>
                    ))}
                </select>
            </div>

            {loading && <p className="loading">Loading...</p>}

            {selectedTeamId && meetings.length > 0 && (
                <div className="meetings-table-container">
                    <table className="meetings-table">
                        <thead>
                            <tr>
                                <th>Meeting Room</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Duration</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {meetings.map((meeting) => (
                                <tr
                                    key={meeting.meetingId}
                                    className={`meeting-row ${getMeetingStatus(meeting.startDateTime)}`}
                                >
                                    <td>{meeting.meetingRoom}</td>
                                    <td>{formatDateTime(meeting.startDateTime)}</td>
                                    <td>{formatDateTime(meeting.endDateTime)}</td>
                                    <td>{calculateDuration(meeting.startDateTime, meeting.endDateTime)}</td>
                                    <td>{meeting.description}</td>
                                    <td>
                                        <Link to={`/update-meeting/${meeting.meetingId}`} className="edit-btn">
                                            Edit
                                        </Link>
                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDeleteMeeting(meeting.meetingId)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedTeamId && meetings.length === 0 && !loading && (
                <p className="no-meetings">No meetings found for this team.</p>
            )}
        </div>
    );
}
