import { categories } from "../constant/catogories";
import MyRoadmap from "../app/my-roadmap/page";
export interface RoadmapData {
  id: string;
  name: string;
  userId: string;
  slug: string;
  userName: string;
  category?: string;
  status: string;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
  tags: any[];
  blocks: RoadmapBlock[];
}

export interface RoadmapBlock {
  id: string;
  name: string;
  content: string;
  roadmapId: string;
  createdAt: string;
  updatedAt: string;
  assignment: string;
  aproxDays: number;
}

export interface MyRoadmaps {
  success: boolean;
  data: Roadmap[];
}

export interface Roadmap {
  id: string;
  name: string;
  userId: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  tags: any[];
  blocks: Block[];
}

export interface Block {
  id: string;
  name: string;
  content: string;
  roadmapId: string;
  createdAt: string;
  updatedAt: string;
}
// export interface RoadmapAnalysis {
//   success: boolean;
//   data: Data;
// }

export interface Data {
  userCount: number;
  totalRoadmaps: number;
  totalApprovedRoadmaps: number;
  totalRejectedRoadmaps: number;
  totalPendingRoadmaps: number;
  totalRoadmapBlocks: number;
}

export interface FeedBack {
  id: String;
  name: String;
  email: String;
  rating: string;
  review: string;
  content: String;
  userId: String;
  userName: String;
  createdAt: String;
}
export interface Contact {
  id: string;
  name: string;
  email: string;
  content: string;
  userId: string;
  userName: string;
  createdAt: string;
}
export interface Forum {
  id: string;
  title: string;
  describe: string;
  createdAt: string;
}
