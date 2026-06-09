import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddMeeting.css';

interface DevelopmentTeam {
    teamId: number;
    teamName: string;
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

export default function AddMeeting() {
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
    const [loading, setLoading] = useState(false);
    const [generalError, setGeneralError] = useState<string | null>(null);

    // Fetch teams on component mount
    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const response = await fetch('http://localhost:3010/api/development-teams');
                if (!response.ok) throw new Error('Failed to fetch teams');
                const data = await response.json();
                setTeams(data);
            } catch (err) {
                setGeneralError('Failed to load teams');
                console.error(err);
            }
        };
        fetchTeams();
    }, []);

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
            const now = new Date();

            if (startTime <= now) {
                newErrors.startDateTime = 'Start time must be in the future';
            }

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
            setLoading(true);
            setGeneralError(null);

            const response = await fetch('http://localhost:3010/api/meetings', {
                method: 'POST',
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
                throw new Error(error.message || 'Failed to create meeting');
            }

            // Navigate back to meetings page
            navigate('/meetings');
        } catch (err) {
            setGeneralError(err instanceof Error ? err.message : 'Failed to create meeting');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-meeting-container">
            <h1>Add New Meeting</h1>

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
                    <button type="submit" disabled={loading} className="submit-btn">
                        {loading ? 'Creating...' : 'Create Meeting'}
                    </button>
                    <button type="button" onClick={() => navigate('/meetings')} className="cancel-btn">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
