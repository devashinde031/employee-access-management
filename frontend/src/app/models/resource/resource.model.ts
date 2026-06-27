export interface Resource {
  id?: number;
  title: string;
  description: string;
  content: string;
  createdBy?: string;
  createdAt?: string;
  assignedUserId?: number;
}