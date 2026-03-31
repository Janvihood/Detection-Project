import client from '../utills/ApiClient';

export async function GetAllWater() {
  //   return client.get(`https://jsonplaceholder.typicode.com/todos/1`);
  const result =  fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => response.json())
return result
}
