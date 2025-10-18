// API Response Types
export interface ApiResponse<T> {
  status: boolean;
  message: string;
  data?: T;
  total?: number;
}

// Digimon Types
export interface Digimon {
  id: number;
  name: string;
  image: string;
  level: string;
  levelId: number;
  type?: string;
  typeId?: number;
  attribute?: string;
  attributeId?: number;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DigimonDetails extends Digimon {
  digievolutions?: Digimon[];
  degeevolutions?: Digimon[];
}

export interface DigimonResponse {
  status: boolean;
  message: string;
  digimons?: Digimon[];
  digimon?: DigimonDetails;
  total?: number;
}

// Level Types
export interface Level {
  id: number;
  title: string;
  digimonCount?: number;
}

export interface LevelResponse {
  status: boolean;
  message: string;
  levels?: Level[];
  level?: Level;
  total?: number;
}

// Auth Types
export interface LoginRequest {
  username?: string;
  password?: string;
  email?: string;
}

export interface TokenData {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  refreshExpiresIn: string;
}

export interface TokenResponse {
  status: boolean;
  message: string;
  data: TokenData;
}

// Pagination Types
export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
