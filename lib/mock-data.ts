export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  subjects: string[]
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  availability: string[]
}

export interface StudyGroup {
  id: string
  name: string
  subject: string
  description: string
  maxMembers: number
  currentMembers: number
  members: { id: string; name: string; avatar?: string }[]
  schedule: string
  location: string
  visibility: 'Public' | 'Private'
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  createdBy: string
  createdAt: string
}

export interface Message {
  id: string
  groupId: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: string
}

export interface Notification {
  id: string
  type: 'group_invite' | 'session_reminder' | 'new_message' | 'member_joined'
  title: string
  message: string
  timestamp: string
  read: boolean
}

export const currentUser: User = {
  id: 'user-1',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  avatar: undefined,
  subjects: ['Mathematics', 'Computer Science', 'Physics'],
  skillLevel: 'Intermediate',
  availability: ['Monday 6PM-9PM', 'Wednesday 5PM-8PM', 'Saturday 10AM-2PM'],
}

export const studyGroups: StudyGroup[] = [
  {
    id: 'group-1',
    name: 'Calculus Masters',
    subject: 'Mathematics',
    description: 'A group for students tackling advanced calculus concepts including integration, differentiation, and multivariable calculus.',
    maxMembers: 8,
    currentMembers: 5,
    members: [
      { id: 'user-2', name: 'Sarah Chen' },
      { id: 'user-3', name: 'Mike Brown' },
      { id: 'user-4', name: 'Emma Wilson' },
      { id: 'user-5', name: 'David Lee' },
      { id: 'user-6', name: 'Lisa Park' },
    ],
    schedule: 'Every Monday, 6:00 PM - 8:00 PM',
    location: 'Online',
    visibility: 'Public',
    skillLevel: 'Advanced',
    createdBy: 'user-2',
    createdAt: '2024-01-15',
  },
  {
    id: 'group-2',
    name: 'Python Programmers',
    subject: 'Computer Science',
    description: 'Learn Python programming from basics to advanced topics. We cover data structures, algorithms, and practical projects.',
    maxMembers: 10,
    currentMembers: 7,
    members: [
      { id: 'user-7', name: 'James Miller' },
      { id: 'user-8', name: 'Anna Garcia' },
      { id: 'user-9', name: 'Tom Anderson' },
      { id: 'user-10', name: 'Rachel Kim' },
      { id: 'user-11', name: 'Chris Taylor' },
      { id: 'user-12', name: 'Nina Patel' },
      { id: 'user-1', name: 'Alex Johnson' },
    ],
    schedule: 'Every Wednesday, 7:00 PM - 9:00 PM',
    location: 'Central Library, Room 204',
    visibility: 'Public',
    skillLevel: 'Intermediate',
    createdBy: 'user-7',
    createdAt: '2024-02-01',
  },
  {
    id: 'group-3',
    name: 'Physics Fundamentals',
    subject: 'Physics',
    description: 'Understanding the fundamental laws of physics through collaborative problem-solving and discussions.',
    maxMembers: 6,
    currentMembers: 4,
    members: [
      { id: 'user-13', name: 'Kevin White' },
      { id: 'user-14', name: 'Maria Santos' },
      { id: 'user-15', name: 'John Davis' },
      { id: 'user-1', name: 'Alex Johnson' },
    ],
    schedule: 'Every Saturday, 10:00 AM - 12:00 PM',
    location: 'Science Building, Lab 3',
    visibility: 'Public',
    skillLevel: 'Beginner',
    createdBy: 'user-13',
    createdAt: '2024-02-10',
  },
  {
    id: 'group-4',
    name: 'Organic Chemistry Club',
    subject: 'Chemistry',
    description: 'Dive deep into organic chemistry reactions, mechanisms, and molecular structures.',
    maxMembers: 8,
    currentMembers: 6,
    members: [
      { id: 'user-16', name: 'Sophie Turner' },
      { id: 'user-17', name: 'Ryan Martinez' },
      { id: 'user-18', name: 'Olivia Brown' },
      { id: 'user-19', name: 'Daniel Kim' },
      { id: 'user-20', name: 'Amy Chen' },
      { id: 'user-21', name: 'Lucas Wang' },
    ],
    schedule: 'Every Tuesday, 5:00 PM - 7:00 PM',
    location: 'Chemistry Lab A',
    visibility: 'Public',
    skillLevel: 'Intermediate',
    createdBy: 'user-16',
    createdAt: '2024-01-20',
  },
  {
    id: 'group-5',
    name: 'Data Science Explorers',
    subject: 'Computer Science',
    description: 'Explore data analysis, machine learning, and statistical methods with hands-on projects.',
    maxMembers: 12,
    currentMembers: 9,
    members: [
      { id: 'user-22', name: 'Emily Johnson' },
      { id: 'user-23', name: 'Mark Thompson' },
      { id: 'user-24', name: 'Jessica Lee' },
      { id: 'user-25', name: 'Andrew Wilson' },
      { id: 'user-26', name: 'Megan Clark' },
      { id: 'user-27', name: 'Steven Harris' },
      { id: 'user-28', name: 'Laura Martinez' },
      { id: 'user-29', name: 'Brandon Young' },
      { id: 'user-30', name: 'Christina Adams' },
    ],
    schedule: 'Every Friday, 4:00 PM - 6:00 PM',
    location: 'Online - Zoom',
    visibility: 'Public',
    skillLevel: 'Advanced',
    createdBy: 'user-22',
    createdAt: '2024-02-05',
  },
  {
    id: 'group-6',
    name: 'Biology Basics',
    subject: 'Biology',
    description: 'Study cellular biology, genetics, and ecology together in a supportive environment.',
    maxMembers: 8,
    currentMembers: 3,
    members: [
      { id: 'user-31', name: 'Hannah Scott' },
      { id: 'user-32', name: 'Jacob Moore' },
      { id: 'user-33', name: 'Sophia Robinson' },
    ],
    schedule: 'Every Thursday, 3:00 PM - 5:00 PM',
    location: 'Biology Building, Room 101',
    visibility: 'Public',
    skillLevel: 'Beginner',
    createdBy: 'user-31',
    createdAt: '2024-02-15',
  },
]

export const messages: Message[] = [
  {
    id: 'msg-1',
    groupId: 'group-2',
    userId: 'user-7',
    userName: 'James Miller',
    content: 'Hey everyone! Ready for today\'s session on data structures?',
    timestamp: '2024-03-10T18:30:00',
  },
  {
    id: 'msg-2',
    groupId: 'group-2',
    userId: 'user-8',
    userName: 'Anna Garcia',
    content: 'Yes! I\'ve been practicing linked lists all week.',
    timestamp: '2024-03-10T18:32:00',
  },
  {
    id: 'msg-3',
    groupId: 'group-2',
    userId: 'user-1',
    userName: 'Alex Johnson',
    content: 'I have some questions about binary trees. Can we cover that today?',
    timestamp: '2024-03-10T18:35:00',
  },
  {
    id: 'msg-4',
    groupId: 'group-2',
    userId: 'user-9',
    userName: 'Tom Anderson',
    content: 'Great idea! Binary trees are super important for interviews.',
    timestamp: '2024-03-10T18:37:00',
  },
  {
    id: 'msg-5',
    groupId: 'group-2',
    userId: 'user-7',
    userName: 'James Miller',
    content: 'Absolutely! Let\'s start with BST basics and then move to AVL trees.',
    timestamp: '2024-03-10T18:40:00',
  },
]

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'session_reminder',
    title: 'Upcoming Session',
    message: 'Python Programmers session starts in 1 hour',
    timestamp: '2024-03-10T18:00:00',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'member_joined',
    title: 'New Member',
    message: 'Rachel Kim joined Python Programmers',
    timestamp: '2024-03-09T14:30:00',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'group_invite',
    title: 'Group Invitation',
    message: 'You\'ve been invited to join "Machine Learning Study Group"',
    timestamp: '2024-03-08T10:00:00',
    read: true,
  },
  {
    id: 'notif-4',
    type: 'new_message',
    title: 'New Message',
    message: 'James Miller sent a message in Python Programmers',
    timestamp: '2024-03-07T20:15:00',
    read: true,
  },
]

export const subjects = [
  'Mathematics',
  'Computer Science',
  'Physics',
  'Chemistry',
  'Biology',
  'Economics',
  'Psychology',
  'Literature',
  'History',
  'Engineering',
]

export const skillLevels = ['Beginner', 'Intermediate', 'Advanced'] as const

export function getUserGroups(userId: string): StudyGroup[] {
  return studyGroups.filter(group => 
    group.members.some(member => member.id === userId)
  )
}

export function getSuggestedGroups(userId: string, userSubjects: string[]): StudyGroup[] {
  return studyGroups.filter(group => 
    !group.members.some(member => member.id === userId) &&
    userSubjects.includes(group.subject) &&
    group.currentMembers < group.maxMembers
  )
}

export function getGroupMessages(groupId: string): Message[] {
  return messages.filter(msg => msg.groupId === groupId)
}
