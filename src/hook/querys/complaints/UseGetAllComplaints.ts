import {useQuery} from 'react-query';
import {getAllComplaint} from '../../../services/complaint.service';

export function UseGetAllComplaints() {
  return useQuery('complaint', () => getAllComplaint());
}
