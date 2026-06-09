-- Create Development Teams Table
CREATE TABLE IF NOT EXISTS development_teams (
  teamId INT PRIMARY KEY AUTO_INCREMENT,
  teamName VARCHAR(100) NOT NULL
);

-- Create Meetings Table
CREATE TABLE IF NOT EXISTS meetings (
  meetingId INT PRIMARY KEY AUTO_INCREMENT,
  teamId INT NOT NULL,
  startDateTime DATETIME NOT NULL,
  endDateTime DATETIME NOT NULL,
  description TEXT NOT NULL,
  meetingRoom VARCHAR(100) NOT NULL,
  FOREIGN KEY (teamId) REFERENCES development_teams(teamId) ON DELETE CASCADE
);

-- Insert Sample Development Teams
INSERT INTO development_teams (teamName) VALUES
('UI Team'),
('Mobile Team'),
('React Team'),
('Backend Team'),
('DevOps Team'),
('QA Team');

-- Insert Sample Meetings
INSERT INTO meetings (teamId, startDateTime, endDateTime, description, meetingRoom) VALUES
(1, '2026-06-10 09:00:00', '2026-06-10 10:00:00', 'Design system review and component updates', 'Conference Room A'),
(1, '2026-06-12 14:00:00', '2026-06-12 15:30:00', 'UI bug fixes and improvements', 'Meeting Room 2'),
(2, '2026-06-11 10:00:00', '2026-06-11 11:30:00', 'Mobile app architecture discussion', 'Conference Room B'),
(2, '2026-06-15 13:00:00', '2026-06-15 14:00:00', 'iOS/Android sync meeting', 'Virtual'),
(3, '2026-06-09 16:00:00', '2026-06-09 17:00:00', 'React hooks and state management', 'Conference Room C'),
(3, '2026-06-20 09:30:00', '2026-06-20 10:30:00', 'Component library discussion', 'Meeting Room 3'),
(4, '2026-06-08 15:00:00', '2026-06-08 16:00:00', 'Database optimization review', 'Conference Room A'),
(4, '2026-06-13 11:00:00', '2026-06-13 12:00:00', 'API endpoint planning', 'Meeting Room 1'),
(5, '2026-06-07 10:00:00', '2026-06-07 11:00:00', 'Infrastructure monitoring setup', 'Virtual'),
(5, '2026-06-18 14:00:00', '2026-06-18 15:30:00', 'Docker and kubernetes updates', 'Conference Room B'),
(6, '2026-06-06 09:00:00', '2026-06-06 10:00:00', 'Test automation framework review', 'Meeting Room 2'),
(6, '2026-06-25 10:00:00', '2026-06-25 11:30:00', 'Quality assurance planning session', 'Conference Room C');
