import axios from "axios";

const BASE_URL = "https://www.googleapis.com/customsearch/v1";

const params = {
    key: 'AIzaSyARPXWZJBighStmDbS9OKGoOWyXv7Jd0AI',
    cx: '118bb24d85193459e'
}

export const fetchDataFromApi = async (payload) => {
    const {data} = await axios.get(BASE_URL, {
        params: {...params, ...payload}
    });
    return data;
};
