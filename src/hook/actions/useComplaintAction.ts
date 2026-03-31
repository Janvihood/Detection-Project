import {Alert} from 'react-native';
import {useQueryClient} from 'react-query';
import {addComplaint} from '../../services/complaint.service';
import {IAddComplaintRequestRoot} from '../../types/complaint/AddComplaintRequestRoot';
import {IComplaintResponseRoot} from '../../types/complaint/IComplaintResponseRoot';

function useComplaintAction() {
  // const snackbar = useSnackbar();
  const queryClient = useQueryClient();
  const addComplaintAction = async (
    data: IAddComplaintRequestRoot,
  ): Promise<boolean> => {
    try {
      const response = await addComplaint(data);
      console.log("responsee", response)
      if (response.statusCode === 200) {
        queryClient.invalidateQueries(['complaint']);
      
        return true;
      }
    } catch (error: any) {
        console.log("errorrCheck", error)
    }
    return true;
  };
  return {
    addComplaintAction,
  };
}

export default useComplaintAction;
