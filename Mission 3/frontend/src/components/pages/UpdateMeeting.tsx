import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateMeeting.css';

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

interface FormData {
    teamId: string;
    startDateTime: string;
    endDateTime: string;
    description: string;
    meetingRoom: string;
}

interface FormErrors {
    [key: string]: string;
}

export default function UpdateMeeting() {
    const { meetingId } = useParams<{ meetingId: string }>();
    const navigate = useNavigate();
    const [teams, setTeams] = useState<DevelopmentTeam[]>([]);
    const [formData, setFormData] = useState<FormData>({
        teamId: '',
        startDateTime: '',
        endDateTime: '',
        description: '',
        meetingRoom: ''
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [generalError, setGeneralError] = useState<string | null>(null);

    // Fetch teams and meeting on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch teams
                const teamsResponse = await fetch('http://localhost:3010/api/development-teams');
                if (!teamsResponse.ok) throw new Error('Failed to fetch teams');
                const teamsData = await teamsResponse.json();
                setTeams(teamsData);

                // Fetch meeting details
                const meetingResponse = await fetch(`http://localhost:3010/api/meetings/${meetingId}`);
                if (!meetingResponse.ok) throw new Error('Failed to fetch meeting');
                const meetingData: Meeting = await meetingResponse.json();

                // Format datetime for input fields
                const startDateTime = new Date(meetingData.startDateTime)
                    .toISOString()
                    .slice(0, 16);
                const endDateTime = new Date(meetingData.endDateTime)
                    .toISOString()
                    .slice(0, 16);

                setFormData({
                    teamId: String(meetingData.teamId),
                    startDateTime,
                    endDateTime,
                    description: meetingData.description,
                    meetingRoom: meetingData.meetingRoom
                });
            } catch (err) {
                setGeneralError('Failed to load meeting details');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [meetingId]);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.teamId) newErrors.teamId = 'Team is required';
        if (!formData.startDateTime) newErrors.startDateTime = 'Start time is required';
        if (!formData.endDateTime) newErrors.endDateTime = 'End time is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.meetingRoom) newErrors.meetingRoom = 'Meeting room is required';

        if (formData.startDateTime && formData.endDateTime) {
            const startTime = new Date(formData.startDateTime);
            const endTime = new Date(formData.endDateTime);

            if (startTime > endTime) {
                newErrors.endDateTime = 'End time must be after start time';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        try {
            setSubmitting(true);
            setGeneralError(null);

            const response = await fetch(`http://localhost:3010/api/meetings/${meetingId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    teamId: parseInt(formData.teamId),
                    startDateTime: formData.startDateTime,
                    endDateTime: formData.endDateTime,
                    description: formData.description,
                    meetingRoom: formData.meetingRoom
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to update meeting');
            }

            // Navigate back to meetings page
            navigate('/meetings');
        } catch (err) {
            setGeneralError(err instanceof Error ? err.message : 'Failed to update meeting');
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="update-meeting-container"><p>Loading...</p></div>;
    }

    return (
        <div className="update-meeting-container">
            <h1>Update Meeting</h1>

            {generalError && <div className="error-message">{generalError}</div>}

            <form onSubmit={handleSubmit} className="meeting-form">
                <div className="form-group">
                    <label htmlFor="teamId">Development Team *</label>
                    <select
                        id="teamId"
                        name="teamId"
                        value={formData.teamId}
                        onChange={handleChange}
                        className={errors.teamId ? 'error' : ''}
                    >
                        <option value="">-- Select a team --</option>
                        {teams.map((team) => (
                            <option key={team.teamId} value={team.teamId}>
                                {team.teamName}
                            </option>
                        ))}
                    </select>
                    {errors.teamId && <span className="error-text">{errors.teamId}</span>}
                </div>

                <div className="datetime-group">
                    <div className="form-group">
                        <label htmlFor="startDateTime">Start Date & Time *</label>
                        <input
                            type="datetime-local"
                            id="startDateTime"
                            name="startDateTime"
                            value={formData.startDateTime}
                            onChange={handleChange}
                            className={errors.startDateTime ? 'error' : ''}
                        />
                        {errors.startDateTime && <span className="error-text">{errors.startDateTime}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="endDateTime">End Date & Time *</label>
                        <input
                            type="datetime-local"
                            id="endDateTime"
                            name="endDateTime"
                            value={formData.endDateTime}
                            onChange={handleChange}
                            className={errors.endDateTime ? 'error' : ''}
                        />
                        {errors.endDateTime && <span className="error-text">{errors.endDateTime}</span>}
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="meetingRoom">Meeting Room *</label>
                    <input
                        type="text"
                        id="meetingRoom"
                        name="meetingRoom"
                        placeholder="e.g., Blue Room, New York Room"
                        value={formData.meetingRoom}
                        onChange={handleChange}
                        className={errors.meetingRoom ? 'error' : ''}
                    />
                    {errors.meetingRoom && <span className="error-text">{errors.meetingRoom}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Enter meeting description"
                        value={formData.description}
                        onChange={handleChange}
                        className={errors.description ? 'error' : ''}
                        rows={4}
                    />
                    {errors.description && <span className="error-text">{errors.description}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" disabled={submitting} className="submit-btn">
                        {submitting ? 'Updating...' : 'Update Meeting'}
                    </button>
                    <button type="button" onClick={() => navigate('/meetings')} className="cancel-btn">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
