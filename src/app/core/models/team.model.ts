export interface Team {
  id: number;
  name: string;
  created_at: string;
  members_count: number;
}

export interface CreateTeamRequest {
  name: string;
}

export interface AddMemberRequest {
  userId: number;
  role: string;
}
