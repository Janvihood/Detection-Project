import { IComplaintResponseRoot } from '../types/complaint/IComplaintResponseRoot';
import {IAddComplaintRequestRoot} from '../types/complaint/AddComplaintRequestRoot';
import {IGetAllComplaintResponseRoot} from '../types/complaint/GetAllComplaintResponse';
import client from '../utills/ApiClient';

export async function getAllComplaint(): Promise<IGetAllComplaintResponseRoot> {
  return client.get('Complain/getall');
}

export async function addComplaint(
  request: IAddComplaintRequestRoot,
): Promise<IComplaintResponseRoot> {
  const URL = "Complain/add";
  return client.post(URL, request);
}
