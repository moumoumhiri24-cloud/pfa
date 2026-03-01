import { Pack } from "./pack";

export interface ApiResponse<T>{
    message?:string;
    data:T
}

export interface Client {
  name: string;
  email: string;
  phone?: string;
  packId: string;
  pack?: Pack; // optionnel si tu fais un include
}
