export interface ApiResponse<T>{
    message?:string;
    data:T
}
export interface Pack {
  id?: string;
  name: string;
  price: number;
  monthPrice: number;
  description: string;
  clients : any[];
}
