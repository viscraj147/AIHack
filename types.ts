export type NavSection =
  | 'command-center'
  | 'live-timetable'
  | 'disruptions'
  | 'rescue-center'
  | 'resource-matrix'
  | 'impact-analysis'
  | 'recovery-history'
  | 'announcements'
  | 'analytics';

export type LectureType = 'lecture' | 'lab';
export type LectureStatus = 'scheduled' | 'disrupted' | 'rescued';

export interface Lecture {
  id: string;
  slot: string;
  startHour: number;
  endHour: number;
  cohort: 'SY-A' | 'SY-B';
  subject: string;
  type: LectureType;
  roomId: string;
  roomName: string;
  facultyId: string;
  facultyName: string;
  students: number;
  progress: number;
  status: LectureStatus;
  originalRoomName?: string;
  originalFacultyName?: string;
  note?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  department: string;
  specialization: string;
  status: 'Free' | 'Teaching' | 'Unavailable';
  maxHoursPerDay: number;
  assignedHours: number;
}

export interface CampusSpace {
  id: string;
  name: string;
  type: 'Classroom' | 'Computer Lab';
  building: string;
  capacity: number;
  equipment: string;
  status: 'Online' | 'Maintenance' | 'Occupied';
}

export type DisruptionSeverity = 'High' | 'Medium' | 'Low';
export type DisruptionStatus = 'Open' | 'Resolved';

export interface Disruption {
  id: string;
  title: string;
  description: string;
  affectedLectureId: string;
  affectedLabel: string;
  reason: 'Room Issue' | 'Faculty Absence' | 'Equipment Fault' | 'Clash Detected';
  severity: DisruptionSeverity;
  status: DisruptionStatus;
  reportedAt: string;
  proposedAction?: string;
  proposedRoomId?: string;
  proposedRoomName?: string;
  proposedFacultyId?: string;
  proposedFacultyName?: string;
}

export interface RecoveryRecord {
  id: string;
  disruptionId: string;
  title: string;
  summary: string;
  resolvedAt: string;
  strategy: string;
  previousAssignment: string;
  newAssignment: string;
  studentsProtected: number;
  clashesIntroduced: number;
}

export interface Notice {
  id: string;
  title: string;
  audience: string;
  body: string;
  status: 'Draft' | 'Sent';
  createdAt: string;
  relatedDisruptionId?: string;
}

export interface FeedItem {
  id: string;
  title: string;
  detail: string;
  level: 'INFO' | 'ACTION' | 'RESOLVED' | 'WARN';
  timestamp: string;
}

export interface EngineModule {
  id: string;
  name: string;
  status: 'Active' | 'Standby' | 'Optimal';
  description: string;
  runsToday: number;
  waveform: number[];
}

export interface RescueAppState {
  lectures: Lecture[];
  faculty: FacultyMember[];
  spaces: CampusSpace[];
  disruptions: Disruption[];
  history: RecoveryRecord[];
  notices: Notice[];
  feed: FeedItem[];
  modules: EngineModule[];
  demoMode: boolean;
  department: string;
  operatorName: string;
  operatorRole: string;
  notificationsEnabled: boolean;
  autoDraftNotices: boolean;
}
