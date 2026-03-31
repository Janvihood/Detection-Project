export interface IGetAllComplaintResponseRoot {
  statusCode: number;
  data: IGetAllComplaintResponseData[];
}

export interface IGetAllComplaintResponseData {
  id: number;
  complaintText: string;
  fullName: string;
  complaintType: number;
  createdOn: string;
}
