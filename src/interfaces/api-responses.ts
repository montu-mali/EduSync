import { categories } from "../constant/catogories";
import MyRoadmap from "../app/my-roadmap/page";
export interface RoadmapData {
  id: string;
  name: string;
  userId: string;
  slug: string;
  userName: string;
  category?: string;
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
