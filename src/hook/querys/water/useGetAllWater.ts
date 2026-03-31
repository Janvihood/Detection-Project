import {useQuery} from 'react-query';
import {GetAllWater} from '../../../services/water.service';
import {QueryKeys} from '../../../utills/QueryKeys';

function useGetAllWater() {
  const cachedKey = [QueryKeys.water];
  return useQuery("water", () => GetAllWater());
}

export default useGetAllWater;
